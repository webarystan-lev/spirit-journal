# Development Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18.17 or later
- npm or yarn
- Git

### Installation

```bash
# Clone the repository
git clone https://github.com/webarystan-lev/spirit-journal.git
cd spirit-journal

# Install dependencies
npm install

# Or with yarn
yarn install
```

### Development Server

```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

### Build

```bash
npm run build
# or
yarn build
```

### Lint

```bash
npm run lint
# or
yarn lint
```

## 📁 Project Structure

```
spirit-journal/
├── app/                   # Next.js App Router
│   ├── layout.tsx        # Root layout
│   ├── page.tsx          # Home page
│   ├── blog/             # Blog pages
│   └── ...
├── components/           # React components
├── layouts/              # Page layouts
├── data/                 # Static data
├── public/               # Static assets
├── styles/               # CSS styles
└── package.json          # Project configuration
```

## 🛠️ Tech Stack

- **Framework**: Next.js 15.5.12
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Content**: Contentlayer (MDX)
- **UI Library**: Headless UI
- **Theming**: next-themes

## 🔧 Configuration

### Environment Variables

Create a `.env.local` file for development:

```bash
cp .env.example .env.local
```

### Site Metadata

Edit `data/siteMetadata.js` to customize your site information.

### Authors

Add author profiles in `data/authors/` directory.

## 📝 Content Management

### Adding a Blog Post

1. Create a new MDX file in `data/blog/`
2. Add frontmatter with required fields
3. Write your content in Markdown + JSX

### Frontmatter Example

```mdx
---
title: 'My New Post'
date: '2024-01-01'
tags: ['nextjs', 'react']
draft: false
summary: 'A brief description'
authors: ['default']
---

# My New Post

Content here...
```

## 🎨 Customization

### Theming

Edit `tailwind.config.js` and `css/tailwind.css` for theme customization.

### Components

Modify components in `components/` directory to change UI elements.

### Layouts

Customize page layouts in `layouts/` directory.

## 🚀 Deployment

### Vercel (Recommended)

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Other Platforms

- Netlify
- GitHub Pages (with static export)
- Any Node.js hosting

## ⚡ Performance Tips

- Use `next/image` for optimized images
- Enable caching for API routes
- Use static generation where possible
- Minimize client-side JavaScript

## 🐛 Troubleshooting

### Common Issues

1. **Hydration Errors**: Use `suppressHydrationWarning` on elements that differ between server and client
2. **Build Errors**: Run `npm install` to ensure all dependencies are installed
3. **Type Errors**: Check TypeScript configuration and type definitions

### Debug Mode

```bash
npm run dev -- --debug
```

## 📚 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [Contentlayer Documentation](https://www.contentlayer.dev/docs)

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details.
