This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.

## Connecting to the Backend

This application is built with support for a separate backend service (e.g., [New Optic Corner Backend](https://github.com/Sayyed-Abrar-Akhtar/new-optic-corner-backend)).

### Environment Variables

To configure connection to the backend, create a `.env.local` file in your root folder (using `.env.example` as a template) and configure the following variables:

- **`NEXT_PUBLIC_API_URL`**:
  - **Development**: Set to `http://localhost:<backend-port>` (e.g., `http://localhost:3001` or `http://localhost:5000`) where your backend server is running.
  - **Production**: Set to your production backend's secure API URL (e.g., `https://api.newopticcorner.com.np`).
  - *Note*: If left blank, the app gracefully falls back to using the built-in relative path `/api/prescription` which serves the Next.js API route.
- **`MONGODB_URI`**:
  - The connection URI to your MongoDB database (defaults to `mongodb://localhost:27017/newopticcorner`).
- **Cloudinary Credentials** (`CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`):
  - Used for securely uploading prescription slips during checkout. If left at their dummy defaults, the application will simulate a successful upload for ease of local development.

### Running the Application

1. Make sure the backend server is running and seeded with appropriate sample data.
2. Ensure MongoDB is running locally or configured via your environment variables.
3. Start the frontend development server:
   ```bash
   npm run dev
   ```
