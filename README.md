# Viki Pinyin Subtitles Extension

A browser extension that overlays pinyin (phonetic transcription) subtitles on Viki for Chinese content, making it easier to learn pronunciation while watching Asian dramas and shows.

## Features

- 🎬 Automatically detects Chinese subtitles on Viki
- 📝 Converts Chinese characters to pinyin with tone marks
- ⚙️ Customizable position (above or below subtitles)
- 🎨 Adjustable font size
- 💾 Saves your preferences
- 🚀 Works automatically - no manual intervention needed

## Installation

### For Chrome/Edge/Brave:

1. **Download the pinyin library:**
   ```bash
   cd netflix-pinyin-extension
   mkdir -p lib
   # Download pinyin-pro from CDN or npm
   curl -o lib/pinyin-pro.min.js https://cdn.jsdelivr.net/npm/pinyin-pro@latest/dist/index.js
   ```
   
   Or install via npm:
   ```bash
   npm install pinyin-pro
   cp node_modules/pinyin-pro/dist/index.js lib/pinyin-pro.min.js
   ```

2. **Create extension icons** (or use placeholder images):
   - Create `icons/icon16.png` (16x16)
   - Create `icons/icon48.png` (48x48)
   - Create `icons/icon128.png` (128x128)

3. **Load the extension:**
   - Open Chrome/Edge and go to `chrome://extensions/` (or `edge://extensions/`)
   - Enable "Developer mode" (toggle in top right)
   - Click "Load unpacked"
   - Select the `netflix-pinyin-extension` folder (the extension works for Viki despite the folder name)

4. **Navigate to Viki:**
   - Go to [viki.com](https://www.viki.com)
   - Start watching any content with Chinese subtitles
   - Pinyin will automatically appear!

## Usage

1. **Enable/Disable:**
   - Click the extension icon in your browser toolbar
   - Toggle the switch to enable or disable pinyin overlay

2. **Adjust Position:**
   - Open the extension popup
   - Select "Above Subtitles" or "Below Subtitles"

3. **Change Font Size:**
   - Open the extension popup
   - Choose from Small, Medium, Large, or Extra Large

## How It Works

1. The extension monitors Viki's video player for subtitle elements
2. When Chinese characters are detected, it converts them to pinyin
3. The pinyin is overlaid above or below the original subtitles
4. The overlay updates automatically as subtitles change

## Technical Details

- Uses `MutationObserver` to detect subtitle changes in real-time
- Caches pinyin conversions for performance
- Handles Viki's dynamic page loading (SPA navigation)
- Works with Viki's Video.js-based player and various subtitle rendering methods
- Supports multiple subtitle selector patterns for compatibility

## Requirements

- Chrome, Edge, Brave, or other Chromium-based browser
- Viki account (to watch content)
- Content with Chinese subtitles enabled

## Troubleshooting

**Pinyin not appearing:**
- Make sure Chinese subtitles are enabled in Viki
- Check that the extension is enabled in the popup
- Refresh the Viki page
- Try disabling and re-enabling the extension
- Viki may use different subtitle containers - the extension tries multiple selectors

**Pinyin position is wrong:**
- Adjust the position setting in the extension popup
- The extension tries to automatically position, but Viki's UI can vary

**Performance issues:**
- The extension uses caching to minimize processing
- If you experience lag, try disabling and re-enabling

## Development

To modify the extension:

1. Edit the files in this directory
2. Go to `chrome://extensions/`
3. Click the refresh icon on the extension card
4. Reload the Viki page

## Notes

- This extension only works on Viki.com (web browser version)
- It requires Chinese subtitles to be enabled in Viki
- The extension reads subtitle text but does not modify Viki's content
- Pinyin conversion uses the pinyin-pro library
- Works with Viki's Video.js player and various subtitle formats

## Sharing the Extension

See [SHARING.md](SHARING.md) for detailed instructions on how to share this extension with others.

**Quick share:**
```bash
./share-extension.sh
```
This creates a zip file you can share.

## License

This is a personal project for educational purposes.

## Credits

- Uses [pinyin-pro](https://github.com/zh-lx/pinyin-pro) for pinyin conversion

