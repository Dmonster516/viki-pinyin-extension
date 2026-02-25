# How to Load the Extension in Chrome

## Step-by-Step Instructions

### Step 1: Prepare the Extension

1. **Make sure the pinyin library is downloaded:**
   ```bash
   cd netflix-pinyin-extension
   ls lib/pinyin-pro.min.js
   ```
   
   If the file doesn't exist, download it:
   ```bash
   curl -L -o lib/pinyin-pro.min.js https://cdn.jsdelivr.net/npm/pinyin-pro@3.15.0/dist/index.js
   ```

2. **Create icon files** (optional but recommended):
   - You need 3 PNG files in the `icons/` folder:
     - `icon16.png` (16x16 pixels)
     - `icon48.png` (48x48 pixels)
     - `icon128.png` (128x128 pixels)
   - You can create simple colored squares or use any image editor
   - If icons are missing, Chrome will show a default icon

### Step 2: Open Chrome Extensions Page

1. Open Google Chrome
2. In the address bar, type: `chrome://extensions/`
3. Press Enter

   **Alternative ways to get there:**
   - Click the three dots menu (⋮) → More tools → Extensions
   - Or press `Cmd+Shift+E` (Mac) / `Ctrl+Shift+E` (Windows/Linux)

### Step 3: Enable Developer Mode

1. Look for a toggle switch in the **top-right corner** that says "Developer mode"
2. Click the toggle to turn it **ON** (it should turn blue/highlighted)
3. You'll see new buttons appear: "Load unpacked", "Pack extension", etc.

### Step 4: Load the Extension

1. Click the **"Load unpacked"** button (appears after enabling Developer mode)
2. A file browser window will open
3. Navigate to the extension folder:
   - Go to: `/Users/ktair/Documents/viki-pinyin-extension`
   - **Important:** Select the `viki-pinyin-extension` folder itself (not files inside it)
4. Click **"Select"** or **"Open"**

### Step 5: Verify Installation

1. You should see the extension appear in your extensions list
2. The extension card should show:
   - Name: "Viki Pinyin Subtitles"
   - Version: 1.0.0
   - An icon (or default icon if you didn't create custom ones)
3. Make sure the extension is **enabled** (toggle switch should be ON)

### Step 6: Test the Extension

1. Go to [viki.com](https://www.viki.com)
2. Log in to your Viki account (if needed)
3. Start watching a video with Chinese subtitles
4. The extension should automatically detect and overlay pinyin!

### Troubleshooting

**"Load unpacked" button is grayed out:**
- Make sure Developer mode is enabled (toggle should be ON)

**Extension doesn't appear after loading:**
- Check the browser console for errors (click "Errors" or "Service worker" on the extension card)
- Make sure you selected the folder, not a file inside it
- Verify `manifest.json` exists in the folder

**"Manifest file is missing or unreadable" error:**
- Make sure you're selecting the correct folder
- Verify `manifest.json` is in the root of the extension folder

**Extension loads but doesn't work on Viki:**
- Make sure you're on viki.com (not a subdomain that's not in the manifest)
- Check that Chinese subtitles are enabled in Viki
- Open the extension popup (click the extension icon) and verify it's enabled
- Try refreshing the Viki page

**Icons are missing:**
- The extension will still work without icons
- Chrome will show a default puzzle piece icon
- You can create simple icons later if needed

### Quick Reference

- **Extensions page:** `chrome://extensions/`
- **Extension folder path:** `/Users/ktair/Documents/viki-pinyin-extension`
- **Test site:** https://www.viki.com

### After Installation

Once loaded, you can:
- Click the extension icon in Chrome's toolbar to open settings
- Enable/disable the pinyin overlay
- Adjust position (above/below subtitles)
- Change font size

The extension will automatically work on Viki whenever you visit the site!

