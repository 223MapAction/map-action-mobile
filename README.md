# Map Action Mobile

Mobile app of [Map Action](https://map-action.com), a platform for reporting and handling environmental and
water-related incidents.

Citizens use it to report an incident: a photo, an optional title, description, short video and voice note,
and the location captured automatically. They then follow what happens to their report. Field agents use the
same app to receive and handle the incidents assigned to them.

The app is a client of the [Map Action API](https://github.com/223MapAction/map-action-api): it does not work
on its own.

## Features

| Area | What it does |
|---|---|
| Reporting | Photo, title, description, 5-second video, voice note, automatic geolocation |
| Follow-up | History of one's reports and their status, notifications |
| Field agents | Separate space: sign-in with a PIN, incidents assigned to the agent, intervention details |
| Sign-in | Phone number with a one-time code, anonymous mode, or Google account |

## Tech stack

-   **React Native 0.81** with **Expo SDK 54** and **Expo Router** (file-based routing in [`app/`](app)).
-   **@react-native-firebase/messaging** and **expo-notifications** for push notifications.
-   **@clerk/clerk-expo** for Google sign-in, optional (see [`utils/clerkConfig.js`](utils/clerkConfig.js)).

## Requirements

-   **Node.js 20** or later.
-   **Android Studio** (Android SDK and an emulator) to run on Android, and/or **Xcode** on macOS to run on iOS.
-   A running instance of the [Map Action API](https://github.com/223MapAction/map-action-api#setup).

The app uses native modules (Firebase), so it does **not** run in Expo Go: it runs as a development build,
built by the commands below.

## Installation

### 1. Clone and install

```bash
git clone https://github.com/223MapAction/map-action-mobile.git
cd map-action-mobile
npm install
```

### 2. Point the app to your API

The API address is set in [`api/apiUrl.js`](api/apiUrl.js):

```js
export const ApiUrl = "https://api.map-action.com";
```

> **Change it before running the app.** By default it targets the Map Action production API: reports made
> while testing would go into real data. For a local API (see its README), use the address of your machine
> as seen from the emulator, for example `http://10.0.2.2` on the Android emulator.

### 3. Configure the environment

Create a `.env` file at the root of the project. It is never committed.

| Variable | Required | Purpose |
|---|---|---|
| `EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY` | No | Clerk key, used only for Google sign-in. Without it, the app works normally and simply hides the "Continuer avec Google" button: phone sign-in, the no-account mode and the field agent space do not use Clerk. |
| `EXPO_PUBLIC_ANDROID_CLIENT_ID`, `EXPO_PUBLIC_IOS_CLIENT_ID` | No | Google OAuth client IDs, for Google sign-in. |
| `EXPO_PUBLIC_FIREBASE_ENABLED` | No | Set to `false` to build the app without Firebase (see below). Default: Firebase enabled. |
| `EXPO_PUBLIC_MAPBOX_SECRET_TOKEN` | No | Mapbox token, used to name the area of an incident. Without it, the area shows as "Zone inconnue". |

Push notifications use Firebase Cloud Messaging, with the Firebase project described by
[`google-services.json`](google-services.json) (Android) and [`GoogleService-Info.plist`](GoogleService-Info.plist)
(iOS). To use your own Firebase project, replace these two files with yours.

Firebase is optional. With `EXPO_PUBLIC_FIREBASE_ENABLED=false`, [`app.config.js`](app.config.js) removes the
Firebase plugins and files from the build, and the app runs without them: notifications are still listed in the
in-app "Notifications" screen, which reads them from the Map Action API; only push alerts on the phone are
missing. See [`utils/pushConfig.js`](utils/pushConfig.js).

### 4. Run

```bash
npm run android   # builds and opens the app on an Android emulator or device
npm run ios       # same on iOS (macOS only)
```

After the first build, `npm start` is enough to reload the JavaScript.

## Commands

```bash
npm start         # starts the development server
npm run android   # development build for Android
npm run ios       # development build for iOS
npm run lint      # ESLint
```

## Building for the stores

Builds are made with [EAS Build](https://docs.expo.dev/build/introduction/), using the profiles in
[`eas.json`](eas.json): `development`, `preview` (installable Android APK) and `production`.

```bash
npx eas build --profile preview --platform android
```

## Project structure

| Folder | Content |
|---|---|
| [`app/`](app) | Screens and navigation (Expo Router). `(tabs)` is the citizen space, `(tabs_agent)` the field agent space. |
| [`api/`](api) | API address and calls to the Map Action API |
| [`Composants/`](Composants) | Shared UI components |
| [`hooks/`](hooks) | React hooks, including push notifications |
| [`services/`](services), [`utils/`](utils), [`storage/`](storage) | Helpers, sign-in configuration, local storage |
| [`assets/`](assets) | Images, fonts and sounds |

## The other components

-   [`map-action-api`](https://github.com/223MapAction/map-action-api): the API this app talks to
-   [`map-action-dashboard`](https://github.com/223MapAction/map-action-dashboard): the web tool used by organizations
-   [`map-action-ai-service`](https://github.com/223MapAction/map-action-ai-service): image analysis and assistant

## Contributing

Map Action is an open source project. Please follow our [contribution guidelines](CONTRIBUTING.md) and the
[code of conduct](https://github.com/223MapAction/.github/blob/main/CODE_OF_CONDUCT.md).

## License

Distributed under the **GNU Affero General Public License v3.0 (AGPL-3.0)**: see [LICENSE](LICENSE).

The Map Action name, logo and brand images belong to Map Action Mali and are not covered by the AGPL-3.0.
