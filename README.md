# Photo Retoucher

Marketing site for a professional image editing service — clipping paths, background removal, retouching, and more. Built from a Figma design with a pricing calculator, portfolio, blog, and auth.

**Live:** [https://photo-retoucher.vercel.app/](https://photo-retoucher.vercel.app/)

## Features

- Landing page with hero, services, testimonials, FAQ, and pricing calculator
- Service catalog and service detail pages
- Portfolio, How it works, Blog, Contact, and Privacy pages
- Login and registration (Better Auth + MongoDB)
- Before/after image sliders and responsive layout

## Tech Stack

- **Next.js 16** (App Router)
- **React 19**
- **Tailwind CSS v4** + **shadcn/ui**
- **Framer Motion**
- **Better Auth** + **MongoDB**

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Environment variables

Create a `.env` file in the project root:

```env
MONGO_URI=your_mongodb_connection_string
NEXT_PUBLIC_BETTER_AUTH_URL=http://localhost:3000
```

## Scripts

| Command       | Description              |
| ------------- | ------------------------ |
| `npm run dev` | Start development server |
| `npm run build` | Production build       |
| `npm start`   | Run production server    |
| `npm run lint` | Run ESLint              |

## Project Structure

```
src/
├── app/                 # Routes (pages + API)
│   ├── (auth)/          # Login, registration
│   ├── (main)/          # Services, portfolio, blog, etc.
│   └── api/auth/        # Better Auth handlers
├── components/          # UI by page (landing, services, shared, …)
├── lib/                 # Auth helpers, utilities
└── Asset/               # Images and JSON data
public/                  # Static assets and data
```

## Pages

| Path            | Description              |
| --------------- | ------------------------ |
| `/`             | Landing page             |
| `/services`     | Services catalog         |
| `/services/[id]`| Service details          |
| `/portfolio`    | Portfolio                |
| `/how-it-works` | Process steps            |
| `/blog`         | Blog listing             |
| `/blog/[id]`    | Blog post                |
| `/contact`      | Contact form / info      |
| `/login`        | Sign in                  |
| `/registration` | Sign up                  |
| `/privacy`      | Privacy policy           |
