# Project Structure - Lab_2

## Root Directory

```
Lab_2/
├── App.tsx                    # Main application component
├── package.json               # Project dependencies and scripts
├── package-lock.json          # Locked dependency versions
├── README.md                  # Project documentation
├── PROJECT_STRUCTURE.md       # This file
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
└── node_modules/              # Dependencies (auto-generated)
```

## Source Code Structure

```
src/
├── components/                # Reusable UI components
│   └── common/               # Shared components
│       └── Header.js         # Header component
├── screens/                  # Screen components
│   └── Home/                # Home screen
│       └── HomeScreen.js    # Home screen implementation
├── services/                # API and configuration services
│   └── config.js            # Application configuration
├── utils/                   # Utility functions
│   └── (utility files)     # Helper functions
└── constants/               # App constants
    └── Colors.js            # Color palette and theme constants
```

## Android Directory Structure

```
android/
├── app/
│   ├── build.gradle           # App-level Gradle build script
│   ├── proguard-rules.pro     # ProGuard configuration
│   └── src/
│       └── main/
│           ├── AndroidManifest.xml    # App manifest
│           ├── assets/                # Static assets
│           ├── java/com/lab_2/        # Java source files
│           │   ├── MainActivity.java  # Main activity
│           │   └── MainApplication.java # Application class
│           └── res/                   # Android resources
│               ├── drawable/          # Drawable resources
│               ├── mipmap-*/          # App icons (various DPI)
│               ├── values/            # Values (strings, colors, etc.)
│               └── xml/               # XML configurations
├── build.gradle               # Project-level Gradle build script
├── gradle.properties          # Gradle properties
├── gradlew                    # Gradle wrapper (Unix)
├── gradlew.bat               # Gradle wrapper (Windows)
├── local.properties          # Local SDK paths
├── settings.gradle           # Gradle settings
└── gradle/
    └── wrapper/
        ├── gradle-wrapper.jar
        └── gradle-wrapper.properties
```

## iOS Directory Structure

```
ios/
├── Lab_2/
│   ├── AppDelegate.swift      # App delegate implementation (Swift)
│   ├── Info.plist            # iOS app configuration
│   ├── LaunchScreen.storyboard # Launch screen
│   ├── Images.xcassets       # Image assets
│   └── PrivacyInfo.xcprivacy # Privacy configuration
├── Lab_2.xcodeproj/
│   └── project.pbxproj       # Xcode project file
├── Lab_2.xcworkspace/
│   └── contents.xcworkspacedata # Workspace configuration
├── Podfile                   # CocoaPods dependencies
├── Podfile.lock             # Locked CocoaPods versions
└── Pods/                    # CocoaPods dependencies (auto-generated)
```

## Test Directory Structure

```
__tests__/
├── App.test.tsx             # Main app component tests
└── __snapshots__/           # Jest snapshots (auto-generated)
```
