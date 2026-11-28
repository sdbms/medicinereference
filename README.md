# Shoubra Clinics — Medical Reference (Cairo, Egypt)

A clean, distraction-free, offline-first medical reference web and mobile app (PWA) designed specifically for senior physicians (ages 60+) working in **General Surgery** and **Dermatology** at **Shoubra Clinics** in Cairo, Egypt.

## Key Features
- **Senior-Accessible UI (60+):** `Calibri` primary typography, 19px+ base body text, 24px–28px bold headings/drug names, glare-free clinical palette (`#F8FAFC`, `#FFFFFF`, `#CBD5E1`, `#0F172A`, `#0F766E`), 52px+ minimum button height, zero hamburger menus or swipe gestures, and an instant **`A-` / `A+` Text Size Adjuster**.
- **2-Tap Browse-First Workflow:**
  - Specialty priority filters (**All Medicines**, **General Surgery**, **Dermatology**)
  - **★ My Favorites** list, **Last 5 Recently Viewed** quick-tap strip, and **Forgiving Instant Search** (handles partial names, active ingredients, local substitutes, and Egyptian spelling variations/typos).
- **Smart "+ Add New Category" (3-Step Assisted Flow):**
  - Accepts quick clinical chips, symptoms, informal terms, or partial/misspelled queries, offers gentle **"Did you mean...?"** confirmation cards, and auto-populates **6–7 authentic Egyptian market medicines** from a built-in offline library of 12 additional clinical classes.
- **Egyptian Commercial Seed Data:**
  - Pre-loaded across 10 core categories with Egyptian commercial brand names, active ingredients, dosage form badges, expandable **Same-Ingredient Local Substitutes**, optional **Safety / Contraindications** toggle (hidden by default), adult dosing, **Doctor's Personal Notes**, **+ Add Medicine**, and **JSON / TXT Backup & Restore**.

## Running the App

### Option 1: Instant Offline File Launch
Simply open `index.html` directly in any desktop or mobile web browser. Zero build step or internet connection required.

### Option 2: Local Clinic Server / PWA Mode (Enables Service Worker Offline Caching)
```powershell
cd C:\Users\sarah\.gemini\antigravity\scratch\shoubra-clinics
python -m http.server 8080
```
Then visit `http://localhost:8080` in Chrome, Edge, or Safari (and tap **Install App / Add to Home Screen** on tablets or smartphones).
