# Modern Car Rental Template — Design & Architecture Specification

This document records the current standalone HTML template and the agreed direction for a future Section Editor and Laravel integration. The latter are architecture requirements only; they are not implemented in this project.

## 1. Product design philosophy

The template is for a **general car rental business**. It should suit different rental companies and everyday trips, rather than presenting the fleet as luxury-only.

The visual direction is modern, clean, and professional. The existing interface uses navy and white as its base, orange for emphasis, clear vehicle photography, readable type, and familiar booking and vehicle browsing patterns. Responsive behavior must preserve the same visual identity across desktop, tablet, and mobile.

## 2. Color palette and typography

The shared stylesheet defines these core CSS variables:

| Variable | Value | Current role |
| --- | --- | --- |
| `--navy` | `#102a43` | Primary headings, navigation and dark CTA |
| `--orange` | `#f47b45` | Accent, buttons, icons and active states |
| `--ink` | `#17324a` | Main body text |
| `--muted` | `#71818d` | Supporting text |
| `--pale` | `#f3f7f9` | Light section backgrounds |

White is used for the page and cards. Additional borders, backgrounds, and supporting colors are currently declared locally in the CSS where needed.

The template loads **DM Sans** for body copy and controls and **Manrope** for display headings and prominent titles. The current shared type scale is approximately 16px body text, 14px navigation and form labels, 15px buttons, 18px vehicle titles, 34px section headings, and 44px main headings. Small labels and metadata use a readable supporting scale, with responsive reductions for smaller screens. Line-height and section spacing support scanning and legibility.

## 3. Bootstrap 5 and Font Awesome

All three pages load Bootstrap 5.3.3 CSS and its bundled JavaScript from the jsDelivr CDN. The pages use Bootstrap containers, rows, columns, responsive navbar collapse, form controls, buttons, and utility classes alongside the project CSS.

Font Awesome 6.5.2 is loaded from cdnjs. Existing pages use its icons for navigation, vehicle specifications, features, contact details, and actions. Google Fonts, Bootstrap, Font Awesome, and the Unsplash vehicle photos are external assets, so the templates need an internet connection to display those assets when opened directly.

Vanilla JavaScript is used for page interactions. No frontend framework or additional JavaScript library is part of the current implementation.

## 4. Header, footer, and navigation conventions

The pages share the Roadly wordmark, a responsive Bootstrap navigation bar, and a contact-oriented footer. The header links to Home, Vehicles, Why Roadly, How it works, and Contact; page-specific links use relative HTML paths, while section links use fragment identifiers.

The footer groups brand copy, Explore links, contact details, and social links. The email, telephone, and social destinations are demo values and must be replaced before publication.

Current navigation details:

- Home navigation and featured vehicle actions primarily use anchors to sections on `index.html`.
- Cars Listing links back to `index.html` and its sections.
- Car Details links to `index.html`, `cars.html`, its booking panel, and footer.
- Similar-vehicle cards on Car Details currently link to the same sample detail page.
- The current Cars Listing “View Details” action points to the Home booking section; it is not connected to a vehicle-specific detail route.

Keep internal links relative so pages work when opened from the template directory. Use section fragments for in-page navigation and explicit page paths for page-to-page navigation.

## 5. Current page structures

### Home — `index.html`

The homepage contains:

1. Shared header and navigation.
2. Hero message with vehicle photography and a link to booking.
3. Booking search form with pickup and drop-off locations plus pickup and return date/time.
4. Featured Vehicles with four sample vehicles.
5. Why Roadly benefits.
6. Three-step “How it works” section.
7. Sample customer testimonials, marked for replacement with verified reviews.
8. Call-to-action section.
9. Shared contact and social footer.

The booking form sets default future dates and validates its location and date range in the browser. It does not query inventory or submit a reservation.

### Cars Listing — `cars.html`

The listing page contains:

1. Shared header.
2. Breadcrumb and “Our Vehicles” page heading.
3. Booking search summary, with optional values read from `location`, `pickup`, and `return` URL query parameters.
4. Filters for vehicle type, transmission, fuel type, seats, and maximum daily price.
5. Available vehicle results built from nine sample vehicle records.
6. Recommended, low-to-high, and high-to-low sorting.
7. Client-side pagination, showing up to six results per page.
8. Shared footer.

Filtering, sorting, and pagination operate on sample data in the browser; they do not represent live inventory.

### Car Details — `car-details.html`

The detail page contains:

1. Shared header and Home / Our Vehicles / vehicle breadcrumb.
2. Main vehicle image with selectable thumbnails.
3. Vehicle name, category, daily rate, and specifications for seats, luggage, transmission, and fuel.
4. Vehicle description.
5. Features and equipment.
6. Sample rental conditions.
7. Booking panel with pickup/drop-off locations and date/time fields.
8. Three similar-vehicle sample cards.
9. Shared footer.

The gallery changes the displayed image in the browser. The booking panel validates the entered location and dates and displays demo feedback; it does not create a reservation.

## 6. Responsive design conventions

Bootstrap’s responsive grid and navbar behavior are combined with CSS media queries around 991px, 767px, and 575px. The interface progressively moves from multi-column layouts to stacked content:

- Header navigation collapses on smaller screens.
- Vehicle and feature grids reduce their column count.
- Cars Listing filters and results adapt to narrow screens.
- Car Details moves the booking panel below the main vehicle information on mobile, and the gallery thumbnails change from a side rail to a row.
- Headings and spacing scale down on mobile while retaining hierarchy and readable content.

Preserve the existing navy/orange identity and content order when adding responsive behavior.

## 7. CSS and JavaScript reuse: Reuse before Create

Reuse the shared stylesheet, CSS variables, Bootstrap components/utilities, and existing page patterns before introducing new rules or scripts. Keep page-specific additions scoped to that page when possible; Car Details currently loads `assets/css/details.css` after the shared `assets/css/style.css`.

Current scripts are page-specific:

- `assets/js/main.js`: Home booking date defaults and validation, current-year text, and featured-card favorite toggles.
- `assets/js/cars.js`: Cars Listing sample data, client-side filtering, sorting, pagination, and booking-summary query values.
- `assets/js/details.js`: Car Details gallery selection, booking date defaults and validation, demo feedback, and current-year text.

Do not load a script on a page unless its expected markup exists there. Keep backend and booking-engine behavior out of these template scripts.

## 8. Future Laravel Blade integration

The future Laravel integration should follow these agreed principles:

- **Presentation is handled by Blade components.** Templates and their reusable visual pieces belong to the presentation layer.
- **Content is stored separately from presentation.** A template should render section data rather than hard-code business content into presentation components.
- **Admin manages section content.** The Section Editor is the content management surface for the supported sections and properties.
- **Booking engine and business logic remain independent of website templates.** A website template can present a booking entry point, but it does not own reservation, inventory, pricing, or other booking business logic.

These are future integration principles. This specification does not define Laravel routes, database tables, APIs, or booking workflows.

## 9. Section Editor architecture

The future editor is a **simple Section Editor, not a full drag-and-drop page builder**.

### A. System Sections

These sections have dedicated functionality and must not be treated as generic content blocks:

- Header
- Hero
- Featured Vehicles
- Why Choose Us
- Testimonials
- Footer

Their role and dedicated behavior should remain distinct from custom content sections.

### B. Custom Sections

Initially support only these custom section types:

- `text`
- `image`
- `text_image` — text on the left, image on the right
- `image_text` — image on the left, text on the right

Each custom section exposes these editable properties:

- Title
- Subtitle
- Description
- Image
- Background color
- Text color
- Button text and URL
- Enable/Disable

Do not expand the initial type or property set without an agreed product decision. System Sections retain their dedicated functionality rather than being represented as these generic types.

## 10. Current scope and sample content

This repository currently contains standalone HTML pages, shared and page-scoped CSS, vanilla JavaScript, and sample vehicle/review/contact content. It does not contain a Section Editor, Laravel Blade components, persistent content storage, admin functionality, or a booking backend.

Before production use, replace demo content, sample vehicle data, external image URLs, contact details, and sample reviews with company-approved values.
