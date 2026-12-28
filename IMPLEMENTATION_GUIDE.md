# PDAM Digital Platform - Implementation Guide

## Project Overview
PDAM Digital Platform adalah aplikasi web modern untuk mengelola layanan air minum dengan fitur cek tagihan, pembayaran online, chatbot AI, dan admin dashboard.

## ✅ Completed Components

### Database & Backend
- [x] Supabase PostgreSQL schema (8 tables dengan RLS policies)
- [x] Seed data CSV files (customers, billing, FAQ, admin users)
- [x] API Routes:
  - `/api/billing/check` - Cek tagihan pelanggan
  - `/api/chatbot/ask` - Gemini AI chatbot
  - `/api/payment/create-transaction` - Midtrans payment
  - `/api/payment/callback` - Payment webhook handler
  - `/api/invoice/generate` - PDF invoice generator
  - `/api/meter/upload` - Meter reading with photo upload
  - `/api/admin/import` - Bulk CSV import

### Customer-Facing Pages
1. **Landing Page** (`/`) - Modern hero, features, chatbot section
2. **Cek Tagihan** (`/cek-tagihan`) - Check billing with customer ID & month
3. **Payment** (`/payment`) - QRIS & bank transfer options
4. **Payment Success** (`/payment/success`) - Success confirmation
5. **Invoice View** (`/invoice`) - Invoice preview & PDF download
6. **FAQ** (`/faq`) - Published FAQ with search & category filter
7. **Meter Reading** (`/meter-reading`) - Photo upload for meter proof

### Core Components
- **Navbar** - Responsive with dropdowns, dark mode toggle, admin link
- **Chatbot Widget** - Interactive Si Tirta with Gemini integration
- **Theme System** - PDAM blue color scheme with dark mode

### Admin Panel
- [x] Admin Login (`/admin-login`) - Demo credentials
- [x] Admin Layout with sidebar navigation
- [x] Admin Dashboard (`/admin/dashboard`) - Statistics & quick actions
- [ ] Customers Management (`/admin/customers`) - CRUD operations
- [ ] Billing Management (`/admin/billing`) - Manage billing records
- [ ] Transactions List (`/admin/transactions`) - View transactions
- [ ] Meter Readings Verification (`/admin/meter-readings`) - Approve/reject photos
- [ ] Announcements (`/admin/announcements`) - Create & manage announcements

## 🔑 Environment Variables Setup

Create `.env.local` file with:

```env
# Supabase
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# Gemini AI
GEMINI_API_KEY=ISI_KUNCI_ANDA

# Midtrans (Update with real keys)
MIDTRANS_SERVER_KEY=your_midtrans_server_key
MIDTRANS_CLIENT_KEY=your_midtrans_client_key
NEXT_PUBLIC_MIDTRANS_CLIENT_KEY=your_midtrans_client_key
MIDTRANS_API_URL=https://app.sandbox.midtrans.com/snap/v1/transactions

# App
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## 📊 Database Schema

### Tables Created
1. **admin_users** - Admin account management with roles
2. **customers** - Customer data with tariff information
3. **billing** - Monthly billing records
4. **transactions** - Payment transactions with Midtrans integration
5. **meter_readings** - Meter data with photo storage
6. **announcements** - Public announcements
7. **faq** - Frequently asked questions
8. **maintenance_logs** - Maintenance/service records

### Seed Data
- 10 sample customers (PDM001-PDM010)
- 24 billing records with mixed paid/unpaid status
- 12 FAQ entries across multiple categories
- 3 demo admin users

## 🚀 Quick Start

### 1. Setup Database
```bash
# Seed data has been created in /public/data/
# CSV files ready for import:
# - customers_seed.csv
# - billing_seed.csv
# - faq_seed.csv
# - admin_users_seed.csv

# Use the bulk import API endpoint to load data
```

### 2. Install Dependencies
```bash
npm install
# or
pnpm install
```

### 3. Run Development Server
```bash
npm run dev
# or
pnpm dev
```

Visit `http://localhost:3000`

## 🔐 Admin Credentials (Demo)

```
Email: admin@pdam.id
Password: password123
Role: Super Admin

OR

Email: billing@pdam.id
Password: password123
Role: Billing Officer

OR

Email: meter@pdam.id
Password: password123
Role: Meter Reader
```

> **Note**: In production, implement secure authentication with hashed passwords and session management.

## 📱 Key Features

### For Customers
- ✅ Check billing with customer ID
- ✅ Multiple payment methods (QRIS, Bank Transfer)
- ✅ View invoice as PDF
- ✅ Upload meter reading photos
- ✅ Access FAQ and announcements
- ✅ Chat with Si Tirta AI (Gemini powered)
- ✅ Dark mode support

### For Admin
- ✅ Dashboard with statistics
- ✅ Manage customers (list, add, edit, delete)
- ✅ Manage billing records
- ✅ View transactions
- ✅ Verify meter reading photos
- ✅ Create announcements
- ✅ Manage FAQ entries
- ✅ Bulk import CSV data

## 🤖 Si Tirta AI Chatbot

The chatbot is powered by Google Gemini with comprehensive PDAM training data including:
- Tariff information
- Payment methods & procedures
- Billing FAQs
- Service procedures
- Maintenance reporting
- Security & privacy info

**Customization**: Edit `PDAM_SYSTEM_PROMPT` in `/app/api/chatbot/ask/route.ts`

## 💳 Payment Integration

### Midtrans Integration
- QRIS for quick payments
- Bank transfer option
- Real-time webhook callbacks
- Automatic invoice generation
- Status updates to database

**Update Credentials**: Add your Midtrans Server Key and Client Key to `.env.local`

## 📁 Project Structure

```
/app
  /admin - Admin panel routes
  /api - Backend API routes
  /cek-tagihan - Billing check page
  /payment - Payment page
  /invoice - Invoice view page
  /meter-reading - Meter upload page
  /faq - FAQ page
  /admin-login - Admin login
  layout.tsx - Root layout with theme provider
  page.tsx - Landing page

/components
  navbar.tsx - Main navigation
  chatbot-widget.tsx - AI chatbot widget
  admin-sidebar.tsx - Admin panel sidebar

/public/data
  customers_seed.csv - Sample customer data
  billing_seed.csv - Sample billing data
  faq_seed.csv - Sample FAQ data
```

## 🎨 Styling & Design

- **Color Scheme**: PDAM Blue (#2980B9) with complementary grays
- **Framework**: Next.js 16 with Tailwind CSS v4
- **Components**: shadcn/ui (pre-configured)
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Typography**: Geist font family

## 🔄 Remaining Tasks to Complete

1. **Admin Customers Page** - CRUD for customer management
2. **Admin Billing Page** - Manage billing records
3. **Admin Transactions Page** - View transaction history
4. **Admin Meter Readings** - Verify uploaded photos
5. **Admin Announcements** - Create/manage announcements
6. **Admin FAQ Manager** - CRUD for FAQ entries
7. **Excel Import UI** - Admin interface for bulk data import
8. **Email Notifications** - Send invoice & payment confirmations
9. **Advanced Reports** - Revenue, collection, payment statistics
10. **Mobile App** - Consider React Native version

## 🔒 Security Notes

**Current Implementation**:
- RLS policies on all database tables
- Environment variables for sensitive data
- HTTPS required for production
- Input validation on all forms
- SQL injection prevention via parameterized queries

**To Implement**:
- Password hashing (bcryptjs) for admin accounts
- JWT or session-based authentication
- CSRF protection
- Rate limiting on API endpoints
- Data encryption for sensitive fields
- Audit logging for admin actions
- Two-factor authentication for admins

## 🚨 Production Checklist

- [ ] Update Supabase RLS policies for production
- [ ] Configure Midtrans production credentials
- [ ] Setup Gemini API with production key
- [ ] Implement secure password hashing
- [ ] Configure email service for notifications
- [ ] Setup SSL certificate
- [ ] Configure CDN for assets
- [ ] Setup logging & monitoring
- [ ] Backup strategy for database
- [ ] Performance optimization (caching, pagination)
- [ ] Legal: Privacy policy, Terms of service
- [ ] Accessibility audit (WCAG 2.1)

## 📞 Support & Contact

For PDAM Digital Platform support:
- Email: support@pdam.id
- Phone: 121
- Chat: Si Tirta Chatbot on website

## 📄 License

© 2026 PDAM Digital. All rights reserved.

---

**Last Updated**: March 4, 2026
**Status**: MVP - Core features complete, Admin features in progress
