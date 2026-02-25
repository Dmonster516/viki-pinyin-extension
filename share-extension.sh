#!/bin/bash

# Script to package the extension for sharing

SCRIPT_DIR="$( cd "$( dirname "${BASH_SOURCE[0]}" )" && pwd )"
EXTENSION_NAME="viki-pinyin-extension"
PARENT_DIR="$(dirname "$SCRIPT_DIR")"
OUTPUT_DIR="$PARENT_DIR"

echo "📦 Packaging Viki Pinyin Extension for sharing..."
echo ""

# Check if we're in the right directory
if [ ! -f "$SCRIPT_DIR/manifest.json" ]; then
    echo "❌ Error: manifest.json not found. Are you in the extension directory?"
    exit 1
fi

# Check for required files
echo "✓ Checking required files..."
if [ ! -f "$SCRIPT_DIR/lib/pinyin-pro.min.js" ]; then
    echo "⚠️  Warning: pinyin-pro.min.js not found. Extension may not work."
    echo "   Run: curl -L -o lib/pinyin-pro.min.js https://cdn.jsdelivr.net/npm/pinyin-pro@3.15.0/dist/index.js"
fi

if [ ! -f "$SCRIPT_DIR/icons/icon16.png" ]; then
    echo "⚠️  Warning: Icons not found. Extension may not load properly."
fi

# Create zip file
ZIP_FILE="$OUTPUT_DIR/${EXTENSION_NAME}-share.zip"
echo ""
echo "📦 Creating zip file: $ZIP_FILE"

cd "$PARENT_DIR"
zip -r "$ZIP_FILE" "$EXTENSION_NAME" \
    -x "*.git*" \
    -x "*.DS_Store" \
    -x "*node_modules*" \
    -x "*.pem" \
    -x "*.log" \
    -x "*.tmp" \
    -x "*create_icons.sh" \
    -x "*create_proper_icons.js" \
    > /dev/null 2>&1

if [ $? -eq 0 ]; then
    echo "✅ Success! Extension packaged: $ZIP_FILE"
    echo ""
    echo "📋 To share:"
    echo "   1. Send the zip file to your recipient"
    echo "   2. They should extract it"
    echo "   3. In Chrome: chrome://extensions/ → Developer mode → Load unpacked"
    echo "   4. Select the extracted folder"
    echo ""
    echo "📊 File size: $(du -h "$ZIP_FILE" | cut -f1)"
else
    echo "❌ Error creating zip file"
    exit 1
fi

