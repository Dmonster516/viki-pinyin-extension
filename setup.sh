#!/bin/bash
# Setup script for Netflix Pinyin Extension

echo "Setting up Netflix Pinyin Extension..."

# Create icons directory if it doesn't exist
mkdir -p icons

# Check if pinyin library exists
if [ ! -f "lib/pinyin-pro.min.js" ]; then
    echo "Downloading pinyin-pro library..."
    curl -L -o lib/pinyin-pro.min.js https://cdn.jsdelivr.net/npm/pinyin-pro@3.15.0/dist/index.js
fi

# Create placeholder icons (you can replace these with actual icons later)
echo "Creating placeholder icons..."
# Create simple 16x16 icon
convert -size 16x16 xc:transparent -fill "#e50914" -draw "circle 8,8 8,4" icons/icon16.png 2>/dev/null || echo "Note: ImageMagick not installed. Please create icons manually."

echo "Setup complete!"
echo ""
echo "Next steps:"
echo "1. Create icon files (icon16.png, icon48.png, icon128.png) in the icons/ directory"
echo "2. Load the extension in Chrome/Edge:"
echo "   - Go to chrome://extensions/ (or edge://extensions/)"
echo "   - Enable 'Developer mode'"
echo "   - Click 'Load unpacked'"
echo "   - Select this directory"
echo "3. Navigate to Netflix and start watching!"

