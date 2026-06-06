# 2048 — React Native

A pixel-faithful clone of the classic [2048](https://play2048.co) puzzle game, built with React Native. Swipe tiles or use the on-screen D-pad (and arrow keys on Mac/iPad) to slide and merge matching numbers until you reach the 2048 tile.

## Features

- Smooth slide + merge animations with a pop effect on merge
- Swipe gestures on the board
- Responsive on-screen D-pad (scales to any screen size)
- Arrow-key support via a native Swift module (iOS / macOS Catalyst)
- Score & best-score tracking
- Win / game-over modal with restart

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | React Native 0.85.3 (new architecture) |
| Language | TypeScript 5 |
| UI | React 19 + React Native core components |
| Animations | React Native `Animated` API (native driver) |
| Safe area | `react-native-safe-area-context` |
| Native module | Swift (`ArrowKeyModule`) + `KeyAwareWindow` for keyboard events |
| Bundler | Metro |
| Linting | ESLint + `@react-native/eslint-config` |
| Node | ≥ 22.11 |

## Project Structure

```
src/
  components/
    Board.tsx     — 4×4 grid, swipe handling, per-tile animations
    Tile.tsx      — single tile with color scheme
  hooks/
    useGame.ts    — game state machine (tiles, score, status)
  utils/
    gameLogic.ts  — pure move/merge logic, tile colors
ios/rn2048/
  ArrowKeyModule.swift   — exposes arrow-key events to JS
  KeyAwareWindow.swift   — UIWindow subclass that intercepts key presses
App.tsx           — root screen, D-pad, score boxes, modals
```

## Getting Started

```bash
# install deps
npm install
cd ios && bundle exec pod install && cd ..

# iOS
npm run ios

# Android
npm run android
```

> Requires Xcode 16+ for iOS and Android Studio for Android.

## How It Works

- **Game logic** (`gameLogic.ts`) is fully pure: `moveTiles` takes an array of tiles and a direction, returns a new tile array + dying tiles (those consumed by merges) + score delta + a `moved` flag.
- **Animations** in `Board.tsx` use `useLayoutEffect` to compute slide offsets before the first paint, then run `Animated.parallel` so slides and merge-pops play in sync.
- **Arrow keys** on physical keyboards (Mac Catalyst / iPad) are captured in Swift via `KeyAwareWindow`, converted to `arrowKey` events, and consumed in `App.tsx` via `NativeEventEmitter`.
