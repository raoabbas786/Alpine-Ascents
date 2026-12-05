# Alpine Ascents – Mountaineering Information Website

Aptech eProject: a responsive Single-Page Application (SPA) giving detailed information about mountaineering.

**Live website:** https://scintillating-queijadas-b7abcb.netlify.app/

## Team

| Name | Student ID |
|---|---|
| Muhammad Muneeb | Student1730976 |
| Aman Hassan | Student1730979 |
| Muhammad Iqbal | Student1730978 |
| Jawad Ahmed Bhatti | Student1730652 |

## Pages (top navigation)

Home · About · History · Records · Techniques · Organizations · Gallery · Latest Developments · General Guidelines

## Features

- Single-Page Application: pages switch using URL hashes (`#home`, `#about`, ...), no full reload
- Responsive layout; hamburger menu on screens under 900 px
- Menu items change colour on hover and when active
- Visitor counter beside the logo (stored in the browser's localStorage)
- Current date and time shown in the header
- Scrolling ticker at the bottom with date, time and location (HTML5 Geolocation + OpenStreetMap reverse geocoding)
- History timeline and mountain stories
- Techniques page: styles, shelter and hazards
- Records page loaded from JSON (10 highest mountains and milestones)
- Organizations with Google Maps location links and expedition success stories
- Gallery with range filters; each photo links to its mountain story
- Latest Developments loaded from JSON
- General Guidelines for safe, responsible climbing

## Technologies

HTML5, CSS3, JavaScript, JSON data files, Lucide icons, Google Fonts (DM Sans, Manrope)

## Project Structure

```
Alpine-Ascents-main/
├── index.html
└── assets/
    ├── css/style.css
    ├── js/script.js
    ├── images/logo.png
    ├── pages/   (about, history, records, techniques, organizations, gallery, latest, guidelines)
    └── data/    (records, history, organizations, news, climbing-types .json)
```

## How to Run

1. Extract `Alpine-Ascents-main.zip`.
2. Open the folder in Visual Studio Code and install the **Live Server** extension.
3. Right-click `index.html` and choose **Open with Live Server** (JSON files need a local server; opening the file directly will block `fetch()`).
4. Allow location access in the browser for the ticker.
5. Or simply open the live link above.

An internet connection is required for Google Fonts, Lucide icons, Unsplash images and the embedded YouTube video.

## Browsers

Chrome, Edge, Firefox, Safari. Platform: Windows.

## Assumptions

- The visitor count is per browser (localStorage), not a global server count.
- Ticker location depends on user permission and the free OpenStreetMap service.
- Gallery images load from the Unsplash CDN and are credited on each card.
- Organization locations are Google Maps links; no map API key was used.
- Records and news are a curated, source-linked selection, not an exhaustive list.
