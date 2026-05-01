# 🏥 CareBridge AI

> **Bridging the global health gap through AI-powered triage and multilingual guidance for underserved communities.**

**CareBridge AI** is a comprehensive healthcare accessibility platform that leverages cutting-edge AI technology to democratize medical guidance. Our mission is to empower underserved communities worldwide with intelligent symptom assessment, clinic discovery, medication management, and professional emergency support.

---

## 📋 Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Technology Stack](#technology-stack)
- [Installation](#installation)
- [Project Structure](#project-structure)
- [Future Roadmap](#future-roadmap)
- [Contributing](#contributing)

---

## 🎯 Overview

CareBridge AI addresses critical gaps in healthcare accessibility, particularly in underserved and low-resource communities. Our platform combines:

- **AI-Powered Triage**: Real-time symptom analysis using Google Gemini 2.0 AI
- **Multilingual Support**: RTL-compatible translations for global reach
- **Image Analysis**: Visual symptom and medication analysis
- **Offline Capabilities**: Full functionality without internet connection
- **Mobile-First Design**: Progressive Web App (PWA) for seamless mobile experience
- **Accessibility First**: Built with WCAG compliance and inclusive design
- **Voice Integration**: Voice input and playback for low-literacy users
- **Data Privacy**: End-to-end encrypted sync with local-first architecture

### Use Cases

- **Individual Patients**: Quick symptom assessment and clinic finding
- **Healthcare Workers**: Real-time triage support in resource-limited settings
- **NGOs & Public Health**: Data-driven insights and emergency analytics
- **Clinics**: Patient analytics and health trend monitoring
- **Communities**: Emergency response coordination and health education

---

## ✨ Key Features

### 🏥 Symptom Checker
- AI-powered triage with urgency assessment
- Follow-up questionnaire for accurate diagnosis support
- Image-based analysis (medication bottles, symptoms, prescriptions)
- Multi-language support with safety disclaimers

### 🗺️ Clinic Finder
- Real-time clinic locator with Google Maps integration
- Clinic metrics and availability
- Emergency contact information
- Distance-based filtering

### 💊 Medication Management
- Add and track medications
- Adherence analytics
- Medication timeline tracking
- Insights and recommendations

### 📚 Health Education
- Curated health content
- First aid guides
- Emergency procedures
- SDG-aligned impact tracking

### 🚨 Emergency Features
- One-tap emergency contact
- Emergency analytics dashboard
- Critical sign detection
- Integration with emergency services

### 👥 Admin Dashboard
- Clinic analytics and metrics
- Emergency analytics
- Health trend visualization
- Public health insights
- NGO reporting and insights
- Regional analytics

### 📱 Mobile Features
- PWA with offline support
- Camera upload for image analysis
- Voice input/output
- Mobile-optimized UI
- Push notifications
- Sync status indicators

### 🌐 Accessibility & Internationalization
- Dark/Light mode support
- WCAG compliance
- Multi-language support (RTL + LTR)
- Simplified terminology
- High-contrast mode
- Voice accessibility

---

## 🏗️ Architecture

### System Design

```
┌─────────────────────────────────────────────────────┐
│           User Interface Layer (React)              │
│  Dashboard | Symptom Checker | Clinics | Education │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│       Component Layer & State Management             │
│  UI Components | Hooks | i18n | Theme Management   │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│          Service & API Integration Layer            │
│  Gemini AI | Google Maps | Analytics Service       │
└─────────────────────────────────────────────────────┘
                        ↓
┌─────────────────────────────────────────────────────┐
│       Local & Sync Layer (IndexedDB via Dexie)     │
│  Offline Data | Sync Engine | Cache Management     │
└─────────────────────────────────────────────────────┘
```

### Data Flow

1. **User Input** → UI Components capture data (text, voice, image)
2. **Processing** → Hooks and services process and validate data
3. **AI Analysis** → Gemini API for symptom triage and image analysis
4. **Local Storage** → Dexie IndexedDB for offline capabilities
5. **Sync** → Automatic sync when connectivity restored
6. **Display** → Real-time UI updates with animations

### Offline-First Architecture

- All data synced to local IndexedDB
- Full functionality in offline mode
- Automatic conflict resolution
- Queue-based sync when online
- Push-to-sync when connectivity restored

---

## 🛠️ Technology Stack

### Frontend Framework
- **React 19**: Modern UI with latest hooks
- **TypeScript**: Type-safe development
- **React Router v7**: Client-side navigation
- **Vite**: Lightning-fast build tooling

### UI & Styling
- **Tailwind CSS v4**: Utility-first styling
- **Radix UI**: Accessible component primitives
- **Shadcn/ui**: Pre-built accessible components
- **Lucide React**: Icon library
- **Motion**: Smooth animations

### AI & APIs
- **Google Gemini 2.0**: Advanced AI triage and analysis
- **Google Maps API**: Clinic location services
- **Workbox**: PWA caching strategies

### Data & Storage
- **Dexie**: IndexedDB wrapper for local data
- **Recharts**: Data visualization

### Internationalization
- **i18next**: Multi-language support
- **i18next-browser-languagedetector**: Auto language detection
- **React-i18next**: React integration

### Utilities
- **Express.js**: Backend server
- **PWA Plugin**: Progressive Web App support
- **Sonner**: Toast notifications
- **date-fns**: Date utilities
- **class-variance-authority**: Component variants

---

## 📦 Installation

### Prerequisites

- **Node.js** 18+ (includes npm)
- **Git**
- **Google Gemini API Key** (free tier available)

### Setup Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourorg/carebridge-ai.git
   cd carebridge-ai
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   ```
   
   Get your free API key at: https://ai.google.dev

4. **Run development server**
   ```bash
   npm run dev
   ```
   
   The app will be available at `http://localhost:5173`

5. **Build for production**
   ```bash
   npm run build
   ```

6. **Start production server**
   ```bash
   npm start
   ```

### Verification

- ✅ Development server runs without errors
- ✅ AI features respond to symptom input
- ✅ Clinic finder shows results with map
- ✅ Offline mode works (DevTools → Network → Offline)
- ✅ Multiple languages load correctly

---

## 📁 Project Structure

```
carebridge-ai/
├── src/
│   ├── components/
│   │   ├── admin/               # Admin dashboard & analytics
│   │   ├── ai/                  # AI triage & chat components
│   │   ├── clinic/              # Clinic finder features
│   │   ├── emergency/           # Emergency response features
│   │   ├── marketing/           # Landing page & promotion
│   │   ├── medication/          # Medication management
│   │   ├── mobile/              # Mobile-specific features
│   │   ├── offline/             # Offline indicators & sync
│   │   └── pages/               # Page components
│   ├── hooks/
│   │   ├── use-accessibility.tsx  # A11y features
│   │   ├── use-connectivity.ts    # Network status
│   │   ├── use-media-query.ts     # Responsive design
│   │   ├── use-medication.ts      # Medication logic
│   │   └── use-mobile-native.ts   # Mobile API integration
│   ├── lib/
│   │   ├── db.ts                # Dexie database setup
│   │   ├── gemini.ts            # AI triage logic
│   │   ├── haptics.ts           # Haptic feedback
│   │   └── sync-engine.ts       # Offline sync
│   ├── services/
│   │   └── analyticsService.ts  # Analytics tracking
│   ├── i18n/                    # Internationalization config
│   ├── App.tsx                  # Main app component
│   ├── main.tsx                 # React entry point
│   ├── index.css                # Global styles
│   └── constants.ts             # App constants & navigation
├── components/ui/               # Shadcn UI components
├── lib/
│   └── utils.ts                 # Utility functions
├── server.ts                    # Express backend
├── vite.config.ts               # Vite configuration
├── tsconfig.json                # TypeScript config
├── tailwind.config.ts           # Tailwind CSS config
├── package.json                 # Dependencies & scripts
├── metadata.json                # App metadata
└── index.html                   # HTML entry point
```

### Key Modules

| Module | Purpose |
|--------|---------|
| `components/ai/` | Symptom checker, chat interface, voice input |
| `components/admin/` | Dashboard, analytics, NGO reports |
| `lib/gemini.ts` | AI triage prompts and logic |
| `lib/sync-engine.ts` | Offline data sync |
| `lib/db.ts` | Local database schema |
| `hooks/use-connectivity.ts` | Network status management |

---

## 🚀 Future Roadmap

### Phase 1: Q2 2026
- [ ] **Enhanced AI Models**: Integration with multimodal AI for better diagnostics
- [ ] **Real-Time Collaboration**: Telemedicine features for remote consultations
- [ ] **Advanced Analytics**: Predictive health trends and outbreak detection
- [ ] **Blockchain Integration**: Decentralized health records

### Phase 2: Q3 2026
- [ ] **Mobile Apps**: Native iOS and Android applications
- [ ] **Wearable Integration**: Smart device data integration (heart rate, oxygen)
- [ ] **Community Networks**: Local health worker networks and communication
- [ ] **API Marketplace**: Third-party integration capabilities

### Phase 3: Q4 2026
- [ ] **Hospital Integration**: EMR/EHR system connectivity
- [ ] **IoT Device Support**: Remote patient monitoring
- [ ] **Machine Learning**: Custom models for regional health patterns
- [ ] **Blockchain Health Records**: Patient-owned health credentials

### Long-term Vision
- Global healthcare equity platform
- AI-assisted diagnosis in resource-limited settings
- Integration with major health systems and NGOs
- Support for 50+ languages
- Serving 100M+ users in underserved communities

### Contributing Features
- Accessibility improvements (blind/deaf accessibility)
- Additional language support
- Performance optimizations
- UI/UX enhancements
- Data visualizations

---

## 🤝 Contributing

We welcome contributions from developers, designers, and healthcare professionals!

### How to Contribute

1. **Fork the repository**
2. **Create a feature branch**: `git checkout -b feature/amazing-feature`
3. **Commit changes**: `git commit -m 'Add amazing feature'`
4. **Push to branch**: `git push origin feature/amazing-feature`
5. **Open a Pull Request**

### Development Commands

```bash
# Development
npm run dev          # Start dev server

# Building
npm run build        # Production build
npm run clean        # Remove build artifacts

# Code Quality
npm run lint         # TypeScript type checking
```

---

## 📄 License

This project is licensed under the Apache License 2.0 - see LICENSE file for details.

---

## 🌍 Global Impact

CareBridge AI is aligned with UN Sustainable Development Goals:

- **SDG 3**: Good Health and Well-being
- **SDG 10**: Reduced Inequalities
- **SDG 17**: Partnerships for the Goals

**Built with ❤️ for global healthcare equity**
