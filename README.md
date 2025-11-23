# CentroPool App

This is a [**React Native 0.81**](https://reactnative.dev) project with **React Navigation** and **CMS-Centropool API** integration, bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

## Features

- ✅ React Native 0.81
- ✅ React Navigation (Stack Navigator)
- ✅ CMS-Centropool API integration
- ✅ TypeScript support
- ✅ Axios for HTTP requests
- ✅ Modern UI with Safe Area support

## Project Structure

```
CentroPoolApp/
├── src/
│   ├── config/          # Configuration files
│   │   └── api.config.ts
│   ├── navigation/      # Navigation setup
│   │   └── AppNavigator.tsx
│   ├── screens/         # App screens
│   │   ├── HomeScreen.tsx
│   │   └── DetailsScreen.tsx
│   ├── services/        # API services
│   │   └── api.ts
│   └── types/           # TypeScript types
│       └── index.ts
├── App.tsx              # Main app component
└── index.js             # Entry point
```

## Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

## Step 1: Start Metro

First, you will need to run **Metro**, the JavaScript build tool for React Native.

To start the Metro dev server, run the following command from the root of your React Native project:

```sh
# Using npm
npm start

# OR using Yarn
yarn start
```

## Step 2: Build and run your app

With Metro running, open a new terminal window/pane from the root of your React Native project, and use one of the following commands to build and run your Android or iOS app:

### Android

```sh
# Using npm
npm run android

# OR using Yarn
yarn android
```

### iOS

For iOS, remember to install CocoaPods dependencies (this only needs to be run on first clone or after updating native deps).

The first time you create a new project, run the Ruby bundler to install CocoaPods itself:

```sh
bundle install
```

Then, and every time you update your native dependencies, run:

```sh
bundle exec pod install
```

For more information, please visit [CocoaPods Getting Started guide](https://guides.cocoapods.org/using/getting-started.html).

```sh
# Using npm
npm run ios

# OR using Yarn
yarn ios
```

If everything is set up correctly, you should see your new app running in the Android Emulator, iOS Simulator, or your connected device.

This is one way to run your app — you can also build it directly from Android Studio or Xcode.

## Step 3: Configure CMS-Centropool API

Before running the app, configure your API endpoint:

1. Open `src/config/api.config.ts`
2. Update the `BASE_URL` with your CMS-Centropool API endpoint
3. Update the `ENDPOINTS` object with your actual API endpoints

Example:
```typescript
export const API_CONFIG = {
  BASE_URL: 'https://your-api.cms-centropool.com',
  ENDPOINTS: {
    CONTENT: '/api/content',
    // ... other endpoints
  },
};
```

4. Update `src/services/api.ts` to use the config:
```typescript
import { API_CONFIG } from '../config/api.config';

// Update the base URL
const API_BASE_URL = API_CONFIG.BASE_URL;
```

5. Update `src/screens/HomeScreen.tsx` to use actual API calls:
```typescript
const response = await apiService.get<ContentItem[]>(API_CONFIG.ENDPOINTS.CONTENT);
```

## Step 4: Install iOS Dependencies

For iOS, you need to install CocoaPods dependencies:

```sh
cd ios
bundle exec pod install
cd ..
```

## Step 5: Modify your app

Now that you have successfully run the app, let's make changes!

Open `App.tsx` or any screen file in your text editor of choice and make some changes. When you save, your app will automatically update and reflect these changes — this is powered by [Fast Refresh](https://reactnative.dev/docs/fast-refresh).

When you want to forcefully reload, for example to reset the state of your app, you can perform a full reload:

- **Android**: Press the <kbd>R</kbd> key twice or select **"Reload"** from the **Dev Menu**, accessed via <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS).
- **iOS**: Press <kbd>R</kbd> in iOS Simulator.

## Congratulations! :tada:

You've successfully run and modified your React Native App. :partying_face:

### Now what?

- If you want to add this new React Native code to an existing application, check out the [Integration guide](https://reactnative.dev/docs/integration-with-existing-apps).
- If you're curious to learn more about React Native, check out the [docs](https://reactnative.dev/docs/getting-started).

# Troubleshooting

If you're having issues getting the above steps to work, see the [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

## API Service Usage

The app includes a pre-configured API service (`src/services/api.ts`) that you can use to make HTTP requests:

```typescript
import apiService from './services/api';

// GET request
const data = await apiService.get('/api/endpoint');

// POST request
const result = await apiService.post('/api/endpoint', { data });

// Set authentication token
apiService.setAuthToken('your-token-here');
```

## Navigation

The app uses React Navigation with a Stack Navigator. To add new screens:

1. Create a new screen component in `src/screens/`
2. Add the screen to `src/navigation/AppNavigator.tsx`:

```typescript
<Stack.Screen name="NewScreen" component={NewScreen} />
```

3. Update the `RootStackParamList` type in `AppNavigator.tsx`:

```typescript
export type RootStackParamList = {
  Home: undefined;
  Details: { item: ContentItem };
  NewScreen: { param: string }; // Add your screen params
};
```

# Learn More

To learn more about React Native and the libraries used, take a look at the following resources:

- [React Native Website](https://reactnative.dev) - learn more about React Native.
- [React Navigation](https://reactnavigation.org) - learn about React Navigation.
- [Getting Started](https://reactnative.dev/docs/environment-setup) - an **overview** of React Native and how setup your environment.
- [Learn the Basics](https://reactnative.dev/docs/getting-started) - a **guided tour** of the React Native **basics**.
- [Blog](https://reactnative.dev/blog) - read the latest official React Native **Blog** posts.
- [`@facebook/react-native`](https://github.com/facebook/react-native) - the Open Source; GitHub **repository** for React Native.
