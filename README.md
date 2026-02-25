# Pete's Donuts — vinext Edition

A WebGL product demo page featuring 3D donuts, originally built with Next.js 12, now running on [vinext](https://github.com/cloudflare/vinext) (Vite-based reimplementation of the Next.js API surface).

## Migration Summary

This project was migrated from **Next.js 12 (Pages Router)** to **vinext** with the following changes:

### Framework
- Replaced `next` with `vinext` and `vite`
- Added `vite.config.ts` with `vinext()` plugin
- Added `"type": "module"` to `package.json`
- Renamed CJS config files to `.cjs` (postcss, tailwind)
- Converted `next.config.js` to ESM

### React & Three.js
- Upgraded React from 17 to 19
- Upgraded `@react-three/fiber` from v7 to v8
- Upgraded `@react-three/drei` from v8 to v9
- Upgraded Three.js from 0.135 to 0.170

### Code Modernization
- Fixed `import { Suspense } from 'react/cjs/react.production.min'` → `import { Suspense } from 'react'`
- Replaced deprecated `THREE.Math.degToRad` → `THREE.MathUtils.degToRad`
- Replaced deprecated `planeBufferGeometry` → `planeGeometry`
- Removed conditional `useFrame` hook (React rules of hooks)
- Converted components from JS/TSX mix to TypeScript
- Added proper TypeScript interfaces

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the 3D donut scene.

## Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start vinext dev server with HMR |
| `npm run build` | Production build |
| `npm run start` | Start production server |

## Project Structure

```
pages/
  _app.tsx          # App wrapper with Tailwind CSS
  index.tsx         # Home page rendering the Hero scene
  api/hello.ts      # Sample API route
components/
  Hero.tsx          # Main 3D scene with Canvas and OrbitControls
  Model.tsx         # GLB model loader with rotation animation
  Light.tsx         # Scene lighting setup
  ThreeBasicSvg.tsx # SVG rendered in 3D with basic material
  ThreePhongSvg.tsx # SVG rendered in 3D with phong material
  ThreeInteractiveSvg.tsx # Clickable SVG with hover effects
  ThreePlaneGeo.tsx # Animated plane geometry
  PeteLogo.tsx      # Pete's logo SVG component
  Navbar.tsx        # Navigation component
public/
  objects/          # GLB 3D models (donut, donut box)
  hero.svg          # Pete's Donuts logo
  order.svg         # Order button graphic
  wing.svg          # Wing decoration graphic
styles/
  globals.css       # Tailwind CSS imports
```
