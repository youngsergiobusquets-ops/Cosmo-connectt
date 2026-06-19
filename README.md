# CosmoConnect - Local Service Provider Platform

A comprehensive web platform connecting customers with trusted local service providers in Cosmo City.

## Features

### 👷 Provider Portal
- Register/Login with email verification
- Upload company logo and cover images
- Upload portfolio images
- Edit business profile
- Manage services
- View enquiries and quote requests
- Analytics dashboard with conversion metrics

### 👥 Customer Portal
- Register/Login
- Search providers by service, suburb, or rating
- Save favourite providers
- Post job requests with photos
- Request quotes from multiple providers
- Leave reviews and ratings
- Track responses and communication

### 🛠 Admin Dashboard
- Approve/reject provider registrations
- Suspend/remove providers
- Manage user accounts
- Moderate reviews
- Moderate job postings
- View platform analytics
- Manage featured providers

### ⭐ Provider Profiles
- Logo and cover image
- About section
- Services listing
- Portfolio gallery
- Customer reviews and ratings
- WhatsApp, Email, and Call buttons
- Location information

### 💬 Communication
- Direct WhatsApp integration
- Email notifications
- Quote request system
- In-app notifications

### 🔍 Advanced Search
- Search by service category
- Search by suburb
- Search by provider name
- Filter by rating
- Filter by verified status

## Tech Stack

- **Frontend**: HTML5, Tailwind CSS, JavaScript (ES6)
- **Backend**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Icons**: Lucide Icons
- **Storage**: Supabase Storage for images

## Database Schema

- **users**: User accounts with roles (customer, provider, admin)
- **providers**: Provider profiles and business information
- **services**: Services offered by providers
- **portfolio**: Provider portfolio images
- **jobs**: Customer job postings
- **quotes**: Quote requests from providers
- **reviews**: Customer reviews of providers
- **favorites**: Saved favourite providers
- **notifications**: User notifications

## Setup Instructions

### Prerequisites
- Supabase account
- Node.js (optional, for local development)

### 1. Create Supabase Project
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Get your URL and API key

### 2. Initialize Database
1. Go to SQL Editor in Supabase
2. Copy and paste the contents of `sql/schema.sql`
3. Execute the query

### 3. Configure the App
1. Open `js/config.js`
2. Replace `SUPABASE_URL` and `SUPABASE_ANON_KEY` with your project credentials

### 4. Enable Features in Supabase
1. Go to Authentication settings
2. Enable Email provider
3. Configure email templates if needed

### 5. Deploy
1. Host on Vercel, Netlify, or any static host
2. Or run locally with a simple HTTP server

## File Structure

```
Cosmo-connectt/
├── index.html              # Main entry point
├── js/
│   ├── config.js          # Configuration and utilities
│   ├── auth.js            # Authentication logic
│   ├── db.js              # Database operations
│   ├── router.js          # Page routing
│   └── app.js             # Main app initialization
├── pages/
│   ├── provider/
│   │   ├── dashboard.html
│   │   ├── profile.html
│   │   ├── services.html
│   │   └── portfolio.html
│   ├── customer/
│   │   ├── dashboard.html
│   │   ├── search.html
│   │   ├── favorites.html
│   │   └── jobs.html
│   └── admin/
│       └── dashboard.html
├── sql/
│   └── schema.sql         # Database schema
└── README.md
```

## Future Enhancements

- 💳 Premium subscriptions
- ⭐ Featured listings
- 📢 Sponsored ads
- 💰 PayFast payment integration
- 🛍️ Ozow integration
- 📱 Mobile app (React Native)
- 🤖 AI-powered recommendations
- 📊 Advanced analytics

## Support

For issues and questions, contact: cosmoconnectt@gmail.com

## License

MIT License - 2026
