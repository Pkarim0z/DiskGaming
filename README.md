# 🎮 DiskGaming

**A gaming store for PC games, external hard drives, and gaming accessories.**

DiskGaming is a web project designed to help customers discover PC games, explore external hard drives, and find gaming products. Customers can contact the business directly through WhatsApp to request information or make an order.

> **Project status:** Phase 7 — Launch-readiness groundwork.

---

## 📌 Project Overview

DiskGaming aims to provide a simple, modern, and responsive platform for showcasing:

- PC games with descriptions and system requirements.
- External hard drives with different capacities and storage types.
- Gaming accessories and controllers.
- PC optimization and game installation services.
- Direct customer communication through WhatsApp.

The website is designed with a gaming-inspired interface, supporting French and English, as well as USD and CDF currencies.

## ✨ Features

### Game Catalogue
- Browse PC games.
- View game descriptions and system requirements.
- Filter and sort games.
- Identify games suitable for low-end PCs.

### External Hard Drives
- Browse available storage capacities.
- View HDD and SSD products.
- Check prices, availability, and included games.
- Contact the business through WhatsApp.

### Gaming Services
- PC game installation.
- Game installation on customer-owned drives.
- PC compatibility checks.
- Game optimization for low-end computers.

### User Experience
- Responsive design for desktop and mobile.
- French and English language structure.
- USD and CDF currency support.
- WhatsApp contact integration.
- Dark gaming-inspired interface.

## 🛠️ Technologies

The project uses the following technologies:

- **Next.js** — React framework.
- **TypeScript** — Type-safe development.
- **Tailwind CSS** — Styling and responsive design.
- **Supabase** — Planned database and backend integration.

## 🚀 Getting Started

### Requirements

Make sure you have installed:

- Node.js
- npm
- Git

### Installation

Clone the repository:

```bash
git clone https://github.com/Pkarim0z/DiskGaming.git
```

Enter the project directory:

```bash
cd DiskGaming
```

Install dependencies:

```bash
npm install
```

### Environment Configuration

Create your local environment file:

```bash
cp .env.example .env.local
```

Configure the following variables:

```env
NEXT_PUBLIC_DISKGAMING_WHATSAPP_NUMBER=243XXXXXXXXX
NEXT_PUBLIC_CDF_PER_USD=2800
NEXT_PUBLIC_SITE_URL=https://your-real-domain.example
```

Replace the example values with your actual configuration.

**Important:** Never commit `.env.local` or expose private API keys and secrets.

### Run the Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Verify the Project

Run the following commands:

```bash
npm run typecheck
npm run build
```

---

## 🔐 Security

Before deploying the project to production, the following points must be addressed:

- Implement and verify secure administrator authentication and authorization.
- Review Supabase Row Level Security (RLS) policies.
- Never expose Supabase service-role keys in client-side code or `NEXT_PUBLIC_*` variables.
- Validate server-side inputs and uploaded files.
- Review dependency vulnerabilities using `npm audit`.
- Configure HTTPS and review production security headers.
- Test database permissions with different user roles.

**Note:** The current starter package does not include verified administrator authentication or database-connected management functionality. Do not expose administrative functionality or accept uploads until the required protections are implemented and tested.

## 💾 Backup Strategy

Before production:

- Back up the database and uploaded assets.
- Keep encrypted backup copies in a separate location.
- Preserve deployment source code and database migrations.
- Use provider-managed backups or point-in-time recovery when available.
- Test restoration procedures regularly.

## 🔎 SEO and Performance

The project includes initial SEO and launch-readiness improvements:

- Default SEO metadata and Open Graph information.
- Dynamic `robots.txt`.
- Dynamic `sitemap.xml`.
- Custom not-found and error pages.
- Basic HTTP security headers.

Before launch:

- Configure the real production domain.
- Submit the sitemap to Google Search Console and Bing Webmaster Tools.
- Add unique metadata to game and product pages.
- Optimize images and monitor Core Web Vitals.
- Test mobile performance and accessibility.

## 📋 Launch Checklist

- [ ] Configure a real domain and HTTPS.
- [ ] Test WhatsApp links on desktop and mobile.
- [ ] Verify prices, exchange rates, and product availability.
- [ ] Add and verify catalogue content.
- [ ] Implement and test administrator authentication.
- [ ] Review Supabase database security and RLS policies.
- [ ] Configure and test backups.
- [ ] Verify TypeScript checks and production build.
- [ ] Test mobile responsiveness and accessibility.
- [ ] Prepare deployment rollback procedures.

## ⚠️ Current Limitations

The current version is still a development starter package.

The following functionality is not yet connected or verified:

- Live database integration and Supabase CRUD operations.
- Administrator dashboard and secure management.
- Dynamic product and game inventory.
- Checkout and online payment.
- Production backup operations.
- External production deployment.

The catalogue currently uses sample or static data.

## 🗺️ Development Roadmap

- [x] Phase 1 — Initial website structure and design.
- [x] Phase 2 — Database and administration groundwork.
- [x] Phase 3 — Game catalogue groundwork.
- [x] Phase 4 — External drives and accessories groundwork.
- [x] Phase 5 — WhatsApp integration groundwork.
- [x] Phase 6 — Currency and translation groundwork.
- [x] Phase 7 — Security, SEO, testing, and launch-readiness groundwork.
- [ ] Future — Complete backend integration and secure administration.
- [ ] Future — Production deployment and launch.

*Phase completion indicates implementation groundwork, not necessarily verified production functionality.*

## 📄 License

No license has been specified yet. All rights are reserved unless a license is added to this repository.

---

**DiskGaming — Your games, your storage, your gaming experience.**