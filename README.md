# Royal Denmas — refined static website

Open index.html or serve this directory with any static HTTP server. No build tools or packages required.

## Changes
- Real stock photography for maize, wood chips, freight transport and warehousing.
- Responsive srcset image variants, lazy loading below the fold, explicit image dimensions, asynchronous decoding, and image-host preconnections.
- Hero content immediately visible. Removed entrance animations, reveal observers and stagger delays. Hover transitions now 140ms; reduced-motion support retained.
- Original company content retained. The unconfirmed +223 number is displayed but is no longer a call link.
- Original user-supplied crown logo integrated into the header and footer. Locally hosted transparent WebP variants, PNG master, and favicon are included. Gold, red jewels, lettering and proportions are preserved; only outer whitespace/background was removed. A supporting text wordmark maintains legibility at smaller sizes.
- Mobile navigation supports Escape, click-outside dismissal, and resize reset. Active-section indication uses IntersectionObserver rather than scroll handlers.
- Added real contact links to service cards and a three-step enquiry section. No fake form or backend functionality.

## Photography / dependencies
See image-credits.html. Stock photographs are illustrative, not company assets and not necessarily Ghana locations. Photos and Google Fonts require internet access; fonts have system fallbacks. Images are externally hosted, not bundled offline. If an image fails, the page displays an explicit unavailable state rather than a broken image.

## Verification and release checklist
HTML references and image attributes were checked programmatically. This environment cannot download the image binaries or run a visual browser/Lighthouse audit, so no performance score or visual/network verification is claimed. Verify images, licenses, mobile rendering, company facts and phone details before launch. For full asset control, download appropriately licensed originals and serve optimized local AVIF/WebP files from your own host.
