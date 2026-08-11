import type { ExtensionAPI } from "@earendil-works/pi-coding-agent";

/**
 * Send a terminal bell character (BEL, \x07).
 *
 * This triggers:
 * - Terminal bell sound (if enabled)
 * - tmux visual/audible notification (if monitor-bell is on)
 */
function ringBell(): void {
  process.stderr.write("\x07");
}

/**
 * Pi extension that rings the terminal bell when:
 * - A turn ends and the agent is waiting for user input
 * - The agent completes its task
 *
 * This enables tmux notifications so you know when Pi needs your attention.
 */
export default function piTmuxBell(pi: ExtensionAPI): void {
  // Ring bell when agent finishes a turn (waiting for input)
  pi.on("turn_end", async () => {
    ringBell();
  });

  // Ring bell when agent completes entirely
  pi.on("agent_end", async () => {
    ringBell();
  });
}
