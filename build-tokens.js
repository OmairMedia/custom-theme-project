const StyleDictionary = require("style-dictionary");

/**
 * Format wrapper that swaps 'value' with 'darkValue' for dark mode
 */
function darkFormatWrapper(formatName) {
  return function (args) {
    const dictionary = { ...args.dictionary };

    // Map through all tokens and swap value with darkValue
    dictionary.allTokens = dictionary.allTokens.map((token) => {
      if (token.darkValue) {
        return {
          ...token,
          value: token.darkValue,
          original: {
            ...token.original,
            value: token.darkValue,
          },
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
  name: "css/variables-dark",
  format: darkFormatWrapper("css/variables"),
});

// Build light theme
const lightSD = StyleDictionary.extend({
  source: ["tokens/**/*.json"],
  platforms: {
    css: {
      transformGroup: "css",
      buildPath: "app/assets/css/",
      files: [
        {
          destination: "tokens.css",
          format: "css/variables",
          options: {
            selector: ":root",
            outputReferences: true,
          },
        },
      ],
    },
  },
});

// Build dark theme
const darkSD = StyleDictionary.extend({
  source: ["tokens/**/*.json"],
  platforms: {
    css: {
      transformGroup: "css",
      buildPath: "app/assets/css/",
      files: [
        {
          destination: "tokens-dark.css",
          format: "css/variables-dark",
          options: {
            selector: ".dark",
            outputReferences: true,
          },
          filter: (token) => token.darkValue !== undefined,
        },
      ],
    },
  },
});

console.log("🎨 Building design tokens...");
console.log("");

console.log("📝 Building light theme...");
lightSD.buildAllPlatforms();

console.log("");
console.log("🌙 Building dark theme...");
darkSD.buildAllPlatforms();

console.log("");
console.log("✅ Tokens built successfully!");
