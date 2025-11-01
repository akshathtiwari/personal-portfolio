# Portfolio - Software Engineer - Machine Learning & LLMs

A modern, SEO-friendly portfolio website built with Next.js, TypeScript, and Tailwind CSS.

## Features

- **About Page**: Personal introduction, skills, and contact information
- **Resume Page**: Professional experience, education, and downloadable resume
- **Projects Page**: Showcase of ML and LLM projects with individual project pages
- **Blog Page**: Articles about Machine Learning, Large Language Models, and Software Engineering
- **SEO Optimized**: Meta tags, sitemap, robots.txt, and structured data (Schema.org)

## Requirements

- Node.js >= 20.9.0
- npm or yarn

## Getting Started

### Using nvm (Recommended)

If you have nvm (Node Version Manager) installed, the project includes a `.nvmrc` file. Simply run:

```bash
nvm use
```

Or install and use Node 20 automatically:

```bash
nvm install
nvm use
```

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Project Structure

```
portfolio/
├── app/
│   ├── layout.tsx          # Root layout with Navigation, Footer, SEO
│   ├── page.tsx            # Home/About page
│   ├── resume/
│   │   └── page.tsx        # Resume page
│   ├── projects/
│   │   ├── page.tsx        # Projects listing
│   │   └── [slug]/
│   │       └── page.tsx    # Individual project pages
│   ├── blog/
│   │   ├── page.tsx        # Blog listing
│   │   └── [slug]/
│   │       └── page.tsx   # Individual blog posts
│   ├── sitemap.ts          # Dynamic sitemap generation
│   └── robots.ts           # SEO robots configuration
├── components/
│   ├── Navigation.tsx      # Header navigation
│   ├── Footer.tsx          # Footer with social links
│   ├── ProjectCard.tsx     # Project card component
│   └── BlogCard.tsx        # Blog post card component
├── data/
│   ├── projects.ts         # Projects data structure
│   └── blog.ts             # Blog posts data structure
└── public/
    ├── resume.pdf          # Resume PDF (add your own)
    └── images/             # Image assets
```

## Customization

### Update Content

1. **About Page**: Edit `app/page.tsx` to update your personal information and skills
2. **Resume**: Edit `app/resume/page.tsx` to update your experience and education
3. **Projects**: Edit `data/projects.ts` to add or modify your projects
4. **Blog Posts**: Edit `data/blog.ts` to add or modify your blog posts
5. **Contact Info**: Update email and social links in `app/page.tsx` and `components/Footer.tsx`

### SEO Configuration

Update the base URL in:
- `app/sitemap.ts` (replace `https://portfolio.example.com`)
- `app/layout.tsx` (update Open Graph URL)
- `app/robots.ts` (update sitemap URL)

### Styling

The project uses Tailwind CSS. Customize colors and styles in:
- `app/globals.css` for global styles
- Component files for component-specific styles

## Build for Production

```bash
npm run build
npm start
```

## Learn More

To learn more about Next.js:

- [Next.js Documentation](https://nextjs.org/docs)
- [Learn Next.js](https://nextjs.org/learn)

## Deploy

The easiest way to deploy is using [Vercel Platform](https://vercel.com/new):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/vercel/next.js/tree/canary/examples/hello-world)
