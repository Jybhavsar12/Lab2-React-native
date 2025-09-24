# Lab_2 - React Native Project Structure & Development Setup

This is a React Native project for CPAN 213 - Cross-Platform Mobile Development, focusing on proper project organization, development tools setup, and best practices.

## Project Structure

### Folder Organization
- `src/components/` - Reusable UI components
- `src/screens/` - Screen components  
- `src/services/` - API and configuration services
- `src/utils/` - Utility functions
- `src/constants/` - App constants

### Complete Project Structure

```
Lab_2/
├── App.tsx                    # Main application component
├── package.json               # Project dependencies and scripts
├── package-lock.json          # Locked dependency versions
├── README.md                  # Project documentation
├── PROJECT_STRUCTURE.md       # Detailed project structure
├── app.json                   # React Native app configuration
├── metro.config.js            # Metro bundler configuration
├── tsconfig.json              # TypeScript configuration
├── babel.config.js            # Babel transpiler configuration
├── jest.config.js             # Jest testing configuration
├── .eslintrc.js               # ESLint configuration
├── .prettierrc.js             # Prettier configuration
├── .eslintignore              # ESLint ignore rules
├── .prettierignore            # Prettier ignore rules
├── .gitignore                 # Git ignore rules
├── Gemfile                    # Ruby dependencies
├── .bundle/                   # Bundle configuration
│   └── config                 # Bundle config file
├── .vscode/                   # VS Code configuration
│   └── tasks.json             # VS Code tasks
├── scripts/                   # Development scripts
│   └── dev-setup.sh           # Development environment setup
├── src/                       # Source code
│   ├── components/            # Reusable UI components
│   │   └── common/           # Shared components
│   │       └── Header.js     # Header component
│   ├── screens/              # Screen components
│   │   └── Home/            # Home screen
│   │       └── HomeScreen.js # Home screen implementation
│   ├── services/            # API and configuration services
│   │   └── config.js        # Application configuration
│   ├── utils/               # Utility functions
│   └── constants/           # App constants
│       └── Colors.js        # Color palette and theme constants
├── android/                   # Android-specific files
├── ios/                       # iOS-specific files
├── __tests__/                 # Test files
└── node_modules/              # Dependencies (auto-generated)
```

## Getting Started

> **Note**: Make sure you have completed the [React Native development environment setup](https://reactnative.dev/docs/environment-setup) before proceeding.

### Step 1: Install Dependencies

```bash
npm install
```

### Step 2: Install iOS Dependencies (iOS only)

```bash
cd ios && pod install && cd ..
```

### Step 3: Start Metro

```bash
npm start
```

### Step 4: Run the Application

#### For Android:
```bash
npm run android
```

#### For iOS:
```bash
npm run ios
```

## Development Scripts

- `npm run dev:android` - Start development for Android
- `npm run dev:ios` - Start development for iOS  
- `npm run lint` - Check code quality
- `npm run lint:fix` - Fix linting issues automatically
- `npm run format` - Format code with Prettier
- `npm run format:check` - Check code formatting
- `npm run test` - Run tests
- `npm run clean` - Clean project build artifacts

## Environment Configuration

- Development: `.env.development`
- Production: `.env.production`

## Troubleshooting Common Issues

### ESLint Issues
```bash
# Clear ESLint cache
npx eslint --cache --cache-location ./node_modules/.cache/.eslintcache

# Reset ESLint configuration
rm -rf node_modules && npm install
```

### VS Code Not Debugging
1. Ensure React Native Tools extension is installed
2. Restart VS Code
3. Check that Metro bundler is running
4. Verify `.vscode/launch.json` is correctly configured

### Metro Bundler Issues
```bash
# Reset Metro cache
npx react-native start --reset-cache

# Clean project completely
npx react-native-clean-project
```

### Android Build Issues
```bash
# Clean Android build
npm run clean:android

# Complete reset
rm -rf node_modules
npm install
npm run clean:android
npm run android
```

### iOS Build Issues
```bash
# Clean iOS build
npm run clean:ios

# Reinstall pods
cd ios && pod install && cd ..
```

## Lab Deliverables

### 1. Updated Project Structure
- Organized `src/` folder with proper structure
- Index files for clean imports
- Separated concerns (components, screens, utils, etc.)

### 2. Configuration Files
- Working ESLint and Prettier setup
- VS Code debugging configuration
- Environment variable configuration
- Custom npm scripts

### 3. Lab Report Requirements
Include in your PDF submission:
- Screenshots of your organized project structure
- Screenshot of ESLint running successfully
- Screenshot of Prettier formatting code
- Screenshot of VS Code debugging session
- Documentation of any issues encountered and solutions

## Dependencies

### Main Dependencies
- React Native 0.81.4
- React 19.1.0
- React Native Safe Area Context

### Development Dependencies
- ESLint for code linting
- Prettier for code formatting
- Jest for testing
- TypeScript support



---

**Course**: CPAN 213 - Cross-Platform Mobile Development  
**Lab**: Lab 2 - Project Structure & Development Setup
**Name **: Jyot Harshakumar Bhavsar
**Student ID**: N01738884
**Date**: 24th September, 2025