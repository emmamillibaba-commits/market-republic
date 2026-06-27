# 🏛️ Market Republic - Multi-Vertical Super App

A comprehensive ecosystem combining marketplace, logistics, job board, freelancing, and publishing for Nigeria and Africa.

## 🚀 Features (MVP Phase)

### Core Marketplace
- ✅ Multi-role user registration (7 roles)
- ✅ Product upload with categories
- ✅ Search & browse functionality
- ✅ Shopping cart & favorites
- ✅ Commission system (10%/15% based on amount)
- ✅ Order tracking with photo verification

### Logistics
- 🔄 Shipment tracking
- 📸 Photo verification at each stage (pre-package, packaged, shipped, delivered, received)
- 🚚 Multiple vehicle types support

### Job Board
- 📋 Job posting & application system
- 🤖 AI-powered interview questions
- 📊 Candidate scoring

### Freelancing
- 👥 Freelancer profiles
- 📝 Project management
- 💰 Secure escrow payments

### Publishing
- 📚 E-book upload & sale (₦3,000 max)
- 📊 Download analytics
- 💵 Author payouts

### Additional Features
- 🤖 AI Customer Service chatbot
- 📱 WhatsApp notifications
- 💳 Payment integration (Paystack/Flutterwave)
- 🛡️ Document verification (ID, Utility Bill)
- 👨‍💼 Admin dashboard

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 + React 18
- **Styling**: Tailwind CSS + shadcn/ui components
- **Database**: PostgreSQL (Supabase)
- **Authentication**: Supabase Auth
- **File Storage**: Supabase Storage
- **AI**: OpenAI GPT-3.5
- **Payments**: Paystack & Flutterwave
- **Messaging**: WhatsApp Business API

## 📋 Database Schema

The database includes tables for:
- `users` - All platform users with role-based access
- `shops` - Seller shop profiles
- `products` - Product listings
- `orders` & `order_items` - Order management
- `order_tracking` - Photo-verified delivery stages
- `jobs` & `job_applications` - Job board
- `ebooks` - Digital publications
- `logistics_companies` - Logistics providers
- `transactions` - Payment records
- `notifications` - User notifications

## 🚀 Quick Start

### Prerequisites
- Node.js 18+
- Supabase account (free tier available)
- OpenAI API key (optional, for AI features)

### Installation

```bash
# Clone repository
git clone https://github.com/emmamillibaba-commits/market-republic.git
cd market-republic

# Install dependencies
npm install

# Set up environment variables
cp .env.local.example .env.local
# Edit .env.local with your credentials

# Run development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🔐 Environment Setup

### Supabase Configuration

1. Create project at [supabase.com](https://supabase.com)
2. Run SQL schema (see `database/schema.sql`)
3. Create storage buckets: `profiles`, `products`, `orders`, `ebooks`
4. Enable Auth providers (Email, Phone, OAuth)
5. Copy URL and anon key to `.env.local`

### OpenAI Setup

1. Get API key from [platform.openai.com](https://platform.openai.com/api-keys)
2. Add to `.env.local` as `OPENAI_API_KEY`

### Payment Gateway Setup

#### Paystack (Nigeria)
1. Sign up at [paystack.co](https://paystack.co)
2. Get public and secret keys
3. Add to `.env.local`

#### Flutterwave (Global)
1. Sign up at [flutterwave.com](https://flutterwave.com)
2. Get public and secret keys
3. Add to `.env.local`

## 📁 Project Structure

```
market-republic/
├── app/                    # Next.js App Router
│   ├── (auth)/            # Authentication pages
│   ├── (marketplace)/     # Main marketplace pages
│   ├── (dashboard)/       # Role-specific dashboards
│   ├── api/               # API routes
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # Reusable components
│   ├── layout/           # Header, Footer, Sidebar
│   ├── marketplace/      # Product cards, grids, etc.
│   ├── chat/             # AI chat widget
│   └── admin/            # Admin components
├── lib/                   # Utility functions
│   ├── supabase.ts       # Database client
│   ├── openai.ts         # AI integrations
│   └── utils.ts          # Helper functions
├── types/                # TypeScript types
└── public/               # Static assets
```

## 🎯 Next Steps

Phase 2 features to build:
- [ ] Seller dashboard with analytics
- [ ] Payment processing
- [ ] Product detail & checkout pages
- [ ] Admin dashboard
- [ ] WhatsApp integration
- [ ] Advanced search with filters
- [ ] User reviews & ratings
- [ ] Dispute resolution system
- [ ] Affiliate tracking dashboard
- [ ] E-book reader integration

## 🚀 Deployment

### Deploy to Vercel (Recommended)

```bash
# Push to GitHub
git push origin main

# Connect to Vercel
# 1. Go to https://vercel.com
# 2. Import your GitHub repo
# 3. Add environment variables
# 4. Deploy
```

### Deploy to Other Platforms

- **Netlify**: Similar to Vercel, connect GitHub repo
- **Railway**: Push to GitHub, connect Railway
- **Self-hosted**: Build and run `npm start` on your server

## 📊 Database Schema SQL

See `database/schema.sql` for complete PostgreSQL schema that needs to be run in Supabase.

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📝 License

MIT License - feel free to use this project for personal or commercial purposes.

## 📞 Support

- **Email**: support@marketrepublic.com
- **WhatsApp**: +234 800 000 0000
- **AI Chat**: Use the chat widget on the platform
- **Issues**: Create an issue on GitHub

## 📚 Learning Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Guide](https://supabase.io/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)
- [OpenAI API](https://platform.openai.com/docs)

## ⚠️ Important Notes

- This is an MVP (Minimum Viable Product). Features are being actively developed.
- Payment integration is not yet live.
- Use the AI chatbot (bottom-right) for support.
- All documents are encrypted and secure.
- Verification is required before first sale/listing.

---

**Built with ❤️ for Africa by Market Republic Team**
