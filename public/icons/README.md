# SVG Icons Guide

## Folder Structure

The project supports custom SVG icons in two locations:

1. **`/public/icons/`** - Static SVG files served directly
2. **`/src/components/icons/`** - React components for dynamic icons

## Current Feature Icons

The Features section uses 6 custom SVG icons located in `/public/icons/`:

1. **`050-website.svg`** - Website Customization feature
2. **`001-megaphone.svg`** - Social Media Marketing feature  
3. **`030-programming.svg`** - Custom Development feature
4. **`013-data link.svg`** - API Integration feature
5. **`009-design thinking.svg`** - AI Integration feature
6. **`025-headphone.svg`** - Free Support feature

## How to Replace Icons

To replace any icon with your custom SVG:

1. **Save your SVG file** with the same name in `/public/icons/`
2. **Ensure SVG uses `currentColor`** for stroke/fill to work with the theme
3. **Recommended dimensions**: 64x64 viewBox for consistency
4. **The icon will automatically update** on the website

## SVG Requirements

For best results, your SVG icons should:

- Use `currentColor` for fills and strokes to inherit theme colors
- Have a consistent viewBox (64x64 recommended)
- Be optimized (remove unnecessary elements)
- Work well in white/light colors (since they'll be inverted)

## Example SVG Structure

```svg
<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none">
  <path d="..." stroke="currentColor" stroke-width="2"/>
  <circle cx="32" cy="32" r="4" fill="currentColor"/>
</svg>
```

## Features Grid Layout

The features are displayed in a **3-column grid** on desktop:
- Row 1: Website Customization | Social Media Marketing | Custom Development  
- Row 2: API Integration | AI Integration | Free Support

This creates a balanced 2x3 layout that looks professional and organized.