# Frontend Styling Guide

## Color Palette

The application uses a dark space-themed color scheme defined in Tailwind config.

### Primary Colors
- **Cosmic Purple**: `#7c3aed` - Primary brand color
- **Cosmic Cyan**: `#06b6d4` - Accent and highlights
- **Cosmic Blue**: `#0ea5e9` - Secondary accent
- **Cosmic Pink**: `#ec4899` - Tertiary accent

### Background Colors
- **Space 900**: `#0f172a` - Dark background
- **Space 950**: `#020617` - Darkest background
- **Space 800**: `#1e293b` - Card backgrounds

### Status Colors
- **Green-400**: Safe/Low Risk
- **Yellow-400**: Medium Risk
- **Orange-400**: High Risk
- **Red-400**: Critical Risk

## Typography

- **Headings**: Bold (weight 700)
- **Subheadings**: Semibold (weight 600)
- **Body**: Regular (weight 400)
- **Labels**: Medium (weight 500)

## Spacing

All padding/margins follow Tailwind's spacing scale:
- Small: 2-4px (space-1, space-2)
- Medium: 8-16px (space-3, space-4)
- Large: 24-32px (space-6, space-8)

## Shadows

- Card hover: `shadow-lg shadow-cosmic-purple/20`
- Buttons: `hover:shadow-lg hover:shadow-cosmic-purple`

## Transitions

All interactive elements use `transition duration-200` for smooth animations.

## Responsive Design

Mobile-first approach with breakpoints:
- Mobile: Default (< 640px)
- Tablet: `md:` (768px)
- Desktop: `lg:` (1024px)
- Large: `xl:` (1280px)

## Component Patterns

### Cards
```jsx
<div className="bg-space-900 bg-opacity-50 border border-cosmic-purple border-opacity-30 rounded-lg p-6">
```

### Buttons
```jsx
<button className="px-4 py-2 bg-cosmic-purple hover:bg-cosmic-cyan text-white rounded-lg font-semibold transition">
```

### Input Fields
```jsx
<input className="px-4 py-2 bg-space-800 border border-cosmic-purple border-opacity-30 rounded-lg text-white focus:outline-none focus:border-cosmic-cyan transition" />
```

### Links
```jsx
<a className="text-cosmic-cyan hover:text-cosmic-purple transition">
```

## Animation Classes

- Pulse: `animate-pulse` - Attention seekers (badges, alerts)
- Spin: `animate-spin` - Loading indicators
- Bounce: `animate-bounce` - Notifications
- Glow: `animate-glow` - Custom glowing text effect

## Responsive Utilities

- Flex container: `flex gap-4 flex-col md:flex-row`
- Grid: `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4`
- Padding: `px-4 py-8 md:px-6 lg:px-8`

## Dark Mode

The application is dark-mode by default. All colors should maintain sufficient contrast:
- Text on background: WCAG AA compliant (4.5:1 minimum)
- Interactive elements clearly defined with hover states
