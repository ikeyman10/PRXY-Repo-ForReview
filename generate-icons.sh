#!/bin/bash

# iOS App Icon Generator Script
# This script generates all required iOS app icon sizes from a source image

# Source image path (update this to point to your Logo.png file)
SOURCE_IMAGE="./Logo.png"

# Output directory
OUTPUT_DIR="./ios/PRXYApp/Images.xcassets/AppIcon.appiconset"

# Check if source image exists
if [ ! -f "$SOURCE_IMAGE" ]; then
    echo "Error: Source image '$SOURCE_IMAGE' not found!"
    echo "Please place your Logo.png in the project root or update the SOURCE_IMAGE path in this script."
    exit 1
fi

# Create output directory if it doesn't exist
mkdir -p "$OUTPUT_DIR"

echo "Generating iOS app icons from $SOURCE_IMAGE..."

# Function to resize image using sips (built-in macOS tool)
resize_icon() {
    local size=$1
    local filename=$2
    echo "Generating $filename (${size}x${size})..."
    sips -z $size $size "$SOURCE_IMAGE" --out "$OUTPUT_DIR/$filename" > /dev/null 2>&1
}

# Generate all required icon sizes
resize_icon 40 "icon-20@2x.png"      # 20pt @2x
resize_icon 60 "icon-20@3x.png"      # 20pt @3x
resize_icon 58 "icon-29@2x.png"      # 29pt @2x
resize_icon 87 "icon-29@3x.png"      # 29pt @3x
resize_icon 80 "icon-40@2x.png"      # 40pt @2x
resize_icon 120 "icon-40@3x.png"     # 40pt @3x / 60pt @2x
resize_icon 120 "icon-60@2x.png"     # 60pt @2x (same as 40pt @3x)
resize_icon 180 "icon-60@3x.png"     # 60pt @3x
resize_icon 1024 "icon-1024.png"     # App Store

echo "✅ All icons generated successfully!"
echo "Icons created in: $OUTPUT_DIR"
echo ""
echo "Next steps:"
echo "1. Open Xcode and verify the icons appear in Images.xcassets > AppIcon"
echo "2. Clean build folder (Cmd+Shift+K in Xcode)"
echo "3. Build and archive your app for TestFlight"
