#!/bin/bash
# Create simple icon files using sips or base64

# Create a simple 16x16 red square PNG (minimal valid PNG)
create_icon() {
  local size=$1
  local filename="icon${size}.png"
  
  # Create a simple red square using sips
  # First create a solid color image
  sips -s format png --setProperty format png -z $size $size /System/Library/CoreServices/DefaultDesktop.heic --out "$filename" 2>/dev/null || \
  # Fallback: create using Python (if available)
  python3 -c "
from struct import pack
size = $size
# Minimal valid PNG: 1x1 red pixel, scaled
png_data = b'\x89PNG\r\n\x1a\n' + \
    pack('>I', 13) + b'IHDR' + pack('>II', size, size) + b'\x08\x02\x00\x00\x00' + \
    pack('>I', 0) + b'IDAT' + b'\x78\x9c\x63\x00\x01\x00\x00\x05\x00\x01' + \
    pack('>I', 0) + b'IEND' + b'\xaeB`\x82'
with open('$filename', 'wb') as f:
    f.write(png_data)
" 2>/dev/null || echo "Could not create $filename"
}

create_icon 16
create_icon 48
create_icon 128

echo "Icons created (or attempted)"
