# 🚀 Deploy to Render

## Step 1: Prepare Your App for Production

### Update Environment Variables for Production

Create a production `.env` file or set environment variables in Render:

```env
NODE_ENV=production
DATABASE_URL=file:./dev.db
JWT_SECRET=your-super-secure-jwt-secret-here
PORT=10000
```

### Database Setup for Production

For production, you should use a real database instead of SQLite. Render supports PostgreSQL:

1. **Create a PostgreSQL database** on Render
2. **Update your DATABASE_URL** to point to the PostgreSQL instance
3. **Update schema.prisma**:
   ```prisma
   datasource db {
     provider = "postgresql"
     url      = env("DATABASE_URL")
   }
   ```
4. **Run migrations** on your local machine first, then deploy

## Step 2: Deploy to Render

### Method 1: Connect GitHub Repository (Recommended)

1. **Push your code to GitHub**
2. **Go to [Render Dashboard](https://dashboard.render.com)**
3. **Click "New +" → "Web Service"**
4. **Connect your GitHub repository**
5. **Configure the service**:
   - **Name**: `online-restaurant-api`
   - **Environment**: `Node`
   - **Build Command**: `npm install && npm run build`
   - **Start Command**: `npm start`
   - **Plan**: Free (or paid for better performance)

### Method 2: Manual Deploy

If you don't want to use GitHub:

1. **Go to [Render Dashboard](https://dashboard.render.com)**
2. **Click "New +" → "Web Service"**
3. **Choose "Static Site" or "Web Service"**
4. **Upload your code** or connect via other methods

## Step 3: Configure Environment Variables

In your Render service settings, add these environment variables:

- `NODE_ENV`: `production`
- `DATABASE_URL`: Your database URL (PostgreSQL for production)
- `JWT_SECRET`: A secure random string (generate with `openssl rand -hex 32`)
- `PORT`: `10000` (Render sets this automatically)

## Step 4: Database Migration

After deployment, you need to run database migrations:

### Option A: Run locally first

```bash
# Update schema.prisma to use PostgreSQL
# Set DATABASE_URL to your Render PostgreSQL URL
npm run prisma:migrate
npm run prisma:seed
```

### Option B: SSH into Render (if available)

Some Render plans allow SSH access to run migrations.

## Step 5: Test Your Deployed API

Once deployed, your API will be available at:

```
https://your-service-name.onrender.com
```

Test endpoints:

```bash
# Health check
curl https://your-service-name.onrender.com/

# Register a user
curl -X POST https://your-service-name.onrender.com/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{"name":"Test User","email":"test@example.com","password":"password123"}'
```

## Step 6: Add Email Service (Optional)

For production email, use a service like SendGrid:

1. **Sign up for [SendGrid](https://sendgrid.com)**
2. **Get API key**
3. **Update authControllers.ts** to use SendGrid instead of console logging
4. **Add SENDGRID_API_KEY** to Render environment variables

## Troubleshooting

### Build Fails

- Check that `npm run build` works locally
- Ensure all dependencies are in `package.json`
- Check TypeScript compilation errors

### Runtime Errors

- Check Render logs in the dashboard
- Verify environment variables are set correctly
- Test database connection

### Database Issues

- Make sure DATABASE_URL is correct
- Run migrations before deploying
- Consider using connection pooling for production

## Cost Estimation

- **Free Tier**: 750 hours/month, sleeps after 15 minutes
- **Paid Plans**: From $7/month for better performance
- **Database**: PostgreSQL starts at $7/month

## Alternative Deployment Options

- **Railway**: Similar to Render, good for Node.js
- **Vercel**: Great for frontend, can also host APIs
- **Heroku**: Classic choice, but more expensive
- **AWS/GCP/Azure**: For larger applications

Your restaurant API is now ready for production! 🎉
