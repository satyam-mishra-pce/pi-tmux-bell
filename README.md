# pi-tmux-bell 🔔

A [Pi](https://pi.dev) extension that rings the terminal bell when a task completes or needs input — perfect for tmux notifications.

## Why?

If you use tmux (or any terminal multiplexer), you might switch away from your Pi session while it's working. This extension sends a terminal bell character (`\x07`) when Pi:

- Finishes a turn and is waiting for your input
- Completes a task entirely

tmux can detect this bell and show a visual notification, so you always know when Pi needs your attention.

## Installation

```bash
pi install npm:pi-tmux-bell
```

## tmux Configuration

Add these lines to your `~/.tmux.conf` to enable bell monitoring:

```bash
# Enable bell monitoring
set -g monitor-bell on

# Visual notification in status bar
set -g visual-bell on

# Or use activity style for subtler indication
set -g bell-action any

# Optional: style for windows with bell
set -g window-status-bell-style 'fg=yellow,bg=default,bold'
```

Then reload your tmux config:

```bash
tmux source-file ~/.tmux.conf
```

## How It Works

The extension hooks into Pi's lifecycle events:

- **`turn_end`** — Rings when Pi finishes responding and awaits your next message
- **`agent_end`** — Rings when Pi completes its entire task

The bell character (`\x07`) is written to stderr, which triggers your terminal's bell mechanism.

## Terminal Support

This works with any terminal that supports the BEL character:

- **tmux** — Shows notification in status bar
- **iTerm2** — Can flash, bounce dock icon, or play sound
- **Terminal.app** — Plays system alert sound
- **Alacritty** — Visual bell flash
- **Kitty** — Configurable bell behavior
- **VS Code Terminal** — Shows badge/notification

## License

MIT
