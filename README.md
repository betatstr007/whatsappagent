# ViralSpike — Pakistan's #1 WhatsApp Business API Platform

A complete, production-ready SaaS platform for Pakistani businesses. Clone of WappBiz, fully localized for Punjab with PKR pricing, local payment gateways, and Urdu-friendly UX.

## 🏗️ Architecture

```
viralspike/
├── app/
│   ├── (marketing)/          # Public website — / , /pricing, /features
│   ├── (auth)/               # Login + Register
│   ├── dashboard/            # Client portal (7 pages)
│   ├── admin/                # Admin super panel (5 pages)
│   └── agent/                # Sales agent portal (5 pages)
├── components/ui/            # Reusable design system
├── lib/
│   ├── data/                 # Mock data + revenue projections
│   └── utils.ts              # Shared utilities
└── public/
```

## 🚀 Quick Start (Local Dev)

```bash
cd viralspike
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## 🔐 Demo Login Credentials

| Role | Email | Password | Redirects to |
|------|-------|----------|-------------|
| Admin | admin@viralspike.com | demo123 | /admin |
| Agent | agent@viralspike.com | demo123 | /agent |
| Client | client@test.com | demo123 | /dashboard |

## 📦 Deploy to Vercel

### Option 1: Vercel CLI (Fastest)
```bash
npm install -g vercel
vercel login
vercel --prod
```

### Option 2: GitHub + Vercel Dashboard
1. Push this code to a GitHub repo
2. Go to [vercel.com/new](https://vercel.com/new)
3. Import your GitHub repository
4. Framework: **Next.js** (auto-detected)
5. Click **Deploy** — done in 60 seconds!

### Attaching a Custom Domain (viralspike.com.pk)
1. In Vercel Dashboard → Project → Settings → Domains
2. Add your domain: `viralspike.com.pk` and `www.viralspike.com.pk`
3. At your domain registrar (PakNIC, Namecheap, etc.), add these DNS records:
   ```
   A     @     76.76.21.21       (Vercel IP)
   CNAME www   cname.vercel-dns.com
   ```
4. SSL certificate is auto-provisioned — your site goes live in 24-48 hours

### Environment Variables (for production backend later)
Copy `.env.example` to `.env.local`:
```bash
cp .env.example .env.local
```

## 💰 Pricing (PKR)

| Plan | Monthly | Quarterly | Yearly |
|------|---------|-----------|--------|
| Starter | PKR 5,000 | PKR 13,500 | PKR 48,000 |
| Basic | PKR 10,000 | PKR 27,000 | PKR 96,000 |
| Premium | PKR 20,000 | PKR 54,000 | PKR 192,000 |

## 🗺️ Punjab Expansion Strategy

**Phase 1** (Launch): Lahore — 450,000+ businesses  
**Phase 2** (Month 3): Faisalabad, Gujranwala, Rawalpindi  
**Phase 3** (Month 6): Multan, Sialkot, Bahawalpur, Sargodha  
**Phase 4** (Year 1): All 36 Punjab districts  

**Revenue Projections**:
- 100 clients → PKR 7.5L MRR
- 500 clients → PKR 37.5L MRR  
- 2,000 clients → PKR 1.5 Crore MRR
- 10,000 clients → PKR 7.5 Crore MRR (Target Year 2)

## 🤝 Agent Selling Model

- **Commission**: 20% of first month per conversion
- **Residual**: 5% monthly per retained client
- **Bonus Tier 1**: PKR 10,000 per 10 conversions
- **Bonus Tier 2**: PKR 25,000 for monthly target

At 15 conversions/month on Basic plan = **PKR 30,000 commission/month**

## 💳 Local Payment Methods

- ✅ EasyPaisa (Wallet)
- ✅ JazzCash (Wallet)
- ✅ Bank Alfalah IBFT
- ✅ SadaBiz Credit/Debit Card Links
- ✅ Meezan Bank Islamic Banking

## 🏢 Company Registration (Pakistan)

- **SECP**: ViralSpike Labs (SMC-Pvt) Limited
- **FBR NTN**: Required for invoicing
- **PRA Sales Tax**: 16% on SaaS services (Punjab)
- **Bank**: Bank Alfalah / Meezan Bank corporate account

## 📱 WhatsApp Business API Setup

1. Create Meta Developer App at developers.facebook.com
2. Add WhatsApp product to your app
3. Get Phone Number ID + Access Token
4. Set webhook URL: `https://viralspike.com.pk/api/webhooks/whatsapp`
5. Subscribe to: `messages`, `message_deliveries`

## 🔧 Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 14 (App Router) |
| Styling | Tailwind CSS |
| Charts | Recharts |
| Icons | Lucide React |
| Deployment | Vercel |
| Region | Singapore (sin1) — closest to Pakistan |

## 📞 Support

- WhatsApp: +92-300-VIRALSPIKE
- Email: hello@viralspike.com.pk  
- Lahore Office: Mon-Sat, 9am-9pm PKT

---
Built with ❤️ by ViralSpike Labs Pvt. Ltd. | Lahore, Punjab, Pakistan
