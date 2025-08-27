# Nike E-commerce Store

A modern e-commerce application built with Next.js, TypeScript, and the latest web technologies.

## 🚀 Technologies Used

- **Next.js 15** - React framework for production
- **TypeScript** - Type-safe JavaScript
- **TailwindCSS** - Utility-first CSS framework
- **Drizzle ORM** - TypeScript ORM for PostgreSQL
- **Neon PostgreSQL** - Serverless PostgreSQL database
- **Better Auth** - Authentication solution
- **Zustand** - Lightweight state management
- **ESLint** - Code linting and formatting

## 📦 Features

- Server-side rendered product catalog
- Responsive design with TailwindCSS
- Database integration with Drizzle ORM
- Product seeding with Nike sample data
- Type-safe API calls
- Modern React patterns with hooks

## 🛠️ Setup Instructions

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Neon PostgreSQL database (free tier available)

### 1. Environment Configuration

Create a `.env.local` file in the root directory:

```env
# Database
DATABASE_URL="your_neon_database_connection_string_here"

# Better Auth
BETTER_AUTH_SECRET="your_better_auth_secret_here"
BETTER_AUTH_URL="http://localhost:3000"
```

### 2. Database Setup

1. Create a Neon PostgreSQL database at [neon.tech](https://neon.tech)
2. Copy the connection string to `DATABASE_URL` in `.env.local`
3. Generate and push the database schema:

```bash
npm run db:generate
npm run db:push
```

4. Seed the database with sample Nike products:

```bash
npm run db:seed
```

### 3. Development

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## 📚 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run db:generate` - Generate database migrations
- `npm run db:push` - Push schema to database
- `npm run db:migrate` - Run migrations
- `npm run db:seed` - Seed database with sample data

## 🗄️ Database Schema

### Products Table

```sql
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  description TEXT NOT NULL,
  price DECIMAL(10,2) NOT NULL,
  image_url TEXT NOT NULL,
  category TEXT NOT NULL,
  brand TEXT NOT NULL,
  stock INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMP DEFAULT NOW() NOT NULL,
  updated_at TIMESTAMP DEFAULT NOW() NOT NULL
);
```

## 🎯 Project Structure

```
src/
├── app/
│   ├── globals.css
│   ├── layout.tsx
│   └── page.tsx
├── components/
│   └── ProductCard.tsx
├── lib/
│   ├── auth/
│   │   └── index.ts
│   └── db/
│       ├── index.ts
│       └── schema.ts
└── store/
    └── products.ts
```

## 🔗 Key Features

- **Product Catalog**: Displays Nike products with images, prices, and stock levels
- **Responsive Design**: Mobile-first design with Tailwind CSS
- **Database Integration**: PostgreSQL with Drizzle ORM
- **Type Safety**: Full TypeScript support throughout the application
- **State Management**: Zustand for client-side state management
- **Authentication Ready**: Better Auth integration (configuration needed)

## 🚀 Next Steps

1. Configure your Neon database connection
2. Set up authentication providers in Better Auth
3. Add shopping cart functionality
4. Implement user authentication
5. Add product search and filtering
6. Deploy to Vercel or your preferred platform

## 📝 Notes

- The application includes sample Nike product data for demonstration
- Image URLs in the seed data are placeholders - replace with actual product images
- Better Auth configuration requires additional setup for production use
- The app is configured for development - ensure proper environment variables for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is for educational and demonstration purposes.
