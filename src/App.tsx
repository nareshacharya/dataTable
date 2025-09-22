import React from 'react';
import { IngredientTableDemo } from './views/IngredientTableDemo';
import { ThemeProvider } from './controllers/useTheme';

const App: React.FC = () => {
  return (
    <ThemeProvider defaultVariant="light" enableSystemTheme={true} enablePersistence={true}>
      <div className="min-h-screen bg-gray-50">
        <div className="container mx-auto px-4 py-8">
          <header className="mb-8">
            <h1 className="text-3xl font-bold text-gray-900">
              Data Table Component
            </h1>
            <p className="mt-2 text-gray-600">
              A powerful data table component built with React 17.x and TanStack Table v8
            </p>
          </header>
          
          <main>
            <IngredientTableDemo />
          </main>
        </div>
      </div>
    </ThemeProvider>
  );
};

export default App;
