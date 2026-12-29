# Hausarztpraxis Dübendorf – Next.js Website

Moderner Webauftritt für die Hausarztpraxis Dübendorf.

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Run development server
npm run dev

# 3. Open in browser
# → http://localhost:3000
```

## Production Build

```bash
npm run build
npm start
```

## Where things are

- `data/`: all texts and facts, one file per topic (`siteData.js` contact and hours, `services.js`
  and `serviceTexts.js` services, `homeFaq.js`, `team.js`, `articles.js` Ratgeber and news)
- `app/`: one folder per address
- `components/`: shared parts
- `styles/`: `globals.css` colours and type, `components.css` shared parts, `sections.css` homepage and Ratgeber
- `next.config.js`, `middleware.js`: old addresses, security headers

## Deployment (IONOS/Plesk)

```bash
# Build
npm run build

# Upload .next/, public/, package.json, next.config.js
# On server:
npm install --production
pm2 start npm --name "hausarztpraxis-duebendorf" -- start
```

### Nginx Reverse Proxy (Plesk)
```nginx
location / {
    proxy_pass http://127.0.0.1:3000;
    proxy_http_version 1.1;
    proxy_set_header Upgrade $http_upgrade;
    proxy_set_header Connection 'upgrade';
    proxy_set_header Host $host;
    proxy_cache_bypass $http_upgrade;
}
```

## Tech Stack
- **Next.js 15** (App Router)
- **React 18**
- **Schibsted Grotesk** (served from our own domain)
- **Pure CSS** (no Tailwind, no UI library)
- Colours of the logo: sky blue, navy and a green dot

---
Designed by **Jerumed Nexus GmbH**
