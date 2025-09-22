/**
 * Class Names Utility
 * 
 * Utility functions for CSS class name manipulation, conditional styling,
 * and theme-related utilities. Similar to clsx or classnames for dynamic
 * class composition.
 */

// Class name types
export type ClassValue = 
  | string 
  | number 
  | boolean 
  | null 
  | undefined 
  | ClassValue[] 
  | Record<string, any>;

// Class name function
export function cn(...inputs: ClassValue[]): string {
  const classes: string[] = [];
  
  for (const input of inputs) {
    if (input) {
      if (typeof input === 'string') {
        classes.push(input);
      } else if (typeof input === 'number') {
        classes.push(String(input));
      } else if (Array.isArray(input)) {
        const nested = cn(...input);
        if (nested) {
          classes.push(nested);
        }
      } else if (typeof input === 'object') {
        for (const [key, value] of Object.entries(input)) {
          if (value) {
            classes.push(key);
          }
        }
      }
    }
  }
  
  return classes.join(' ');
}

// Conditional class names
export function conditionalClasses(
  baseClasses: string,
  conditionalClasses: Record<string, boolean>
): string {
  const classes = [baseClasses];
  
  Object.entries(conditionalClasses).forEach(([className, condition]) => {
    if (condition) {
      classes.push(className);
    }
  });
  
  return classes.join(' ');
}

// Variant class names
export function variantClasses(
  baseClasses: string,
  variants: Record<string, string>,
  variant: string
): string {
  const classes = [baseClasses];
  
  if (variants[variant]) {
    classes.push(variants[variant]);
  }
  
  return classes.join(' ');
}

// Size class names
export function sizeClasses(
  baseClasses: string,
  sizes: Record<string, string>,
  size: string
): string {
  const classes = [baseClasses];
  
  if (sizes[size]) {
    classes.push(sizes[size]);
  }
  
  return classes.join(' ');
}

// State class names
export function stateClasses(
  baseClasses: string,
  states: Record<string, string>,
  state: string
): string {
  const classes = [baseClasses];
  
  if (states[state]) {
    classes.push(states[state]);
  }
  
  return classes.join(' ');
}

// Color class names
export function colorClasses(
  baseClasses: string,
  colors: Record<string, string>,
  color: string
): string {
  const classes = [baseClasses];
  
  if (colors[color]) {
    classes.push(colors[color]);
  }
  
  return classes.join(' ');
}

// Responsive class names
export function responsiveClasses(
  baseClasses: string,
  responsiveClasses: Record<string, string>
): string {
  const classes = [baseClasses];
  
  Object.entries(responsiveClasses).forEach(([breakpoint, className]) => {
    if (className) {
      classes.push(`${breakpoint}:${className}`);
    }
  });
  
  return classes.join(' ');
}

// Theme-aware class names
export function themeClasses(
  baseClasses: string,
  lightClasses: string,
  darkClasses: string,
  isDark: boolean
): string {
  const classes = [baseClasses];
  
  if (isDark) {
    classes.push(darkClasses);
  } else {
    classes.push(lightClasses);
  }
  
  return classes.join(' ');
}

// Merge class names
export function mergeClasses(...classNames: (string | undefined | null)[]): string {
  return classNames.filter(Boolean).join(' ');
}

// Split class names
export function splitClasses(className: string): string[] {
  return className.split(/\s+/).filter(Boolean);
}

// Remove class names
export function removeClasses(className: string, classesToRemove: string[]): string {
  const classes = splitClasses(className);
  return classes.filter(cls => !classesToRemove.includes(cls)).join(' ');
}

// Add class names
export function addClasses(className: string, classesToAdd: string[]): string {
  const existingClasses = splitClasses(className);
  const newClasses = classesToAdd.filter(cls => !existingClasses.includes(cls));
  return [...existingClasses, ...newClasses].join(' ');
}

// Toggle class names
export function toggleClasses(
  className: string,
  classesToToggle: string[],
  condition: boolean
): string {
  if (condition) {
    return addClasses(className, classesToToggle);
  } else {
    return removeClasses(className, classesToToggle);
  }
}

// Class name builder
export class ClassNameBuilder {
  private classes: string[] = [];
  
  constructor(initialClasses?: string) {
    if (initialClasses) {
      this.classes = splitClasses(initialClasses);
    }
  }
  
  add(className: string): this {
    if (className && !this.classes.includes(className)) {
      this.classes.push(className);
    }
    return this;
  }
  
  remove(className: string): this {
    this.classes = this.classes.filter(cls => cls !== className);
    return this;
  }
  
  toggle(className: string, condition: boolean): this {
    if (condition) {
      this.add(className);
    } else {
      this.remove(className);
    }
    return this;
  }
  
  conditional(className: string, condition: boolean): this {
    return this.toggle(className, condition);
  }
  
  variant(variants: Record<string, string>, variant: string): this {
    if (variants[variant]) {
      this.add(variants[variant]);
    }
    return this;
  }
  
  size(sizes: Record<string, string>, size: string): this {
    if (sizes[size]) {
      this.add(sizes[size]);
    }
    return this;
  }
  
  state(states: Record<string, string>, state: string): this {
    if (states[state]) {
      this.add(states[state]);
    }
    return this;
  }
  
  color(colors: Record<string, string>, color: string): this {
    if (colors[color]) {
      this.add(colors[color]);
    }
    return this;
  }
  
  responsive(responsiveClasses: Record<string, string>): this {
    Object.entries(responsiveClasses).forEach(([breakpoint, className]) => {
      if (className) {
        this.add(`${breakpoint}:${className}`);
      }
    });
    return this;
  }
  
  theme(lightClasses: string, darkClasses: string, isDark: boolean): this {
    if (isDark) {
      this.add(darkClasses);
    } else {
      this.add(lightClasses);
    }
    return this;
  }
  
  build(): string {
    return this.classes.join(' ');
  }
  
  toString(): string {
    return this.build();
  }
}

// Create class name builder
export function createClassNameBuilder(initialClasses?: string): ClassNameBuilder {
  return new ClassNameBuilder(initialClasses);
}

// Class name utilities
export const classUtils = {
  // Check if class exists
  hasClass: (className: string, targetClass: string): boolean => {
    return splitClasses(className).includes(targetClass);
  },
  
  // Get classes by prefix
  getClassesByPrefix: (className: string, prefix: string): string[] => {
    return splitClasses(className).filter(cls => cls.startsWith(prefix));
  },
  
  // Get classes by suffix
  getClassesBySuffix: (className: string, suffix: string): string[] => {
    return splitClasses(className).filter(cls => cls.endsWith(suffix));
  },
  
  // Get classes by pattern
  getClassesByPattern: (className: string, pattern: RegExp): string[] => {
    return splitClasses(className).filter(cls => pattern.test(cls));
  },
  
  // Count classes
  countClasses: (className: string): number => {
    return splitClasses(className).length;
  },
  
  // Get unique classes
  getUniqueClasses: (classNames: string[]): string[] => {
    const allClasses = classNames.flatMap(splitClasses);
    return [...new Set(allClasses)];
  },
  
  // Sort classes
  sortClasses: (className: string): string => {
    return splitClasses(className).sort().join(' ');
  },
  
  // Deduplicate classes
  deduplicateClasses: (className: string): string => {
    const classes = splitClasses(className);
    return [...new Set(classes)].join(' ');
  },
};

// Tailwind-specific utilities
export const tailwindUtils = {
  // Generate responsive classes
  responsive: (classes: Record<string, string>): string => {
    const breakpoints = ['sm', 'md', 'lg', 'xl', '2xl'];
    const result: string[] = [];
    
    Object.entries(classes).forEach(([breakpoint, className]) => {
      if (breakpoints.includes(breakpoint)) {
        result.push(`${breakpoint}:${className}`);
      } else {
        result.push(className);
      }
    });
    
    return result.join(' ');
  },
  
  // Generate state classes
  states: (classes: Record<string, string>): string => {
    const states = ['hover', 'focus', 'active', 'disabled', 'group-hover', 'group-focus'];
    const result: string[] = [];
    
    Object.entries(classes).forEach(([state, className]) => {
      if (states.includes(state)) {
        result.push(`${state}:${className}`);
      } else {
        result.push(className);
      }
    });
    
    return result.join(' ');
  },
  
  // Generate dark mode classes
  darkMode: (lightClass: string, darkClass: string): string => {
    return `${lightClass} dark:${darkClass}`;
  },
  
  // Generate arbitrary value classes
  arbitrary: (property: string, value: string): string => {
    return `[${property}:${value}]`;
  },
  
  // Generate custom property classes
  customProperty: (property: string, value: string): string => {
    return `[--${property}:${value}]`;
  },
};

// CSS-in-JS utilities
export const cssUtils = {
  // Convert class names to CSS object
  toCSS: (className: string): Record<string, any> => {
    // This is a simplified implementation
    // In a real implementation, you would parse Tailwind classes
    const css: Record<string, any> = {};
    const classes = splitClasses(className);
    
    classes.forEach(cls => {
      // Basic mapping for common Tailwind classes
      if (cls.startsWith('bg-')) {
        css.backgroundColor = cls.replace('bg-', '');
      } else if (cls.startsWith('text-')) {
        css.color = cls.replace('text-', '');
      } else if (cls.startsWith('p-')) {
        css.padding = cls.replace('p-', '');
      } else if (cls.startsWith('m-')) {
        css.margin = cls.replace('m-', '');
      }
    });
    
    return css;
  },
  
  // Convert CSS object to class names
  fromCSS: (css: Record<string, any>): string => {
    // This is a simplified implementation
    // In a real implementation, you would map CSS properties to Tailwind classes
    const classes: string[] = [];
    
    Object.entries(css).forEach(([property, value]) => {
      switch (property) {
        case 'backgroundColor':
          classes.push(`bg-${value}`);
          break;
        case 'color':
          classes.push(`text-${value}`);
          break;
        case 'padding':
          classes.push(`p-${value}`);
          break;
        case 'margin':
          classes.push(`m-${value}`);
          break;
      }
    });
    
    return classes.join(' ');
  },
};

// Utilities are already exported individually above
