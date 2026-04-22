# Portfolio Customization Guide

This portfolio is now set up to be easily customizable with your own content. Follow these steps to personalize it:

## 🚀 Quick Start

1. **Edit Personal Information**: Open `constants/data.ts` and replace the placeholder content with your details
2. **Add Your Projects**: Update the `WEB_PROJECTS` and `DESIGN_PROJECTS` arrays with your actual work
3. **Customize Social Links**: Replace the social media URLs with your own profiles
4. **Run the Development Server**: `npm run dev` or `npx next dev`

## 📝 What to Customize

### Personal Information (`constants/data.ts`)
```typescript
export const PERSONAL_INFO = {
  name: "YOUR NAME", // Your full name
  title: "YOUR TITLE", // e.g., "Full Stack Developer", "UI/UX Designer"
  description: "YOUR DESCRIPTION", // A brief bio about yourself
  systemVersion: "1.0.0", // Optional version number
};
```

### Projects
Replace the template projects with your actual work:

**Web Projects:**
```typescript
{
  title: "Your Project Name",
  category: "TECHNOLOGIES USED", // e.g., "React / Next.js / TypeScript"
  description: "Brief description of what you built and its impact",
  type: "web"
}
```

**Design Projects:**
```typescript
{
  title: "Your Design Project",
  category: "DESIGN TYPE", // e.g., "BRANDING", "UI/UX", "PRINT"
  description: "Description of the design work and client/project details",
  type: "design"
}
```

### Social Links
Update the `SOCIAL_LINKS` array with your actual profiles:
```typescript
{
  name: "GITHUB",
  url: "https://github.com/YOUR_USERNAME",
  displayName: "GitHub"
}
```

## 🎨 Customization Options

### Colors and Styling
- Edit `app/globals.css` to customize colors, fonts, and animations
- The design uses Tailwind CSS classes for easy customization

### Navigation
- Modify `NAV_ITEMS` in `constants/data.ts` to change navigation labels
- Update icons by importing different ones from `lucide-react`

### Layout
- Edit components in the `components/` folder to change layouts
- Modify `app/layout.tsx` for global layout changes

## 📁 File Structure
```
myport/
├── app/
│   ├── globals.css          # Global styles
│   ├── layout.tsx           # Root layout
│   └── page.tsx            # Main page component
├── components/
│   ├── Header.tsx          # Navigation header
│   ├── ProjectCard.tsx     # Project display card
│   └── sections/
│       ├── Home.tsx        # Home section
│       └── Contact.tsx     # Contact section
└── constants/
    └── data.ts             # All customizable content
```

## 🚀 Deployment

When you're ready to deploy:

1. Build the project: `npm run build`
2. Deploy to Vercel, Netlify, or your preferred platform
3. The portfolio is optimized for static generation

## 💡 Tips

- Keep project descriptions concise but impactful
- Use consistent formatting for technologies/categories
- Test your links to ensure they work
- Consider adding images or screenshots to your projects (future enhancement)

Happy customizing! 🎉
