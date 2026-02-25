# Viki Pinyin Extension - Standalone Project

This is a standalone browser extension project for adding pinyin subtitles to Viki streaming platform.

## Project Structure

```
viki-pinyin-extension/
├── manifest.json          # Extension manifest (Chrome/Edge)
├── content.js             # Main content script
├── popup.html             # Settings popup UI
├── popup.js               # Popup script
├── styles.css             # Extension styles
├── lib/
│   └── pinyin-pro.min.js  # Pinyin conversion library
├── icons/                 # Extension icons
│   ├── icon16.png
│   ├── icon48.png
│   └── icon128.png
├── README.md              # Project documentation
├── INSTALLATION.md        # Installation instructions
├── package.json           # Project metadata
└── setup.sh               # Setup script
```

## Quick Start

1. **Load in Chrome:**
   - Open `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select this folder

2. **Test:**
   - Go to [viki.com](https://www.viki.com)
   - Watch content with Chinese subtitles
   - Pinyin will appear automatically!

## Development

This is a standalone project - no dependencies on other projects.

See README.md and INSTALLATION.md for more details.
