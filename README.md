<div align="center">

# ANANT SHARMA

### *Built in shadow. Shipped with AI.*

**Godfather-inspired editorial developer portfolio featuring dual-layer X-ray typography, real studio chiaroscuro photography, scroll-driven storytelling, and an engraved Godfather 1911 finale.**

[![Live Portfolio](https://img.shields.io/badge/Live%20Portfolio-Visit%20Site-c9a25e?style=for-the-badge&logo=googlechrome&logoColor=050506)](https://anantsxrma01.github.io/anant-portfolio/)
[![GitHub Profile](https://img.shields.io/badge/GitHub-anantsxrma01-0a090c?style=for-the-badge&logo=github&logoColor=c9a25e)](https://github.com/anantsxrma01)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Anant%20Sharma-0a090c?style=for-the-badge&logo=linkedin&logoColor=c9a25e)](https://www.linkedin.com/in/anant-sharma-9363932b4)
[![Email](https://img.shields.io/badge/Email-annu82166%40gmail.com-0a090c?style=for-the-badge&logo=gmail&logoColor=c9a25e)](mailto:annu82166@gmail.com)

[![React](https://img.shields.io/badge/React-19-141417?style=flat-square&logo=react&logoColor=e5c98f)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-141417?style=flat-square&logo=typescript&logoColor=e5c98f)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-141417?style=flat-square&logo=vite&logoColor=e5c98f)](https://vite.dev)
[![Framer Motion](https://img.shields.io/badge/Framer%20Motion-12-141417?style=flat-square&logo=framer&logoColor=e5c98f)](https://www.framer.com/motion)

[**Live Portfolio**](https://anantsxrma01.github.io/anant-portfolio/) · [**Repository**](https://github.com/anantsxrma01/anant-portfolio) · [**Deploy on Vercel**](https://vercel.com/new/clone?repository-url=https://github.com/anantsxrma01/anant-portfolio) · [**Report an Issue**](https://github.com/anantsxrma01/anant-portfolio/issues)

</div>

---

## Overview

> *"Kuch bhi bana sakta hoon — by using AI."*

This portfolio blends **classic film-noir / *The Godfather* art direction** (obsidian velvet `#050506`, antique champagne gold `#c9a25e`, subtle 35mm film grain, and editorial serif display type) with modern **scroll-linked React + Framer Motion choreography**.

### Key Highlights

| Section | Experience |
| :--- | :--- |
| **Opening Curtain** | Velvet-split title sequence (`ANANT SHARMA`) with an expanding brass hairline divider |
| **Hero** | Real studio back-side black-suit portrait behind dual-layer **`ANANT`** X-ray typography (hollow wireframe over the silhouette, solid ivory outside) with floating golden embers |
| **About** | Masked baseline line reveals paired with a **looking-left** 3/4 portrait sliding from the right edge |
| **Selected Work** | Interactive 3D perspective `TiltCard` showcase with cursor-reactive gold specular sheen, dark case-study modal, and a **looking-right** portrait from the left edge |
| **The Record** | Spaced milestone timeline alongside a masked antique-gold **dashed scroll thread**, rotating brass crosshair, and **looking-down** portrait peek |
| **Pre-End Reveal** | Scroll-scrubbed circular spotlight crossfading seamlessly from **looking down → direct eye contact** |
| **Finale / Contact** | Engraved silver-and-gold Godfather 1911 cutout with masked metallic sheen, cursor parallax, ambient smoke haze, and dual-layer X-ray **`LET'S BUILD SOMETHING.`** typography |

Plus a fixed **brass scroll-progress bar**, **ambient mouse-tracking chiaroscuro spotlight**, **responsive floating pill navbar**, and **click-to-copy email** confirmation.

---

## Tech Stack

- **Framework**: [React 19](https://react.dev) + [TypeScript](https://www.typescriptlang.org)
- **Bundler**: [Vite 6](https://vite.dev)
- **Motion & Choreography**: [Framer Motion 12](https://www.framer.com/motion)
- **Icons**: [Lucide React](https://lucide.dev)
- **Typography**: [Cinzel](https://fonts.google.com/specimen/Cinzel), [Playfair Display](https://fonts.google.com/specimen/Playfair+Display), [Inter](https://fonts.google.com/specimen/Inter), and [JetBrains Mono](https://fonts.google.com/specimen/JetBrains+Mono)
- **Asset Processing**: Python (`Pillow`) flood-fill & alpha-mask cutout scripts in [`scripts/remove_bg.py`](scripts/remove_bg.py)

---

## Project Structure

```text
anant-portfolio/
├── public/assets/           # Studio cutouts, engraved 1911 PNG, and graded portraits
├── scripts/
│   └── remove_bg.py         # Flood-fill white-background removal helper
├── src/
│   ├── components/
│   │   ├── AvatarSidePeeks.tsx  # Scroll-linked directional 3/4 portrait peeks
│   │   ├── CinemaFX.tsx         # IntroCurtain, ScrollProgressBar, CursorSpotlight, RevealLine, GoldRule
│   │   ├── FlightPath.tsx       # Masked dashed gold thread + rotating brass crosshair
│   │   ├── Navbar.tsx           # Obsidian & brass floating pill navigation
│   │   ├── ProjectArtwork.tsx   # Vector/UI project card previews
│   │   ├── ProjectModal.tsx     # Dark Godfather case-study modal
│   │   └── TiltCard.tsx         # 3D magnetic tilt card with specular sheen
│   ├── data/
│   │   └── portfolio.ts         # Single source of truth for bio, projects, links, & experience
│   ├── App.tsx                  # Main scroll-journey layout & X-ray layers
│   ├── index.css                # Theme tokens, film grain, X-ray & sheen styles
│   └── main.tsx                 # React entry point
├── index.html
├── package.json
└── vite.config.ts
```

---

## Getting Started

```bash
# 1. Clone the repository
git clone https://github.com/anantsxrma01/anant-portfolio.git
cd anant-portfolio

# 2. Install dependencies
npm install

# 3. Start the local dev server
npm run dev
```

### Production Build

```bash
npm run build
npm run preview
```

---

## Customization

All personal content — name, tagline, role badge, projects, experience milestones, email, and social links — is centralized in [`src/data/portfolio.ts`](src/data/portfolio.ts).

---

## Connect

- **Live Portfolio**: [anantsxrma01.github.io/anant-portfolio](https://anantsxrma01.github.io/anant-portfolio/)
- **GitHub**: [github.com/anantsxrma01](https://github.com/anantsxrma01)
- **LinkedIn**: [linkedin.com/in/anant-sharma-9363932b4](https://www.linkedin.com/in/anant-sharma-9363932b4)
- **Email**: [annu82166@gmail.com](mailto:annu82166@gmail.com)

---

<div align="center">

[**Visit Live Portfolio →**](https://anantsxrma01.github.io/anant-portfolio/)

<sub>© 2026 <strong>Anant Sharma</strong> · Make an idea they can’t refuse.</sub>

</div>
