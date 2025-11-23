# Setup Guide

## Quick Start

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure API:**
   - Open `src/config/api.config.ts`
   - Update `BASE_URL` with your CMS-Centropool API endpoint
   - Update `ENDPOINTS` with your actual API endpoints

3. **For iOS (first time only):**
   ```bash
   cd ios
   bundle install
   bundle exec pod install
   cd ..
   ```

4. **Start Metro bundler:**
   ```bash
   npm start
   ```

5. **Run the app:**
   - iOS: `npm run ios`
   - Android: `npm run android`

## Using the API Service

### Basic Usage

```typescript
import apiService from './services/api';
import { API_CONFIG } from './config/api.config';

// GET request
const data = await apiService.get(API_CONFIG.ENDPOINTS.CONTENT);

// POST request
const result = await apiService.post(API_CONFIG.ENDPOINTS.CONTENT, {
  title: 'New Item',
  content: 'Content here'
});

// With authentication
apiService.setAuthToken('your-token-here');
```

### Example: Fetching Content

Update `src/screens/HomeScreen.tsx`:

```typescript
import { API_CONFIG } from '../config/api.config';

const fetchData = async () => {
  try {
    setLoading(true);
    const response = await apiService.get<ContentItem[]>(
      API_CONFIG.ENDPOINTS.CONTENT
    );
    setData(response);
  } catch (err: any) {
    setError(err.message || 'Failed to fetch data');
  } finally {
    setLoading(false);
  }
};
```

## Adding New Screens

1. Create a new screen in `src/screens/NewScreen.tsx`
2. Add it to `src/navigation/AppNavigator.tsx`:

```typescript
import NewScreen from '../screens/NewScreen';

// In the Stack.Navigator:
<Stack.Screen name="NewScreen" component={NewScreen} />
```

3. Update the type definition:

```typescript
export type RootStackParamList = {
  Home: undefined;
  Details: { item: ContentItem };
  NewScreen: { param?: string }; // Add your params
};
```

4. Navigate to it:

```typescript
navigation.navigate('NewScreen', { param: 'value' });
```

## Environment Variables

To use environment variables, you can:

1. Install `react-native-config`:
   ```bash
   npm install react-native-config
   ```

2. Create a `.env` file:
   ```
   API_BASE_URL=https://api.cms-centropool.com
   ```

3. Update `src/config/api.config.ts`:
   ```typescript
   import Config from 'react-native-config';
   
   BASE_URL: Config.API_BASE_URL || 'https://api.cms-centropool.com',
   ```

## Troubleshooting

### iOS Build Issues

If you encounter CocoaPods issues:
```bash
cd ios
rm -rf Pods Podfile.lock
bundle exec pod install
cd ..
```

### Android Build Issues

Clean and rebuild:
```bash
cd android
./gradlew clean
cd ..
npm run android
```

### Metro Bundler Issues

Reset Metro cache:
```bash
npm start -- --reset-cache
```

