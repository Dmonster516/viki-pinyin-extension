# How to Share the Viki Pinyin Extension

There are several ways to share this extension with others:

## Method 1: Share the Folder (Easiest for Testing)

This is the simplest method for sharing with friends or testers.

### Steps:

1. **Zip the extension folder:**
   ```bash
   cd /Users/ktair/Documents
   zip -r viki-pinyin-extension.zip viki-pinyin-extension
   ```

2. **Share the zip file:**
   - Email it
   - Upload to Google Drive/Dropbox
   - Share via any file sharing service

3. **Recipient instructions:**
   - Extract the zip file
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Load unpacked"
   - Select the extracted `viki-pinyin-extension` folder

## Method 2: Package as .crx File

This creates a single installable file, but recipients still need to enable Developer mode.

### Steps:

1. **Package the extension:**
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Click "Pack extension"
   - Browse to: `/Users/ktair/Documents/viki-pinyin-extension`
   - Leave "Private key file" empty (first time packaging)
   - Click "Pack Extension"
   - Chrome will create `viki-pinyin-extension.crx` and `viki-pinyin-extension.pem` (private key - keep this safe!)

2. **Share the .crx file:**
   - Share `viki-pinyin-extension.crx` (NOT the .pem file)
   - The .pem file is your private key - keep it secret!

3. **Recipient instructions:**
   - Download the .crx file
   - Open Chrome and go to `chrome://extensions/`
   - Enable "Developer mode"
   - Drag and drop the .crx file onto the extensions page
   - Click "Add extension" when prompted

**Note:** Chrome may show a warning about installing extensions from outside the Chrome Web Store. This is normal for developer extensions.

## Method 3: Publish to Chrome Web Store (For Public Distribution)

This is the best method for sharing with many people, but requires:
- Chrome Web Store Developer account ($5 one-time fee)
- Review process (can take days/weeks)
- More setup

### Steps:

1. **Prepare for publishing:**
   - Create a Chrome Web Store Developer account at https://chrome.google.com/webstore/devconsole
   - Pay the $5 registration fee (one-time)
   - Prepare screenshots and descriptions

2. **Package the extension:**
   - Use Method 2 to create a .zip file (not .crx)
   - The zip should contain all files EXCEPT:
     - `.pem` files
     - `node_modules/` (if any)
     - `.git/` folder
     - Any development files

3. **Upload to Chrome Web Store:**
   - Go to Chrome Web Store Developer Dashboard
   - Click "New Item"
   - Upload the zip file
   - Fill in store listing details
   - Submit for review

## Quick Share Script

I've created a script to make sharing easier. Run:

```bash
cd /Users/ktair/Documents/viki-pinyin-extension
./share-extension.sh
```

This will create a zip file ready to share.

## Important Notes

- **For personal use/testing:** Method 1 (zip folder) is easiest
- **For a few friends:** Method 2 (.crx file) is convenient
- **For public distribution:** Method 3 (Chrome Web Store) is best
- **Security:** Never share the `.pem` file - it's your private key!

## Troubleshooting

**"Extensions cannot be installed from this website"**
- Recipient needs to enable Developer mode first
- Or use Method 1 (Load unpacked) instead

**"Package is invalid"**
- Make sure all required files are included
- Check that `manifest.json` is valid
- Ensure icons exist

**Extension doesn't work for recipient**
- Make sure they have the pinyin library (`lib/pinyin-pro.min.js`)
- Check that they're on viki.com
- Verify Chinese subtitles are enabled

