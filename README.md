# 🌍 tzone-buddy

A beautiful terminal-based world clock TUI (Text User Interface) inspired by World Time Buddy. Keep track of multiple timezones right in your terminal with an intuitive interface and gorgeous themes.

![tzone-buddy screenshot](screenshot.png)

## ✨ Features

- **📍 Multi-timezone display** - Track multiple cities and their local times simultaneously
- **⏰ Time sliding** - Navigate through past and future times to coordinate meetings
- **🎨 Beautiful themes** - Choose from 6 built-in color schemes including Catppuccin, Dracula, Nord, and more
- **🔍 Smart city search** - Fuzzy search by city or country name (`japan` lists Tokyo and Osaka), plus UTC
- **⌨️ Vim-style navigation** - Intuitive keyboard shortcuts for power users
- **🔄 Auto-updates** - Automatically checks for and installs updates
- **🏠 Home timezone** - Your system timezone is always shown, highlighted
- **🕒 Sorted by time** - Rows, home included, sort by UTC offset (furthest ahead first), and a city you add lands in place
- **🙈 Session hiding** - Tuck rows away for the current session without deleting them
- **📐 Responsive layout** - Adapts to your terminal size

## 📦 Installation

### One-line install (recommended)

```bash
curl -fsSL https://raw.githubusercontent.com/kurisu-agent/tzone-buddy/main/install.sh | bash
```

This will:
- Detect your architecture (Linux x64/arm64)
- Download the appropriate binary
- Install to `~/.local/bin`
- Add to PATH if needed

### Manual installation

Download the appropriate binary for your platform from the [latest release](https://github.com/kurisu-agent/tzone-buddy/releases/latest):

- Linux x64: `tzone-buddy-linux-x64`
- Linux ARM64: `tzone-buddy-linux-arm64`

Then make it executable and move to your PATH:

```bash
chmod +x tzone-buddy-*
sudo mv tzone-buddy-* /usr/local/bin/tzone-buddy
```

### Build from source

Requirements: [Bun](https://bun.sh) runtime

```bash
git clone https://github.com/kurisu-agent/tzone-buddy.git
cd tzone-buddy
bun install
bun run build
```

## 🚀 Usage

Simply run:

```bash
tzone-buddy
```

### Quick time lookup

Pass a time and/or date (and optionally a timezone, defaulting to UTC) to
print your configured cities at that moment instead of launching the TUI:

```bash
tzone-buddy 0700 UTC
tzone-buddy 7:30pm Japan
tzone-buddy 1400 Thailand
tzone-buddy 0900 tomorrow new york
tzone-buddy 2026-09-15 1830 Japan
tzone-buddy fri 1000 London
tzone-buddy fri 0900-1800 Japan
tzone-buddy now
```

````
```
Mon 7 Sep 2026, 07:00 UTC

🇯🇵 Tokyo   Mon 7 16:00
🇬🇧 London  Mon 7 08:00
```
````

Times accept `0700`, `07:00`, `7`, `7:30pm`, or `now` for the current time.
A range such as `0900-1800`, `9:00-18:00` or `9am-6pm` prints both ends on
every row, with `+1` after an end time that falls on the next day in that
zone (`Thu 10 17:00–02:00+1`); an end earlier than the start, like
`2200-0200`, is taken as overnight. Both sides need to look like times, so
`9-18` is still the date September 18. Dates accept `2026-09-15`, `09-15` (this year), `15sep`, `sep 15`, `sep 15
2027`, `today`, `tomorrow`, `yesterday`, a weekday name (`fri` — the next
one, today included), or an offset (`+3d`, `-1w`). Time and date may appear
in either order, and either may be omitted: a bare date uses the current
time of day, and a bare time uses today. Relative dates resolve in the
target zone, so `tomorrow Japan` is tomorrow in Tokyo. Zones accept exact
IANA names (`Asia/Tokyo`, `UTC`) or fuzzy city/country names (`Japan`,
`Thailand`, `tokyo`). Entries are sorted by UTC offset,
furthest in the future first, and the output is wrapped in ``` fences so it
pastes straight into markdown as a code block.

The default layout keeps every line within 32 columns so the code block
survives phone-width chat clients unwrapped; the date appears once in the
header (non-ISO, so mobile clients don't linkify it) plus a weekday + day on
each row. City names longer than 12 characters are truncated — or set an
optional `short` label per city in the config (e.g. `"short": "LA"`) to pick
the abbreviation yourself. Pass `--wide` for the full layout with zone
abbreviations and ISO dates per row, never truncated.

## ⌨️ Keyboard Shortcuts

### Navigation
- `↑/k` `↓/j` - Select timezone row
- `←/h` `→/l` - Slide reference time ±1 hour
- `Shift+←` `Shift+→` - Slide ±1 day

### Actions
- `a` - Add a new city
- `d` - Delete selected city
- `r` - Reset to current time
- `t` - Toggle 12/24 hour format
- `c` - Cycle through themes
- `H` - Hide the selected row for this session (not saved)
- `S` - Show hidden rows again
- `u` - Update (when available)
- `?` - Show help
- `q` - Quit

## 🎨 Themes

tzone-buddy includes 6 beautiful themes:

1. **Catppuccin Mocha** - Soothing pastel dark theme
2. **Catppuccin Latte** - Warm pastel light theme
3. **Dracula** - Popular dark theme with vibrant colors
4. **Nord** - Arctic, north-bluish color palette
5. **Tokyo Night** - Clean, dark theme inspired by Tokyo night lights
6. **Gruvbox Dark** - Retro groove color scheme

Press `c` to cycle through themes.

## 🔄 Auto-Updates

tzone-buddy automatically checks for updates on startup and every hour. When an update is available:
- You'll see "↑ Update available" in the status bar
- Press `u` to install the update
- The app will seamlessly replace itself and restart

## 📁 Configuration

Configuration is stored at `~/.config/tzone-buddy/config.json` (or `$XDG_CONFIG_HOME/tzone-buddy/config.json`).

The config file stores:
- Your selected cities
- Theme preferences (coming soon)
- Update check timestamps

## 🏗️ Architecture

- **Runtime**: [Bun](https://bun.sh) - Fast JavaScript runtime and bundler
- **Framework**: [React](https://react.dev) + [Ink](https://github.com/vadimdemedes/ink) - React for CLI apps
- **Language**: TypeScript
- **Time handling**: [Luxon](https://moment.github.io/luxon/) - Modern date/time library
- **Search**: [Fuse.js](https://fusejs.io/) - Fuzzy search

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

```bash
# Development
bun run dev      # Run with file watching
bun run dev:hot  # Run with hot reload
bun test         # Run tests
```

## 📝 License

MIT © 2024 kurisu-agent

## 🙏 Acknowledgments

- Inspired by [World Time Buddy](https://worldtimebuddy.com)
- Built with [Ink](https://github.com/vadimdemedes/ink) - React for CLIs
- Color schemes from [Catppuccin](https://github.com/catppuccin), [Dracula](https://draculatheme.com), [Nord](https://nordtheme.com), and others

---

Made with ❤️ for terminal enthusiasts who juggle multiple timezones