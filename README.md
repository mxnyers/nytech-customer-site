# Nytech Customer-Facing Website

A responsive static website based on the Nytech LLC slide-deck visual direction.

## Included
- Home landing experience
- Services tabs and pricing ranges
- Process, local partnership, FAQ, and contact sections
- Responsive navigation
- Accessible tab controls, form labels, skip link, and reduced-motion support
- SEO and social metadata
- Contact form that opens the visitor's email client

## Run locally
Open `index.html` directly, or serve the folder with:

```bash
python3 -m http.server 8080
```

Then visit `http://localhost:8080`.

## Before production launch
1. Replace `hello@nytechllc.com` if needed.
2. Connect the contact form to Formspree, HubSpot, Azure Functions, or a custom API.
3. Add your real domain, privacy policy, terms, analytics, and cookie controls where legally required.
4. Confirm final pricing and contract language with your business attorney.
5. Compress the logo image and add favicon/app icons.

## Deployment
This folder can be deployed to Azure Static Web Apps, Netlify, Vercel, GitHub Pages, or any standard web host.
