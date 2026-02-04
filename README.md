# Notion Design System Clone

A beautiful Next.js application showcasing the Notion design system with extracted design tokens, colors, typography, and components.

## Features

- 🎨 **Complete Design System** - All colors, typography, spacing, and shadows from Notion
- 🧩 **Reusable Components** - Buttons, cards, and UI elements styled with Notion's design
- 📱 **Fully Responsive** - Works beautifully on all screen sizes
- ⚡ **Next.js 15** - Built with the latest Next.js App Router
- 🎯 **TypeScript** - Fully typed for better development experience
- 💨 **Tailwind CSS** - Utility-first CSS with custom Notion design tokens

## Design Tokens

The project includes:

- **Colors**: Primary, secondary, and semantic colors from Notion
- **Typography**: Font families, sizes, weights, and spacing
- **Spacing Scale**: 8px-based spacing system (4px, 8px, 16px, 24px, 32px, 64px)
- **Border Radius**: 4px, 8px, 12px, 16px
- **Shadows**: Multiple elevation levels
- **Components**: Buttons, cards, badges with Notion styling

## Getting Started

Install dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## Build for Production

```bash
npm run build
npm start
```

## Design System Structure

- `/app/globals.css` - CSS variables and design tokens
- `/design-system.json` - Complete Notion design system data
- `/app/page.tsx` - Showcase page demonstrating all components

## Tech Stack

- Next.js 15
- React 19
- TypeScript
- Tailwind CSS v4
- CSS Variables for theming

## Deploy on Vercel

The easiest way to deploy this app is using [Vercel](https://vercel.com/new):

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone)

## License

MIT

## Credits

Design tokens extracted from [Notion.com](https://notion.com)
