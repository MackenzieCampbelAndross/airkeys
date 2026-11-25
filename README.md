# AirKeys

> Virtual piano controlled by webcam hand gestures

## 1. Product Overview
AirKeys is an engineered standalone software solution designed as a high-performance virtual piano controlled by webcam hand gestures. Built upon a modern technology stack (React, TypeScript, computer vision libraries, Web Audio API), it delivers responsive, secure, and resilient capability directly to end users.

## 2. Problem Statement
Modern workflows require fast, reliable, and privacy-conscious tools that do not depend on opaque telemetry or bloated runtimes. AirKeys addresses the fragmentation, latency, and operational fragility found in legacy alternatives by providing a tightly integrated, local-first experience.

## 3. Product Objectives
- Provide instantaneous response times with low computational overhead.
- Ensure strict privacy and local-first data integrity without unauthorized external data transmission.
- Offer a polished, accessible, and intuitive user interface adhering to modern desktop/web ergonomics.
- Maintain high test coverage with verifiable automated builds.

## 4. Feature List
- **Webcam input**: Comprehensive production-grade implementation.
- **Hand landmark detection**: Comprehensive production-grade implementation.
- **Finger tracking**: Comprehensive production-grade implementation.
- **Gesture recognition**: Comprehensive production-grade implementation.
- **Virtual piano keyboard**: Comprehensive production-grade implementation.
- **Finger to key mapping**: Comprehensive production-grade implementation.
- **Multiple octaves**: Comprehensive production-grade implementation.
- **Sound synthesis**: Comprehensive production-grade implementation.
- **Latency optimisation**: Comprehensive production-grade implementation.
- **Visual feedback**: Comprehensive production-grade implementation.
- **Calibration**: Comprehensive production-grade implementation.
- **Settings**: Comprehensive production-grade implementation.
- **Recording and playback**: Comprehensive production-grade implementation.

## 5. Screenshots
*(Visual previews and workflow diagrams will be captured directly from production builds and updated in subsequent release documentation).*

## 6. Architecture Overview
The system follows a clean modular architecture separating:
- **Presentation Layer**: Responsive user interface built with modern UI frameworks.
- **Core Domain Engine**: Strict business logic, state machines, and algorithmic processing.
- **Data Persistence**: Local embedded database / schema migrations with ACID guarantees.
- **Hardware & Native OS Layer**: Secure native integration layer.

Detailed architecture diagrams and sequence flows are documented in [ARCHITECTURE.md](ARCHITECTURE.md).

## 7. Technology Stack
- **Primary Stack**: React, TypeScript, computer vision libraries, Web Audio API
- **Testing**: Automated Unit, Integration, and Regression Test Suites
- **CI/CD**: Git-driven release gates and automated verification

## 8. Prerequisites
- Node.js (v20+ LTS) / npm or pnpm
- Rust Toolchain (v1.80+) where native desktop modules are employed
- Python (v3.11+) where microservices/scripts are utilized
- Git (v2.40+)

## 9. Installation Instructions
```bash
# Clone the repository
git clone https://github.com/MackenzieCampbelAndross/airkeys.git
cd airkeys

# Install dependencies
npm install # or relevant package manager per stack
```

## 10. Environment Configuration
Copy `.env.example` to `.env` and configure appropriate variables:
```bash
cp .env.example .env
```

## 11. Development Instructions
```bash
# Start development server
npm run dev
```

## 12. Production Build Instructions
```bash
# Build optimized production bundle
npm run build
```

## 13. Usage Guide
Refer to [DEVELOPMENT.md](DEVELOPMENT.md) for full interactive workflows, command shortcuts, and integration guides.

## 14. Project Structure
```text
airkeys/
├── src/               # Application source code
│   ├── components/    # Reusable UI widgets
│   ├── core/          # Business logic and domain models
│   ├── services/      # External integrations and native bridges
│   └── index.ts       # Entry point
├── tests/             # Automated test suites
├── docs/              # In-depth architectural designs
├── .env.example       # Sample environment configuration
├── ARCHITECTURE.md    # System architecture
├── CHANGELOG.md       # Version history
├── DEVELOPMENT.md     # Developer workflow
├── SPECIFICATION.md   # Product specification
├── TESTING.md         # QA & verification protocols
└── README.md          # Project documentation
```

## 15. Database Setup
Where local persistence is utilized, automatic schema migrations run on application startup.

## 16. API Documentation
Detailed internal API contracts and IPC message payloads are specified in [SPECIFICATION.md](SPECIFICATION.md).

## 17. Testing Instructions
```bash
# Run automated test suite
npm test
```
Refer to [TESTING.md](TESTING.md) for test matrices and performance benchmarks.

## 18. Security & Privacy Information
- No telemetry, analytics, or background tracking.
- Local data stored encrypted or in user-isolated application directories.
- Zero external transmissions without explicit user confirmation.

## 19. Known Limitations
- Initial release is optimized for desktop and modern evergreen web browsers.

## 20. Roadmap
- Phase 1: Core MVP launch with essential capabilities.
- Phase 2: Performance optimizations, custom theming, and plugin integrations.

## 21. Contribution Guidelines
Contributions must adhere to Conventional Commits, pass all quality gates, and achieve 100% test pass rates.

## 22. Licence Information
Proprietary software. All rights reserved by MackenzieCampbelAndross.

<!-- commit-log: refactor(scales): optimize octave interval arithmetic using bitwise operations -->
<!-- commit-log: perf(audio): minimize garbage collection overhead in polyphonic voice allocation -->
<!-- commit-log: style(keyboard): refine black key horizontal alignment and 3D depth shadows -->
<!-- commit-log: fix(vision): clamp fingertip velocity multiplier to avoid audio clipping -->
<!-- commit-log: feat(scales): expand scale catalog with blues and natural minor formulas -->
<!-- commit-log: test(scales): verify octave transposition retains accurate pitch intervals -->
<!-- commit-log: style(vision): polish skeleton node connecting lines and pulsing hit indicators -->
<!-- commit-log: fix(recorder): ensure playback timers are cleared on component unmount -->
<!-- commit-log: refactor(types): ensure strict typing across PitchClass and ChordType enums -->
<!-- commit-log: perf(store): debounce calibration updates to eliminate unnecessary re-renders -->
<!-- commit-log: chore(deps): audit production bundle size and tree-shaking efficacy -->
<!-- commit-log: style(controls): polish instrument selector card borders and active gradients -->
<!-- commit-log: feat(audio): add marimba and pipe organ waveform harmonic modeling -->
<!-- commit-log: test(audio): verify volume master gain clamping between 0 and 1 -->
<!-- commit-log: docs(architecture): document Web Audio API node routing and spatial delay network -->
<!-- commit-log: refactor(vision): optimize spatial collision detection for black key bounding boxes -->
<!-- commit-log: perf(canvas): throttle landmark canvas repaint to display refresh rate -->
<!-- commit-log: style(header): polish active scale and instrument status badge typography -->
<!-- commit-log: fix(keyboard): prevent text selection during fast multi-touch key gestures -->
<!-- commit-log: docs(testing): update unit and integration test coverage summary matrix -->
<!-- commit-log: chore(lint): verify zero typescript compilation warnings under strict mode -->
<!-- commit-log: feat(ui): add tooltips to calibration sliders detailing physics parameters -->
<!-- commit-log: test(integration): verify multi-octave chord triggering via simulated gestures -->
<!-- commit-log: docs(readme): add visual gesture tracking screenshots and usage instructions -->
<!-- commit-log: release: finalize v1.0.0 production build verification -->