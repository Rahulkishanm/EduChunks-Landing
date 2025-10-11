# eduChunks Landing Page

A modern, Spotify-inspired landing page for eduChunks - an AI-powered platform that converts PDFs into intelligent audio playlists.

## Features

- 🎨 Dark, modern UI with Spotify-like aesthetics
- 📱 Responsive design with mobile-first approach
- 🔥 Firebase integration for email collection
- ⚡ Built with React + Vite for fast development
- 🎯 TailwindCSS for styling
- 📧 Email waitlist with Firebase Firestore

## Tech Stack

- **React 18** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **TailwindCSS** - Styling
- **Firebase** - Backend services (Firestore for email storage)
- **Firebase Hosting** - Deployment

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- Firebase CLI
- Firebase project

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Set up Firebase:**
   - Create a new Firebase project at [console.firebase.google.com](https://console.firebase.google.com)
   - Enable Firestore Database
   - Get your Firebase config from Project Settings > General > Your apps
   - Update `src/firebase.ts` with your actual Firebase config

3. **Update Firebase project ID:**
   - Replace `your-project-id` in `.firebaserc` with your actual Firebase project ID

### Development

```bash
# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

### Firebase Setup

1. **Install Firebase CLI:**
   ```bash
   npm install -g firebase-tools
   ```

2. **Login to Firebase:**
   ```bash
   firebase login
   ```

3. **Initialize Firebase in your project:**
   ```bash
   firebase init hosting
   ```
   - Choose your Firebase project
   - Set public directory to `dist`
   - Configure as single-page app: Yes
   - Set up automatic builds: No

4. **Update Firebase config:**
   - Replace the placeholder values in `src/firebase.ts` with your actual Firebase config
   - Update `.firebaserc` with your project ID

### Deployment

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Deploy to Firebase:**
   ```bash
   firebase deploy
   ```

   Or use the npm script:
   ```bash
   npm run deploy
   ```

## Firebase Configuration

Update `src/firebase.ts` with your Firebase project configuration:

```typescript
const firebaseConfig = {
  apiKey: "your-api-key",
  authDomain: "your-project.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project.appspot.com",
  messagingSenderId: "123456789",
  appId: "your-app-id"
};
```

## Project Structure

```
├── src/
│   ├── App.tsx          # Main React component
│   ├── main.tsx         # React entry point
│   ├── index.css        # Global styles with Tailwind
│   └── firebase.ts      # Firebase configuration
├── public/              # Static assets
├── dist/                # Production build (generated)
├── firebase.json        # Firebase hosting config
├── .firebaserc          # Firebase project config
└── package.json         # Dependencies and scripts
```

## Features Overview

- **Hero Section**: Compelling headline with phone mockup
- **Problem/Solution**: Clear value proposition
- **How It Works**: 3-step process explanation
- **Features**: Core benefits and features
- **Email Collection**: Firebase-powered waitlist signup
- **Responsive Design**: Works on all devices

## Customization

- Update colors in the `BG` object in `App.tsx`
- Modify content in the component sections
- Add new sections by following the `Section` component pattern
- Update Firebase rules for email collection if needed

## License

© 2024 eduChunks. All rights reserved.
