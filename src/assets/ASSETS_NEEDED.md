# Required Assets

The following asset files are referenced in `app.json` and need to be created:

## Icon Files

1. **assets/icon.png** (1024x1024)
   - App icon for iOS and Android
   - Should be a square image

2. **assets/splash.png** (1242x2436 recommended)
   - Splash screen image
   - Displayed when app is launching

3. **assets/adaptive-icon.png** (1024x1024)
   - Android adaptive icon
   - Foreground layer for Android

4. **assets/favicon.png** (48x48 or larger)
   - Web favicon
   - For web version of the app

## Temporary Solution

For development, you can use placeholder images or run:
```bash
npx expo prebuild --clean
```

This will generate default Expo assets if they don't exist.

## Future Assets

Additional assets will be added to this folder:
- Custom fonts
- Illustrations
- Icons and graphics
- Images for onboarding
