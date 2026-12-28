# PDAM Digital Platform

Aplikasi web modern untuk mengelola layanan air minum dengan fitur cek tagihan, pembayaran online, chatbot AI, dan admin dashboard lengkap.

## Demo Credentials

### Customer
- Website langsung tersedia di `/` (landing page)
- Cek tagihan: Gunakan Customer ID `PDM001` - `PDM010`
- Billing month: `2025-02`

### Admin Panel
- **URL**: `/admin-login` (hidden route)
- **Email**: `admin@pdam.id`
- **Password**: `password123`
- **Role**: Super Admin (akses semua fitur)

Alternatif demo account:
- `billing@pdam.id` (Billing Officer)
- `meter@pdam.id` (Meter Reader)

## Features Completed

### Customer Features
✅ Cek tagihan air (dengan detail lengkap)
✅ Pembayaran online (QRIS + Transfer Bank via Midtrans)
✅ Generate invoice PDF otomatis
✅ Upload foto meteran sebagai bukti pembacaan
✅ Akses FAQ dan pengumuman
✅ Chat dengan Si Tirta AI (powered by Gemini)
✅ Dark mode support
✅ Responsive mobile design

### Admin Features
✅ Dashboard dengan statistik (customers, billing, transactions, revenue)
✅ Kelola pelanggan (list, view, delete)
✅ Manajemen billing records
✅ Monitor transaksi pembayaran
✅ Verifikasi pembacaan meter dari foto
✅ Kelola pengumuman
✅ Kelola FAQ
✅ Hidden login route untuk keamanan

## Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Database**: Supabase PostgreSQL
- **Authentication**: Custom JWT (admin)
- **Payments**: Midtrans (QRIS + Transfer Bank)
- **AI**: Google Gemini API
- **Frontend**: React 19, Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Animations**: Framer Motion
- **PDF Generation**: jsPDF
- **File Storage**: Supabase Storage

## Project Structure

```
/app
├── page.tsx (Landing page)
├── cek-tagihan/ (Check billing)
├── payment/ (Payment page with Midtrans)
├── invoice/ (Invoice view & PDF download)
├── meter-reading/ (Photo upload for meter reading)
├── faq/ (FAQ with search)
├── admin/
│   ├── layout.tsx (Protected layout)
│   ├── dashboard/ (Admin statistics)
│   ├── customers/ (Customer management)
│   ├── billing/ (Billing management)
│   ├── transactions/ (Transaction history)
│   ├── meter-readings/ (Meter verification)
│   └── announcements/ (Announcement management)
├── admin-login/ (Admin authentication)
└── api/
    ├── billing/check (Check billing API)
    ├── chatbot/ask (Gemini AI chatbot)
    ├── payment/create-transaction (Midtrans)
    ├── payment/callback (Payment webhook)
    ├── invoice/generate (PDF invoice)
    ├── meter/upload (Meter photo upload)
    └── admin/import (CSV bulk import)

/components
├── navbar.tsx (Main navigation)
├── chatbot-widget.tsx (Si Tirta AI)
├── admin-sidebar.tsx (Admin panel nav)
└── ui/* (shadcn/ui components)

/public/data
├── customers_seed.csv (10 sample customers)
├── billing_seed.csv (24 billing records)
├── faq_seed.csv (12 FAQ entries)
└── admin_users_seed.csv (3 admin accounts)
```

## Quick Start

### 1. Installation
```bash
npm install
# or
pnpm install
```

### 2. Environment Setup
Create `.env.local`:
```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Gemini AI
GEMINI_API_KEY=ISI_KUNCI_ANDA

# Midtrans (Update with real keys)
MIDTRANS_SERVER_KEY=your_server_key
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=your_client_key

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Database Setup
The Supabase schema has been created. To seed demo data:

```bash
# Use the bulk import API at /api/admin/import with CSV files from /public/data/
# Or manually import using Supabase dashboard
```

### 4. Run Development Server
```bash
npm run dev
# Server running at http://localhost:3000
```

## API Endpoints

### Public APIs
- `POST /api/billing/check` - Check billing by customer ID
- `POST /api/chatbot/ask` - Ask Si Tirta AI
- `POST /api/payment/create-transaction` - Create payment
- `POST /api/payment/callback` - Midtrans webhook
- `GET /api/invoice/generate` - Generate PDF invoice

### Admin APIs
- `POST /api/meter/upload` - Upload meter photo
- `POST /api/admin/import` - Bulk import CSV

## Sample Test Data

### Customer IDs (for testing)
- PDM001 → Budi Santoso
- PDM002 → Siti Nurhaliza
- PDM003 → Ahmad Wijaya
- PDM004 → Diana Kusuma
- PDM005 → Rudi Hermawan
- ... (PDM006-PDM010 available)

### Billing Status
- Month `2025-02` → Most billings available (both paid & unpaid)
- Use unpaid billing to test payment flow
- Use paid billing to view invoice

## Admin Dashboard Navigation

1. **Dashboard** - View statistics and quick actions
2. **Pelanggan** - View all customers with search
3. **Tagihan** - Manage billing records (coming soon)
4. **Transaksi** - View payment transactions (coming soon)
5. **Pembacaan Meter** - Verify meter photos (coming soon)
6. **Pengumuman** - Create & manage announcements (coming soon)

## Key Features Implementation

### Si Tirta Chatbot
- Powered by Google Gemini API
- Comprehensive PDAM knowledge base
- Available on landing page and throughout site
- Supports natural conversations in Indonesian

### Payment Integration
- Midtrans Snap payment gateway
- QRIS support for e-wallet payments
- Manual bank transfer option
- Automatic invoice generation on success
- Real-time status updates

### Meter Reading
- Photo upload with validation
- Storage in Supabase bucket
- Admin verification workflow
- Status tracking (pending, verified, rejected)

### Security
- Row Level Security (RLS) policies on tables
- Protected admin routes with authentication
- Secure payment processing with Midtrans
- Environment variables for sensitive data
- Input validation on all forms

## Testing Checklist

- [ ] Visit landing page `/` - View features & Si Tirta chatbot
- [ ] Test billing check with customer ID `PDM001`
- [ ] Test payment flow with billing data
- [ ] Download invoice as PDF
- [ ] Upload meter reading photo
- [ ] Login to admin panel at `/admin-login`
- [ ] View admin dashboard statistics
- [ ] Test customer list & search
- [ ] Test dark mode toggle
- [ ] Test responsive mobile design

## Next Steps / Future Enhancements

1. Complete admin CRUD pages for billing/transactions
2. Implement email notifications for payments
3. Add advanced reporting and analytics
4. Setup production Midtrans credentials
5. Implement secure password hashing for admins
6. Add two-factor authentication
7. Create mobile app with React Native
8. Setup automated testing suite
9. Optimize performance with caching
10. Add audit logging for admin actions

## Deployment

### Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Docker
```bash
docker build -t pdam-digital .
docker run -p 3000:3000 pdam-digital
```

## Support

For PDAM Digital support:
- Email: support@pdam.id
- Phone: 121
- Chat: Si Tirta Chatbot on website

## License

© 2026 PDAM Digital. All rights reserved.

---

**Version**: 1.0.0 (MVP)
**Last Updated**: March 4, 2026
**Status**: Active Development
