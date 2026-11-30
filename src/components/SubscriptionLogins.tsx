import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { CheckCircle2, LogIn, LogOut } from "lucide-react";
import { ipc } from "@/ipc/types";
import { queryKeys } from "@/lib/queryKeys";
import { useSettings } from "@/hooks/useSettings";
import { useSubscriptionAccount } from "@/hooks/useSubscriptionAccount";
import { Button } from "@/components/ui/button";
import { ProviderIcon } from "./ProviderIcon";

/**
 * Brightbuild: sign in with your existing ChatGPT or Claude plan instead of
 * paying for API credits.
 */
export function SubscriptionLogins() {
  const client = useQueryClient();
  const { settings, updateSettings } = useSettings();
  const subscription = useSubscriptionAccount();
  const chatgpt = useMutation({
    mutationFn: (disconnect: boolean) =>
      disconnect
        ? ipc.settings.disconnectCodexSubscription()
        : ipc.settings.connectCodexSubscription({
            acceptCharges: true,
            selectModel: true,
          }),
    onSettled: async () => {
      await client.invalidateQueries({ queryKey: queryKeys.settings.all });
      await subscription.refetch();
    },
  });
  const claudeEnabled = !!settings?.enableClaudeCodeSubscription;
  const claudeStatus = useQuery({
    queryKey: queryKeys.system.claudeCodeStatus,
    queryFn: () => ipc.chat.claudeCodeStatus({ force: true }),
    enabled: claudeEnabled,
    staleTime: 10_000,
  });

  const chatgptConnected = !!subscription.data?.connected;
  const chatgptPending = !!subscription.data?.pending || chatgpt.isPending;
  const claudeReady =
    claudeEnabled &&
    !!claudeStatus.data?.connected &&
    !!claudeStatus.data?.compatible;
  const chatgptError =
    chatgpt.error?.message ??
    subscription.data?.error ??
    subscription.data?.setupError;

  return (
    <div className="mb-6 rounded-xl border border-primary/30 bg-primary/5 p-4">
      <h3 className="text-base font-semibold text-foreground">
        Sign in with your plan — no API key needed
      </h3>
      <p className="mt-1 text-sm text-muted-foreground">
        Use the ChatGPT or Claude plan you already pay for. No API credits are
        used.
      </p>

      <div className="mt-4 grid gap-3 md:grid-cols-2">
        <div className="rounded-lg border border-border bg-background p-3">
          <div className="flex items-center gap-2">
            <ProviderIcon providerId="openai" className="size-5" />
            <span className="font-semibold">ChatGPT (Plus / Pro)</span>
            {chatgptConnected && (
              <CheckCircle2 className="size-4 text-emerald-600" />
            )}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {chatgptConnected
              ? "Connected. Pick a ChatGPT model in the model menu."
              : chatgptPending
                ? "Finish signing in in your browser…"
                : "Opens your browser to sign in to ChatGPT."}
          </p>
          <Button
            size="sm"
            className="mt-3 w-full"
            variant={chatgptConnected ? "outline" : "default"}
            disabled={chatgptPending && !subscription.data?.pending}
            onClick={() =>
              chatgpt.mutate(chatgptConnected || !!subscription.data?.pending)
            }
          >
            {chatgptConnected ? (
              <>
                <LogOut className="mr-1.5 size-4" /> Sign out
              </>
            ) : subscription.data?.pending ? (
              "Cancel sign-in"
            ) : (
              <>
                <LogIn className="mr-1.5 size-4" /> Sign in with ChatGPT
              </>
            )}
          </Button>
          {chatgptError && (
            <p role="alert" className="mt-2 text-xs text-destructive">
              {chatgptError}
            </p>
          )}
        </div>

        <div className="rounded-lg border border-border bg-background p-3">
          <div className="flex items-center gap-2">
            <ProviderIcon providerId="anthropic" className="size-5" />
            <span className="font-semibold">Claude (Pro / Max)</span>
            {claudeReady && <CheckCircle2 className="size-4 text-emerald-600" />}
          </div>
          <p className="mt-1 text-xs text-muted-foreground">
            {!claudeEnabled
              ? "Uses the Claude Code app on this computer and your Claude login."
              : claudeStatus.isLoading
                ? "Checking Claude Code…"
                : claudeReady
                  ? "Ready. Pick a Claude model in the model menu."
                  : !claudeStatus.data?.installed
                    ? "Install Claude Code, then run `claude` once in a terminal and log in."
                    : "Run `claude` once in a terminal and log in, then press Check again."}
          </p>
          <div className="mt-3 flex gap-2">
            <Button
              size="sm"
              className="flex-1"
              variant={claudeEnabled ? "outline" : "default"}
              onClick={() =>
                void updateSettings({
                  enableClaudeCodeSubscription: !claudeEnabled,
                  ...(!claudeEnabled
                    ? { proModelUsage: "subscription" as const }
                    : {}),
                })
              }
            >
              {claudeEnabled ? "Turn off" : "Use Claude login"}
            </Button>
            {claudeEnabled && !claudeReady && (
              <Button
                size="sm"
                variant="outline"
                onClick={() => void claudeStatus.refetch()}
              >
                Check again
              </Button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
