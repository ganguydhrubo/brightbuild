import path from "path";
import fs from "fs-extra";
import { app } from "electron";
import { copyDirectoryRecursive } from "../utils/file_utils";
import { gitClone, getCurrentCommitHash } from "../utils/git_utils";
import { readSettings } from "@/main/settings";
import { getTemplateOrThrow } from "../utils/template_utils";
import { BRIGHTBUILD_OVERLAY_TEMPLATE_IDS } from "@/shared/templates";
import log from "electron-log";
import { DyadError, DyadErrorKind } from "@/errors/dyad_error";

const logger = log.scope("createFromTemplate");

export async function createFromTemplate({
  fullAppPath,
  templateId: requestedTemplateId,
}: {
  fullAppPath: string;
  templateId?: string;
}) {
  const settings = readSettings();
  const wantedTemplateId = requestedTemplateId ?? settings.selectedTemplateId;
  // Brightbuild: old Dyad template ids (next, nitro, ...) resolve to the
  // website starter, so always use the resolved template's id.
  const templateId = (await getTemplateOrThrow(wantedTemplateId)).id;

  if (
    templateId === "react" ||
    BRIGHTBUILD_OVERLAY_TEMPLATE_IDS.has(templateId)
  ) {
    const resolveBundled = (name: string) => {
      const packaged = path.join(__dirname, "..", "..", name);
      return fs.existsSync(packaged)
        ? packaged
        : path.join(process.cwd(), name);
    };
    if (templateId === "react") {
      await copyDirectoryRecursive(resolveBundled("scaffold"), fullAppPath);
      return;
    }
    // Brightbuild: bundled website template. A folder with its own
    // package.json is a complete project; otherwise it is laid over the
    // motion starter.
    const templatePath = path.join(
      resolveBundled("scaffold-templates"),
      templateId,
    );
    if (!fs.existsSync(templatePath)) {
      throw new DyadError(
        `Template ${templateId} files are missing`,
        DyadErrorKind.NotFound,
      );
    }
    if (!fs.existsSync(path.join(templatePath, "package.json"))) {
      await copyDirectoryRecursive(resolveBundled("scaffold"), fullAppPath);
    }
    await copyDirectoryRecursive(templatePath, fullAppPath);
    return;
  }

  const template = await getTemplateOrThrow(templateId);
  if (!template.githubUrl) {
    throw new DyadError(
      `Template ${templateId} has no GitHub URL`,
      DyadErrorKind.External,
    );
  }
  const repoCachePath = await cloneRepo(template.githubUrl);
  await copyRepoToApp(repoCachePath, fullAppPath);
}

async function cloneRepo(repoUrl: string): Promise<string> {
  const url = new URL(repoUrl);
  if (url.protocol !== "https:") {
    throw new DyadError(
      "Repository URL must use HTTPS.",
      DyadErrorKind.External,
    );
  }
  if (url.hostname !== "github.com") {
    throw new DyadError(
      "Repository URL must be a github.com URL.",
      DyadErrorKind.Validation,
    );
  }

  // Pathname will be like "/org/repo" or "/org/repo.git"
  const pathParts = url.pathname.split("/").filter((part) => part.length > 0);

  if (pathParts.length !== 2) {
    throw new Error(
      "Invalid repository URL format. Expected 'https://github.com/org/repo'",
    );
  }

  const orgName = pathParts[0];
  const repoName = path.basename(pathParts[1], ".git"); // Remove .git suffix if present

  if (!orgName || !repoName) {
    // This case should ideally be caught by pathParts.length !== 2
    throw new Error(
      "Failed to parse organization or repository name from URL.",
    );
  }
  logger.info(`Parsed org: ${orgName}, repo: ${repoName} from ${repoUrl}`);

  const cachePath = path.join(
    app.getPath("userData"),
    "templates",
    orgName,
    repoName,
  );

  if (fs.existsSync(cachePath)) {
    try {
      logger.info(
        `Repo ${repoName} already exists in cache at ${cachePath}. Checking for updates.`,
      );

      // Construct GitHub API URL
      const apiUrl = `https://api.github.com/repos/${orgName}/${repoName}/commits/HEAD`;
      logger.info(`Fetching remote SHA from ${apiUrl}`);

      // Use native fetch for the template archive.
      const response = await fetch(apiUrl, {
        method: "GET",
        headers: {
          "User-Agent": "Brightbuild", // GitHub API requires this
          Accept: "application/vnd.github.v3+json",
        },
      });
      // Handle non-200 responses
      if (!response.ok) {
        throw new Error(
          `GitHub API request failed with status ${response.status}: ${response.statusText}`,
        );
      }
      // Parse JSON directly (fetch handles streaming internally)
      const commitData = await response.json();
      const remoteSha = commitData.sha;
      if (!remoteSha) {
        throw new DyadError(
          "SHA not found in GitHub API response.",
          DyadErrorKind.NotFound,
        );
      }

      logger.info(`Successfully fetched remote SHA: ${remoteSha}`);

      // Compare with local SHA
      const localSha = await getCurrentCommitHash({ path: cachePath });

      if (remoteSha === localSha) {
        logger.info(
          `Local cache for ${repoName} is up to date (SHA: ${localSha}). Skipping clone.`,
        );
        return cachePath;
      } else {
        logger.info(
          `Local cache for ${repoName} (SHA: ${localSha}) is outdated (Remote SHA: ${remoteSha}). Removing and re-cloning.`,
        );
        fs.rmSync(cachePath, { recursive: true, force: true });
        // Continue to clone…
      }
    } catch (err) {
      logger.warn(
        `Error checking for updates or comparing SHAs for ${repoName} at ${cachePath}. Will attempt to re-clone. Error: `,
        err,
      );
      return cachePath;
    }
  }

  fs.ensureDirSync(path.dirname(cachePath));

  logger.info(`Cloning ${repoUrl} to ${cachePath}`);
  try {
    await gitClone({ path: cachePath, url: repoUrl, depth: 1 });
    logger.info(`Successfully cloned ${repoUrl} to ${cachePath}`);
  } catch (err) {
    logger.error(`Failed to clone ${repoUrl} to ${cachePath}: `, err);
    throw err; // Re-throw the error after logging
  }
  return cachePath;
}

async function copyRepoToApp(repoCachePath: string, appPath: string) {
  logger.info(`Copying from ${repoCachePath} to ${appPath}`);
  try {
    await fs.copy(repoCachePath, appPath, {
      filter: (src, _dest) => {
        const excludedDirs = ["node_modules", ".git"];
        const relativeSrc = path.relative(repoCachePath, src);
        if (excludedDirs.includes(path.basename(relativeSrc))) {
          logger.info(`Excluding ${src} from copy`);
          return false;
        }
        return true;
      },
    });
    logger.info("Finished copying repository contents.");
  } catch (err) {
    logger.error(
      `Error copying repository from ${repoCachePath} to ${appPath}: `,
      err,
    );
    throw err; // Re-throw the error after logging
  }
}
