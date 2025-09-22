# Data Table Component

A powerful, feature-rich data table component built with React 17.x, TypeScript, and TanStack Table v8. This component is designed for integration with Pega Constellation and follows modern development practices with a clean MVC architecture.

## 🚀 Features

- **React 17.x** with TypeScript for type safety
- **TanStack Table v8** for advanced table functionality
- **Tailwind CSS** for responsive, utility-first styling
- **ESLint** with Pega-specific rules for code quality
- **MVC Architecture** for clean separation of concerns
- **Virtualization** support for large datasets
- **Responsive Design** with mobile-first approach
- **Accessibility** compliant with WCAG guidelines

## 📁 Project Structure

```
src/
├── components/          # Reusable UI components
├── controllers/         # Business logic and state management
├── models/             # Data models and interfaces
├── views/              # Presentation components
├── utils/              # Utility functions and helpers
├── types/              # TypeScript type definitions
└── styles/             # Global styles and CSS
```

## 🛠️ Development Setup

### Prerequisites

- Node.js 16.x or higher
- npm or yarn package manager

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd dataTable
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Copy environment variables:
   ```bash
   cp env.example .env
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`.

## 📜 Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run type-check` - Run TypeScript type checking

## 🏗️ Build Configuration

### Vite Configuration

The project uses Vite for fast development and optimized builds:

- **React Plugin**: Enables JSX and React Fast Refresh
- **TypeScript Support**: Full TypeScript integration
- **Path Aliases**: Clean imports with `@/` prefix
- **Code Splitting**: Automatic vendor and feature chunking

### TypeScript Configuration

- **Strict Mode**: Enabled for maximum type safety
- **Path Mapping**: Configured for MVC structure
- **React 17.x**: Optimized for React 17 compatibility

### ESLint Configuration

Configured with Pega-specific rules and plugins:

- `@typescript-eslint` - TypeScript-specific rules
- `eslint-plugin-react` - React best practices
- `eslint-plugin-jsx-a11y` - Accessibility rules
- `eslint-plugin-sonarjs` - Code quality rules
- `eslint-plugin-prettier` - Code formatting

## 🎨 Styling

### Tailwind CSS

The project uses Tailwind CSS with custom configuration:

- **Custom Colors**: Primary, secondary, success, warning, error palettes
- **Responsive Breakpoints**: Mobile-first design system
- **Custom Components**: Pre-built component classes
- **Design Tokens**: Consistent spacing and typography

### CSS Architecture

- **Base Layer**: Global styles and resets
- **Components Layer**: Reusable component styles
- **Utilities Layer**: Utility classes and helpers

## 🔧 Configuration

### Environment Variables

Copy `env.example` to `.env` and configure:

- `VITE_APP_NAME` - Application name
- `VITE_API_BASE_URL` - API endpoint
- `VITE_PEGA_CONSTELLATION_URL` - Pega integration URL
- `VITE_DEFAULT_PAGE_SIZE` - Default table page size

### Theme Configuration

The component supports theming through CSS custom properties:

- Light/Dark mode support
- Custom color schemes
- Responsive design tokens

## 📦 Dependencies

### Core Dependencies

- **React 17.x** - UI library
- **TanStack Table v8** - Table functionality
- **TanStack React Virtual** - Virtualization

### Development Dependencies

- **Vite** - Build tool and dev server
- **TypeScript** - Type system
- **ESLint** - Code linting
- **Prettier** - Code formatting
- **Tailwind CSS** - Styling framework

## 🚀 Deployment

### Production Build

```bash
npm run build
```

The built files will be in the `dist/` directory, ready for deployment.

### Pega Constellation Integration

The component is designed for easy integration with Pega Constellation:

1. Build the component: `npm run build`
2. Copy the `dist/` folder to your Pega application
3. Configure the environment variables
4. Import and use the component in your Pega application

## 🤝 Contributing

1. Follow the established MVC architecture
2. Write TypeScript with strict typing
3. Follow ESLint rules and Prettier formatting
4. Add tests for new functionality
5. Update documentation as needed

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:

- Check the documentation
- Review the code examples
- Open an issue for bugs or feature requests

---

Built with ❤️ for Pega Constellation
