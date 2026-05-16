Perfect! Let me build you a **production-grade, single-token system with darkValue** for multiple theme variants (light/dark mode) from scratch.

## **Complete Production Setup**

### **1. Project Structure**

```
your-nuxt-project/
├── tokens/
│   ├── core/                    # Tier 1: Raw values (primitives)
│   │   ├── colors.json
│   │   ├── spacing.json
│   │   ├── typography.json
│   │   ├── shadows.json
│   │   └── radius.json
│   ├── semantic/                # Tier 2: Semantic tokens (with darkValue)
│   │   ├── colors.json
│   │   ├── typography.json
│   │   └── spacing.json
│   └── components/              # Tier 3: Component tokens (optional)
│       ├── button.json
│       └── card.json
├── build-tokens.js
├── style-dictionary.config.js
├── assets/
│   └── styles/
│       ├── tokens.css          # Generated
│       └── tokens-dark.css     # Generated
└── package.json
```

### **2. Install Dependencies**

```bash
npm install -D style-dictionary
```

### **3. Core Tokens (Tier 1: Primitives)**

**tokens/core/colors.json:**
```json
{
  "color": {
    "core": {
      "blue": {
        "50": { "value": "#eff6ff" },
        "100": { "value": "#dbeafe" },
        "200": { "value": "#bfdbfe" },
        "300": { "value": "#93c5fd" },
        "400": { "value": "#60a5fa" },
        "500": { "value": "#3b82f6" },
        "600": { "value": "#2563eb" },
        "700": { "value": "#1d4ed8" },
        "800": { "value": "#1e40af" },
        "900": { "value": "#1e3a8a" }
      },
      "gray": {
        "50": { "value": "#f9fafb" },
        "100": { "value": "#f3f4f6" },
        "200": { "value": "#e5e7eb" },
        "300": { "value": "#d1d5db" },
        "400": { "value": "#9ca3af" },
        "500": { "value": "#6b7280" },
        "600": { "value": "#4b5563" },
        "700": { "value": "#374151" },
        "800": { "value": "#1f2937" },
        "900": { "value": "#111827" },
        "950": { "value": "#030712" }
      },
      "green": {
        "500": { "value": "#22c55e" },
        "600": { "value": "#16a34a" }
      },
      "red": {
        "500": { "value": "#ef4444" },
        "600": { "value": "#dc2626" }
      },
      "yellow": {
        "500": { "value": "#f59e0b" },
        "600": { "value": "#d97706" }
      }
    }
  }
}
```

**tokens/core/spacing.json:**
```json
{
  "spacing": {
    "core": {
      "0": { "value": "0" },
      "1": { "value": "0.25rem" },
      "2": { "value": "0.5rem" },
      "3": { "value": "0.75rem" },
      "4": { "value": "1rem" },
      "5": { "value": "1.25rem" },
      "6": { "value": "1.5rem" },
      "8": { "value": "2rem" },
      "10": { "value": "2.5rem" },
      "12": { "value": "3rem" },
      "16": { "value": "4rem" },
      "20": { "value": "5rem" }
    }
  }
}
```

**tokens/core/typography.json:**
```json
{
  "font": {
    "family": {
      "base": { "value": "Inter, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif" },
      "mono": { "value": "'Fira Code', 'Courier New', monospace" }
    },
    "size": {
      "xs": { "value": "0.75rem" },
      "sm": { "value": "0.875rem" },
      "base": { "value": "1rem" },
      "lg": { "value": "1.125rem" },
      "xl": { "value": "1.25rem" },
      "2xl": { "value": "1.5rem" },
      "3xl": { "value": "1.875rem" },
      "4xl": { "value": "2.25rem" }
    },
    "weight": {
      "regular": { "value": "400" },
      "medium": { "value": "500" },
      "semibold": { "value": "600" },
      "bold": { "value": "700" }
    },
    "lineHeight": {
      "tight": { "value": "1.25" },
      "normal": { "value": "1.5" },
      "relaxed": { "value": "1.75" }
    }
  }
}
```

**tokens/core/radius.json:**
```json
{
  "radius": {
    "core": {
      "none": { "value": "0" },
      "sm": { "value": "0.25rem" },
      "md": { "value": "0.5rem" },
      "lg": { "value": "0.75rem" },
      "xl": { "value": "1rem" },
      "full": { "value": "9999px" }
    }
  }
}
```

**tokens/core/shadows.json:**
```json
{
  "shadow": {
    "core": {
      "sm": { "value": "0 1px 2px 0 rgba(0, 0, 0, 0.05)" },
      "md": { "value": "0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)" },
      "lg": { "value": "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)" },
      "xl": { "value": "0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)" }
    }
  }
}
```

### **4. Semantic Tokens with darkValue (Tier 2)**

**tokens/semantic/colors.json:**
```json
{
  "color": {
    "background": {
      "primary": {
        "value": "{color.core.gray.50}",
        "darkValue": "{color.core.gray.950}"
      },
      "secondary": {
        "value": "{color.core.gray.100}",
        "darkValue": "{color.core.gray.900}"
      },
      "tertiary": {
        "value": "{color.core.gray.200}",
        "darkValue": "{color.core.gray.800}"
      }
    },
    "text": {
      "primary": {
        "value": "{color.core.gray.900}",
        "darkValue": "{color.core.gray.50}"
      },
      "secondary": {
        "value": "{color.core.gray.600}",
        "darkValue": "{color.core.gray.400}"
      },
      "tertiary": {
        "value": "{color.core.gray.500}",
        "darkValue": "{color.core.gray.500}"
      }
    },
    "border": {
      "primary": {
        "value": "{color.core.gray.200}",
        "darkValue": "{color.core.gray.700}"
      },
      "secondary": {
        "value": "{color.core.gray.300}",
        "darkValue": "{color.core.gray.600}"
      }
    },
    "brand": {
      "primary": {
        "value": "{color.core.blue.500}",
        "darkValue": "{color.core.blue.400}"
      },
      "hover": {
        "value": "{color.core.blue.600}",
        "darkValue": "{color.core.blue.500}"
      }
    },
    "success": {
      "primary": {
        "value": "{color.core.green.500}",
        "darkValue": "{color.core.green.500}"
      }
    },
    "error": {
      "primary": {
        "value": "{color.core.red.500}",
        "darkValue": "{color.core.red.500}"
      }
    },
    "warning": {
      "primary": {
        "value": "{color.core.yellow.500}",
        "darkValue": "{color.core.yellow.500}"
      }
    }
  }
}
```

**tokens/semantic/spacing.json:**
```json
{
  "spacing": {
    "xs": { "value": "{spacing.core.2}" },
    "sm": { "value": "{spacing.core.4}" },
    "md": { "value": "{spacing.core.6}" },
    "lg": { "value": "{spacing.core.8}" },
    "xl": { "value": "{spacing.core.12}" },
    "2xl": { "value": "{spacing.core.16}" }
  }
}
```

**tokens/semantic/typography.json:**
```json
{
  "typography": {
    "heading": {
      "h1": {
        "fontSize": { "value": "{font.size.4xl}" },
        "fontWeight": { "value": "{font.weight.bold}" },
        "lineHeight": { "value": "{font.lineHeight.tight}" }
      },
      "h2": {
        "fontSize": { "value": "{font.size.3xl}" },
        "fontWeight": { "value": "{font.weight.bold}" },
        "lineHeight": { "value": "{font.lineHeight.tight}" }
      },
      "h3": {
        "fontSize": { "value": "{font.size.2xl}" },
        "fontWeight": { "value": "{font.weight.semibold}" },
        "lineHeight": { "value": "{font.lineHeight.tight}" }
      }
    },
    "body": {
      "default": {
        "fontSize": { "value": "{font.size.base}" },
        "fontWeight": { "value": "{font.weight.regular}" },
        "lineHeight": { "value": "{font.lineHeight.normal}" }
      },
      "small": {
        "fontSize": { "value": "{font.size.sm}" },
        "fontWeight": { "value": "{font.weight.regular}" },
        "lineHeight": { "value": "{font.lineHeight.normal}" }
      }
    }
  }
}
```

### **5. Component Tokens (Tier 3 - Optional)**

**tokens/components/button.json:**
```json
{
  "button": {
    "primary": {
      "background": {
        "value": "{color.brand.primary}",
        "darkValue": "{color.brand.primary}"
      },
      "backgroundHover": {
        "value": "{color.brand.hover}",
        "darkValue": "{color.brand.hover}"
      },
      "text": {
        "value": "#ffffff",
        "darkValue": "#ffffff"
      },
      "padding": {
        "value": "{spacing.sm} {spacing.md}"
      },
      "borderRadius": {
        "value": "{radius.core.md}"
      }
    },
    "secondary": {
      "background": {
        "value": "{color.background.secondary}",
        "darkValue": "{color.background.secondary}"
      },
      "text": {
        "value": "{color.text.primary}",
        "darkValue": "{color.text.primary}"
      },
      "border": {
        "value": "{color.border.primary}",
        "darkValue": "{color.border.primary}"
      }
    }
  }
}
```

### **6. Dark Format Wrapper**

**build-tokens.js:**
```javascript
const StyleDictionary = require('style-dictionary');

/**
 * Format wrapper that swaps 'value' with 'darkValue' for dark mode
 */
function darkFormatWrapper(formatName) {
  return function(args) {
    const dictionary = { ...args.dictionary };
    
    // Map through all tokens and swap value with darkValue
    dictionary.allTokens = dictionary.allTokens.map(token => {
      if (token.darkValue) {
        return {
          ...token,
          value: token.darkValue,
          original: {
            ...token.original,
            value: token.darkValue
          }
        };
      }
      return token;
    });
    
    // Use the original format with modified dictionary
    return StyleDictionary.formatHelpers[formatName](args);
  };
}

// Register the dark format
StyleDictionary.registerFormat({
  name: 'css/variables-dark',
  format: darkFormatWrapper('css/variables')
});

// Build light theme
const lightSD = StyleDictionary.extend({
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'assets/styles/',
      files: [
        {
          destination: 'tokens.css',
          format: 'css/variables',
          options: {
            selector: ':root',
            outputReferences: true
          }
        }
      ]
    }
  }
});

// Build dark theme
const darkSD = StyleDictionary.extend({
  source: ['tokens/**/*.json'],
  platforms: {
    css: {
      transformGroup: 'css',
      buildPath: 'assets/styles/',
      files: [
        {
          destination: 'tokens-dark.css',
          format: 'css/variables-dark',
          options: {
            selector: '.dark',
            outputReferences: true
          },
          filter: token => token.darkValue !== undefined
        }
      ]
    }
  }
});

console.log('🎨 Building design tokens...');
console.log('');

console.log('📝 Building light theme...');
lightSD.buildAllPlatforms();

console.log('');
console.log('🌙 Building dark theme...');
darkSD.buildAllPlatforms();

console.log('');
console.log('✅ Tokens built successfully!');
```

### **7. Update package.json**

```json
{
  "scripts": {
    "tokens": "node build-tokens.js",
    "dev": "npm run tokens && nuxt dev",
    "build": "npm run tokens && nuxt build",
    "tokens:watch": "nodemon --watch tokens --exec 'npm run tokens'"
  },
  "devDependencies": {
    "style-dictionary": "^4.0.0",
    "nodemon": "^3.0.0"
  }
}
```

### **8. Nuxt Configuration**

**nuxt.config.ts:**
```typescript
export default defineNuxtConfig({
  css: [
    '@/assets/styles/tokens.css',
    '@/assets/styles/tokens-dark.css',
    '@/assets/styles/main.css'
  ],
  app: {
    head: {
      script: [
        {
          innerHTML: `
            (function() {
              const theme = localStorage.getItem('vueuse-color-scheme') || 'light';
              if (theme === 'dark') {
                document.documentElement.classList.add('dark');
              }
            })();
          `,
          type: 'text/javascript',
          tagPosition: 'head'
        }
      ]
    }
  }
})
```

### **9. Theme Composable**

**composables/useTheme.ts:**
```typescript
import { useDark, useToggle } from '@vueuse/core'

export const useTheme = () => {
  const isDark = useDark({
    storageKey: 'vueuse-color-scheme',
    valueDark: 'dark',
    valueLight: 'light',
  })
  
  const toggleTheme = useToggle(isDark)
  
  return { 
    isDark, 
    toggleTheme,
    theme: computed(() => isDark.value ? 'dark' : 'light')
  }
}
```

### **10. Base Styles**

**assets/styles/main.css:**
```css
/* Reset and base styles */
*, *::before, *::after {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: var(--font-family-base);
  font-size: var(--font-size-base);
  line-height: var(--font-lineHeight-normal);
  color: var(--color-text-primary);
  background-color: var(--color-background-primary);
  transition: background-color 0.2s ease, color 0.2s ease;
}

/* Typography utilities */
h1 {
  font-size: var(--typography-heading-h1-fontSize);
  font-weight: var(--typography-heading-h1-fontWeight);
  line-height: var(--typography-heading-h1-lineHeight);
  color: var(--color-text-primary);
}

h2 {
  font-size: var(--typography-heading-h2-fontSize);
  font-weight: var(--typography-heading-h2-fontWeight);
  line-height: var(--typography-heading-h2-lineHeight);
  color: var(--color-text-primary);
}

h3 {
  font-size: var(--typography-heading-h3-fontSize);
  font-weight: var(--typography-heading-h3-fontWeight);
  line-height: var(--typography-heading-h3-lineHeight);
  color: var(--color-text-primary);
}

/* Example component styles using tokens */
.btn {
  padding: var(--button-primary-padding);
  border-radius: var(--button-primary-borderRadius);
  font-weight: var(--font-weight-medium);
  cursor: pointer;
  transition: all 0.2s ease;
  border: none;
}

.btn-primary {
  background-color: var(--button-primary-background);
  color: var(--button-primary-text);
}

.btn-primary:hover {
  background-color: var(--button-primary-backgroundHover);
}

.btn-secondary {
  background-color: var(--button-secondary-background);
  color: var(--button-secondary-text);
  border: 1px solid var(--button-secondary-border);
}

.card {
  background-color: var(--color-background-secondary);
  border: 1px solid var(--color-border-primary);
  border-radius: var(--radius-core-lg);
  padding: var(--spacing-lg);
  box-shadow: var(--shadow-core-md);
}
```

### **11. Usage Example**

**components/ThemeToggle.vue:**
```vue
<template>
  <button 
    @click="toggleTheme"
    class="theme-toggle"
  >
    {{ isDark ? '☀️ Light' : '🌙 Dark' }}
  </button>
</template>

<script setup lang="ts">
const { isDark, toggleTheme } = useTheme()
</script>

<style scoped>
.theme-toggle {
  background-color: var(--color-background-secondary);
  color: var(--color-text-primary);
  border: 1px solid var(--color-border-primary);
  padding: var(--spacing-sm) var(--spacing-md);
  border-radius: var(--radius-core-md);
  cursor: pointer;
  transition: all 0.2s ease;
}

.theme-toggle:hover {
  background-color: var(--color-background-tertiary);
}
</style>
```

**pages/index.vue:**
```vue
<template>
  <div class="container">
    <header>
      <h1>Design System Demo</h1>
      <ThemeToggle />
    </header>
    
    <main>
      <div class="card">
        <h2>Welcome</h2>
        <p>This is built with design tokens!</p>
        <button class="btn btn-primary">Primary Button</button>
        <button class="btn btn-secondary">Secondary Button</button>
      </div>
    </main>
  </div>
</template>

<style scoped>
.container {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--spacing-xl);
}

header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: var(--spacing-2xl);
}

main {
  display: flex;
  gap: var(--spacing-lg);
}

button {
  margin-right: var(--spacing-sm);
}
</style>
```

### **12. Build and Run**

```bash
# Build tokens
npm run tokens

# Start dev server
npm run dev

# Watch tokens during development
npm run tokens:watch
```

## **Expected Output**

**assets/styles/tokens.css:**
```css
:root {
  --color-background-primary: #f9fafb;
  --color-background-secondary: #f3f4f6;
  --color-text-primary: #111827;
  --color-text-secondary: #4b5563;
  --color-brand-primary: #3b82f6;
  --spacing-sm: 1rem;
  --spacing-md: 1.5rem;
  /* ... all light mode values */
}
```

**assets/styles/tokens-dark.css:**
```css
.dark {
  --color-background-primary: #030712;
  --color-background-secondary: #111827;
  --color-text-primary: #f9fafb;
  --color-text-secondary: #9ca3af;
  --color-brand-primary: #60a5fa;
  /* ... all dark mode values */
}
```

## **Key Production Benefits**

✅ **Single source of truth** - All tokens in JSON  
✅ **Type-safe** - Can generate TypeScript types  
✅ **Scalable** - Easy to add new themes (high-contrast, brand variants)  
✅ **No FOUC** - Inline script prevents flash  
✅ **Maintainable** - 3-tier architecture  
✅ **Framework-agnostic** - Pure CSS variables  

This is exactly how companies like **Shopify, GitHub, and Amazon** structure their design systems!