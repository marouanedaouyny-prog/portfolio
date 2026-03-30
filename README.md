# Portfolio

A modern, responsive portfolio website built with Next.js, React, and Tailwind CSS.

## Features

- **Hero Section** - Eye-catching gradient background with call-to-action buttons
- **About Section** - Personal bio with animated statistics
- **Projects Section** - Grid layout showcasing featured work
- **Skills Section** - Technology tags with hover effects
- **Contact Section** - Professional contact form with social links
- **Responsive Design** - Optimized for all screen sizes

## Tech Stack

- **Framework**: [Next.js 14](https://nextjs.org/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **Font**: Inter (Google Fonts)

## Getting Started

### Prerequisites

- Node.js 18.x or later
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Run the development server:
```bash
npm run dev
```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production

```bash
npm run build
```

The static files will be generated in the `dist` folder.

## Project Structure

```
├── app/
│   ├── globals.css       # Global styles
│   ├── layout.tsx        # Root layout
│   └── page.tsx          # Home page
├── components/
│   ├── Navbar.tsx        # Navigation bar
│   ├── Hero.tsx          # Hero section
│   ├── About.tsx         # About section
│   ├── Projects.tsx      # Projects grid
│   ├── Skills.tsx        # Skills tags
│   ├── Contact.tsx       # Contact section
│   └── Footer.tsx        # Footer
├── tailwind.config.ts    # Tailwind configuration
└── next.config.js        # Next.js configuration
```

## Customization

1. Update the content in each component to match your personal information
2. Replace emoji icons with actual images or SVG icons
3. Modify colors in `tailwind.config.ts` to match your brand
4. Add your actual project details in `Projects.tsx`

## License

MIT
