## Automatic latest-release downloads
- Connected all APK download actions to the latest published stable GitHub Release, with the exact version and release-notes URL loaded from the GitHub Releases API.
- Added a direct `/releases/latest/download/Nudge.apk` fallback so downloads still follow the newest stable release if the API is unavailable.
- Documented the release requirement: publish a stable release with an APK asset named exactly `Nudge.apk`.

## November 2026 PDF report preview polish
- Removed the PDF viewer's lavender surround and centred both report pages within the preview.
- Added restrained rounded paper corners and soft page shadows, with a warm neutral preview surface.
- Preserved the report content, phone export-options screenshot, captions, layout, and responsive sizing.

## November 2026 PDF report preview refresh
- Replaced the December report preview with the supplied November 2026 Time Investment Report screenshot.
- Removed the floating PDF viewer page counter and up/down navigation control from the preview image.
- Kept the existing PDF Reports layout, export-options phone screenshot, captions, and responsive behaviour unchanged.

# Changelog

## Three-phone editorial feature compositions
- Reworked Plans & Dates as a three-phone composition using Notification Permission, Calendar and Event Alerts screenshots.
- Reworked Notes & Focus as a three-phone composition using Time Entry, Your Notes and Deep Dive screenshots.
- Kept the owner-supplied app screenshots for the feature gallery; the Settings card uses the approved combined visual to show both Manage states.
- Preserved the existing Hours triptych, PDF report preview, Settings overview, hero, navigation, download links and other page sections.
- Added responsive overlapping phone positioning, subtle entrance motion and supporting warm/yellow and soft-green ambient shapes.
- Kept reduced-motion behaviour for visitors who request less animation.

## Landing page copy and Settings showcase polish
- Removed the overlapping “NUDGE / A little more room for the day” caption from the bottom of the hero phone; the site branding remains in the header and footer.
- Reviewed and refined the landing-page copy from the hero through the FAQ for clearer, more natural wording and consistent terminology.
- Updated the PDF Reports description to include Deep Dive History PDF exports and Weekly Productivity Reports introduced in Nudge v1.2.2.
- Updated the installation guidance and release-notes link to v1.2.2.
- Clarified the Settings description to include Feedback and documented the combined Manage-state image.
