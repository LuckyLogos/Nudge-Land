# Nudge landing page

A responsive, editorial landing page for the Nudge Android app. The feature showcase is organised by themes rather than a numbered, chronological walkthrough. The Plans & Dates and Notes & Focus sections use three-phone compositions made from the original supplied app screenshots; Hours uses its own three-phone composition, and PDF Reports and Settings remain compact supporting sections.
## Stack

- Semantic HTML5
- CSS3 (responsive layouts, yellow canvas animations, scroll reveals, reduced-motion support)
- Vanilla JavaScript (mobile navigation, reveal-on-scroll, reading progress, subtle parallax)
- Owner-supplied Nudge interface screenshots, the approved combined Settings visual, the Time Investment Report preview, and the hourglass mark (high-quality WebP for in-page use; original PNG retained for favicon/source fallback)

No build step or package manager is required.

## Run locally

Open `index.html` in a browser, or start a simple local server from this folder:

```bash
python -m http.server 8080
```

Then visit `http://localhost:8080`.

## Deploy with GitHub Pages

1. Create a repository for the website (or add these files to a dedicated `docs/` folder in the Nudge repository).
2. Keep `index.html`, `styles.css`, `script.js`, and the `assets/` folder together.
3. In GitHub, open **Settings → Pages**.
4. Choose **Deploy from a branch**, select `main`, and choose the repository root (or `/docs` if using that folder).
5. Save and wait for GitHub Pages to publish the site.

## Automatic GitHub Releases integration

The website follows the latest published stable release in `LuckyLogos/Nudge`:

- APK download controls use GitHub's `/releases/latest/download/Nudge.apk` redirect as an immediate fallback.
- `script.js` reads `https://api.github.com/repos/LuckyLogos/Nudge/releases/latest` to update the displayed version, APK asset URL, and release-notes links.
- Publish a new non-prerelease GitHub Release with an APK asset named exactly `Nudge.apk`. The website then picks up the new version and download automatically; no website version or APK URL edit is needed.
- If the API is unavailable or rate-limited, the download buttons still lead to GitHub's latest-release APK redirect, and the version labels show “Latest” rather than a stale version.

GitHub's `latest` release endpoint excludes drafts and prereleases, so publish the release as a normal stable release for the website to display it.

## Notes

- The feature gallery uses the owner-supplied app screenshots. The Settings showcase uses the approved single-image composition of the collapsed and expanded Manage states.
- App features are described in everyday language and grouped by theme, with the screens shown together where they tell a clearer story.
- The focus duration is described through the real app screenshot; there is no pretend timer on the website.
- Google Fonts loads Inter online. System fallbacks remain available if the font service is unavailable.
- Animations respect the visitor's `prefers-reduced-motion` setting.
- Page content and mobile navigation remain available without JavaScript; JavaScript only adds optional reveal and mobile-menu enhancements. The extra mobile download action stays in normal page flow so it never overlays content.
- Intrinsic width and height are declared for local images to help the browser reserve layout space.
- Replacement interface screenshots retain their supplied pixel dimensions and are encoded as high-quality WebP (quality 98) to reduce transfer size while keeping small interface text clear. The combined Time Investment Report preview is also supplied as lossless WebP.



## Feature showcase layout

- Plans & Dates: Notification Permission, Calendar and Event Alerts are shown together in a three-phone composition. The Today screen remains in the hero and is not repeated in the feature card.
- Notes & Focus: Time Entry, Your Notes and Deep Dive are shown together in a three-phone composition.
- Hours & Perspective: Past Months, Life in Numbers and Hours Dashboard remain in their existing three-phone composition.
- PDF Reports: PDF export options sit beside the combined Time Investment Report preview. Version 1.2.2 also adds Deep Dive History and Weekly Productivity PDF reports.
- Settings: one unified Settings composition shows the Manage section collapsed and expanded, including Alerts, Backup, History and Feedback.

The Plans & Dates, Notes & Focus, and Hours compositions use the owner-supplied app screenshots. The Settings card uses the approved combined visual to show both Manage states in one image. The phone compositions have responsive sizes and staggered reveal motion, and all animations respect `prefers-reduced-motion`. Update the page copy and feature descriptions when app functionality changes. Version labels, APK download links, and release-notes links follow GitHub Releases automatically.
