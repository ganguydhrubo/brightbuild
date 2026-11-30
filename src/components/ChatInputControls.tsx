import { ModelPicker } from "./ModelPicker";
import { ProModeSelector } from "./ProModeSelector";
import { ChatModeSelector } from "./ChatModeSelector";
import { WEBSITE_ONLY_MODE } from "@/lib/brightbuild";

export function ChatInputControls() {
  return (
    <div className="flex items-center">
      {/* Brightbuild: one simple mode (agent) for website building */}
      {!WEBSITE_ONLY_MODE && <ChatModeSelector />}
      {!WEBSITE_ONLY_MODE && <div className="w-1.5"></div>}
      <ModelPicker />
      <ProModeSelector />
    </div>
  );
}
