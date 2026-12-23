# ABC Public School — Single-page website

A responsive, single-page school website built with HTML5, CSS3 and vanilla JavaScript.

## Run locally

1. Extract the project folder.
2. Open `abc-public-school` in Visual Studio Code.
3. Install the **Live Server** extension if it is not already installed.
4. Right-click `index.html` and choose **Open with Live Server**.

You can also open `index.html` directly in a modern browser. A local server is recommended for a more reliable development workflow.

## Before publishing — required customization

Search the project for bracketed placeholders and update them using school-approved information.

### 1. WhatsApp number

Open `js/script.js` and set:

```js
const SCHOOL_WHATSAPP_NUMBER = "91XXXXXXXXXX";
```

Use digits only, including the country code. Do not include `+`, spaces or hyphens.

### 2. School contact details

Update the phone number, email address, school hours and social media links in `index.html`. Do not publish placeholder contact information.

### 3. Images

The current remote images are illustrative stock-photo placeholders, not actual ABC Public School photographs. Replace them with school-approved images. Recommended local paths:

- `assets/images/logo.png`
- `assets/images/hero-school.jpg`
- `assets/images/about-school.jpg`
- `assets/images/principal.jpg`
- `assets/images/facilities/`
- `assets/images/gallery/`

When replacing images, update the relevant `src`, CSS background image and gallery `data-full` paths in `index.html` and `css/style.css`.

### 4. Google Maps

The map currently searches for the supplied locality, not a verified school entrance pin. Confirm the exact location and replace the iframe `src` with the school's correct Google Maps embed URL. The Get Directions link uses the locality as a search query.

### 5. Verify school claims

Before going live, confirm current CBSE affiliation, actual facilities, academic session, admission criteria, results, achievements, principal's message and testimonials. Remove any sections or claims that cannot be verified.

## Admission enquiry behavior

The form validates the entered details and opens WhatsApp with a pre-filled enquiry message. It does **not** save submissions to a database or send email. Configure the school's WhatsApp number before testing. For database/email submissions, connect a secure backend or a trusted form service and add server-side validation and privacy protections.

## Deployment

This is a static website and can be deployed to GitHub Pages, Netlify, or standard web hosting:

- **Netlify:** Drag the project folder into Netlify's manual deploy area, or connect a Git repository.
- **GitHub Pages:** Push the project to a repository and enable Pages for the deployment branch.
- **Traditional hosting:** Upload the contents of this folder to the domain's public web directory.

Use HTTPS on the live domain. Add a privacy policy and consent wording appropriate to the school's actual data collection practices.
