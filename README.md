# Al Fanar Travel — Umrah landing page (direct calls only)

A separate version of the Al Fanar Travel landing pages with **only the Umrah page** and **no booking form**.
Every call to action is a direct phone call (`tel:+96522286633`, shown as +965 2228 6633). No WhatsApp, no lead form, no `/api/lead`.

| Route | Content |
|---|---|
| `/` | Umrah landing page (hero, call card, how it works, details we take care of, trust, FAQ, final call CTA) |
| `/privacy`, `/terms` | Legal placeholders (noindex) |

## Calls

- Call buttons: header, mobile menu, hero card (number + button), hero text, steps, details section, final CTA, sticky mobile bar, footer, 404.
- Each call link has `data-call="<location>"` and pushes `phone_call_click` to `dataLayer` (`cta_location`, `phone_number`) — use it as a GTM trigger for a Google Ads call conversion.
- Phone number and calling hours come from `site.config.json → contact.phoneDisplay / phoneHoursAr`.

## Build

```bash
node build.mjs            # → dist/ (Vercel output)
node build.mjs --preview  # → preview/ (relative links)
```

No dependencies. Vercel uses `vercel.json` (build: `node build.mjs`, output: `dist`).
