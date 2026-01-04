# Online Restaurant API

A comprehensive backend API for an online restaurant system built with Node.js, TypeScript, Express, and Prisma.

## Features

- **User Authentication**: Register, login, profile management
- **Password Reset**: Forgot password with email verification
- **Address Management**: CRUD operations for delivery addresses
- **Order Management**: Place orders, track status, admin controls
- **Product Management**: Food items with variants (sizes, options)
- **File Upload**: Image uploads for products

## Setup

1. Install dependencies:

```bash
npm install
```

2. Set up environment variables in `.env`:

```env
DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key"
EMAIL_USER="your-email@gmail.com"
EMAIL_PASS="your-email-password"
PORT=5001
```

3. Run database migrations:

```bash
npx prisma migrate dev
```

4. Generate Prisma client:

```bash
npx prisma generate
```

5. Start the server:

```bash
npm run dev
```

## API Endpoints

### Authentication

- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/profile` - Get user profile (protected)
- `PUT /api/auth/profile` - Update user profile (protected)
- `POST /api/auth/forgot-password` - Request password reset
- `POST /api/auth/reset-password` - Reset password with token

### Addresses

- `GET /api/addresses` - Get user addresses (protected)
- `GET /api/addresses/:id` - Get address by ID (protected)
- `POST /api/addresses` - Create new address (protected)
- `PUT /api/addresses/:id` - Update address (protected)
- `DELETE /api/addresses/:id` - Delete address (protected)

### Orders

- `GET /api/orders` - Get user orders (protected)
- `GET /api/orders/:id` - Get order by ID (protected)
- `POST /api/orders` - Create new order (protected)
- `PUT /api/orders/:id/status` - Update order status (admin only)
- `GET /api/orders/admin/all` - Get all orders (admin only)

### Products

- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get product by ID
- `POST /api/products` - Create product
- `PUT /api/products/:id` - Update product
- `DELETE /api/products/:id` - Delete product
- `GET /api/products/categories` - Get product categories

### Upload

- `POST /api/upload` - Upload files

## Email Setup for Password Reset

**Development Mode**: The app currently logs password reset information to the console instead of sending emails. This makes it easy to test without email setup.

When you call `POST /api/auth/forgot-password`, the response includes:

- `resetToken`: The actual reset token
- `resetUrl`: The full reset URL
- Console logs show what would be emailed

**For Production**: Set up a real email service like SendGrid or Mailgun.

Example response:

```json
{
  "message": "Password reset initiated",
  "resetToken": "abc123...",
  "resetUrl": "http://localhost:3000/reset-password/abc123...",
  "note": "In production, this token would be sent via email"
}
```

## 🚀 Deployment

See [DEPLOYMENT.md](DEPLOYMENT.md) for instructions on deploying to Render or other platforms.

## Sample API Usage

### Register User

```bash
curl -X POST http://localhost:5001/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "name": "John Doe",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Create Address

```bash
curl -X POST http://localhost:5001/api/addresses \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "street": "123 Main St",
    "city": "New York",
    "state": "NY",
    "zipCode": "10001",
    "country": "USA",
    "isDefault": true
  }'
```

### Place Order

```bash
curl -X POST http://localhost:5001/api/orders \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR_JWT_TOKEN" \
  -d '{
    "addressId": 1,
    "items": [
      {
        "productId": 1,
        "variantId": 1,
        "quantity": 2
      }
    ]
  }'
```

## Database Schema

- **User**: Authentication and profile
- **Address**: Delivery addresses
- **Product**: Food items
- **Variant**: Product variations (sizes, options)
- **Order**: Customer orders
- **OrderItem**: Items within orders

## Development

- `npm run dev` - Start development server with nodemon
- `npm run build` - Build for production
- `npm start` - Start production server
- `npx prisma studio` - Open Prisma Studio for database management
