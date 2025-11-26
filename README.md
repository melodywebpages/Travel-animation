# Travel Map Animation Website

A web application for creating animated travel videos with 3D globe visualization.

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 📁 Project Structure

```
travel-map-animation/
├── app/
│   ├── layout.tsx              # Root layout
│   ├── page.tsx                # Landing page
│   ├── studio/
│   │   └── page.tsx           # Main editor
│   └── api/
│       └── geocode/
│           └── route.ts       # City geocoding endpoint
├── components/
│   ├── ui/                    # Shadcn components
│   └── Globe.tsx              # 3D globe component
├── lib/
│   ├── store.ts               # Zustand store
│   ├── animations.ts          # Animation utilities
│   ├── geocoding.ts           # Geocoding helpers
│   └── utils.ts               # General utilities
├── types/
│   └── index.ts               # TypeScript types
└── public/
    ├── textures/              # Earth textures
    └── assets/                # Icons, images
```

## ✅ Completed Phases

### Phase 1: Project Setup ✅
- ✅ Next.js 14 with TypeScript and Tailwind CSS
- ✅ All dependencies installed
- ✅ Folder structure created
- ✅ Tailwind configured with custom theme

### Phase 2: Basic 3D Globe Component ✅
- ✅ 3D sphere with Earth texture
- ✅ Orbit controls for rotation and zoom
- ✅ Atmosphere glow effect
- ✅ Slow auto-rotation
- ✅ Stars background

## 🛠️ Technology Stack

- **Next.js 14+** (App Router)
- **TypeScript**
- **React 18+**
- **Three.js** & **React Three Fiber**
- **Tailwind CSS**
- **Zustand** (State Management)

## 📝 Next Steps

- Phase 3: City Search & Selection
- Phase 4: Flight Path Animation
- Phase 5: Video Export
- Phase 6: Customization Panel

## 📄 License

MIT

