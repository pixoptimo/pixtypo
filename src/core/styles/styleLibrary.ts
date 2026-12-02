import { SemanticTypographyStyle } from "../../shared/types/semanticStyle";

export const V1_TYPOGRAPHY_STYLES: SemanticTypographyStyle[] = [
  // ─── 01 CANDY POP ⭐ ───
  {
    id: "candy-pop",
    index: "01",
    name: "Candy Pop",
    tagline: "Cute, colorful, soft typography",
    mainLook: "Cute, colorful, soft",
    difficulty: "Easy",
    starred: true,
    typography: {
      fontFamily: "Rounded (e.g. Poppins)",
      weight: 700,
      letterSpacing: -1,
      lineHeight: 100,
    },
    appearance: {
      fillType: "gradient",
      gradientAngle: 135,
      colors: ["#FF9ECF", "#AFA2FF", "#8FE8FF"],
      colorStops: [0, 50, 100],
      stroke: {
        enabled: true,
        width: 2,
        color: "#FFFFFF",
        opacity: 0.7,
      },
    },
    material: {
      gloss: 0.55,
      transparency: 1.0,
    },
    depth: {
      depth: 0.25,
      softness: 0.7,
    },
    texture: {
      type: "noise",
      noise: 0.04,
      amount: 0.1,
    },
    figmaSpecs: {
      innerShadows: [
        {
          x: 0,
          y: 3,
          blur: 5,
          spread: 0,
          color: "#FFFFFF",
          opacity: 0.35,
        },
      ],
      dropShadows: [
        {
          x: 0,
          y: 6,
          blur: 12,
          spread: 0,
          color: "#7C5C9E",
          opacity: 0.25,
        },
      ],
    },
  },

  // ─── 02 JELLY ⭐ ───
  {
    id: "jelly",
    index: "02",
    name: "Jelly",
    tagline: "Translucent, glossy jelly text",
    mainLook: "Translucent, glossy",
    difficulty: "Medium",
    starred: true,
    typography: {
      fontFamily: "Rounded (e.g. Nunito)",
      weight: 750,
      letterSpacing: -2,
      lineHeight: 100,
    },
    appearance: {
      fillType: "gradient",
      gradientAngle: 180,
      colors: ["#FFFFFF", "#B9E8FF", "#8CA8FF"],
      colorStops: [0, 45, 100],
      opacity: 0.7,
      stroke: {
        enabled: true,
        width: 1,
        color: "#FFFFFF",
        opacity: 0.8,
      },
    },
    material: {
      glass: 0.75,
      gloss: 0.85,
      transparency: 0.45,
      refraction: 0.45,
      dispersion: 0.18,
      frost: 0.08,
      lightAngle: 135,
      lightIntensity: 0.55,
    },
    depth: {
      depth: 0.4,
      shadow: 0.2,
    },
    texture: {
      type: "noise",
      noise: 0.02,
    },
    figmaSpecs: {
      innerShadows: [
        {
          x: 0,
          y: 3,
          blur: 7,
          color: "#5577CC",
          opacity: 0.25,
        },
      ],
      dropShadows: [
        {
          x: 0,
          y: 8,
          blur: 18,
          color: "#536A9E",
          opacity: 0.2,
        },
      ],
    },
  },

  // ─── 03 PUFFY ⭐ ───
  {
    id: "puffy",
    index: "03",
    name: "Puffy",
    tagline: "Inflated 3D typography",
    mainLook: "Inflated 3D",
    difficulty: "Medium",
    starred: true,
    typography: {
      fontFamily: "Rounded (e.g. Fredoka)",
      weight: 800,
      letterSpacing: -3,
      lineHeight: 95,
    },
    appearance: {
      fillType: "gradient",
      gradientAngle: 135,
      colors: ["#FFFFFF", "#FFD0E5", "#FF9FC8"],
      colorStops: [0, 50, 100],
      stroke: {
        enabled: true,
        width: 2,
        color: "#FFFFFF",
        opacity: 0.65,
      },
    },
    depth: {
      inflation: 0.8,
      softness: 0.8,
      depth: 0.45,
    },
    texture: {
      type: "noise",
      noise: 0.02,
    },
    figmaSpecs: {
      innerShadows: [
        {
          x: 0,
          y: 5,
          blur: 9,
          color: "#D65C91",
          opacity: 0.3,
        },
      ],
      dropShadows: [
        {
          x: 0,
          y: 9,
          blur: 14,
          color: "#A74672",
          opacity: 0.25,
        },
      ],
    },
  },

  // ─── 04 STICKER ───
  {
    id: "sticker",
    index: "04",
    name: "Sticker",
    tagline: "Bold sticker style typography",
    mainLook: "Bold sticker text",
    difficulty: "Easy",
    starred: false,
    typography: {
      fontFamily: "Bold (e.g. Montserrat)",
      weight: 800,
      letterSpacing: -1,
    },
    appearance: {
      fillType: "solid",
      colors: ["#FF5C8A"],
      stroke: {
        enabled: true,
        width: 6,
        color: "#FFFFFF",
        opacity: 1.0,
      },
    },
    depth: {
      depth: 0.65,
      softness: 0.15,
    },
    texture: {
      type: "noise",
      noise: 0.03,
    },
    figmaSpecs: {
      dropShadows: [
        {
          x: 5,
          y: 7,
          blur: 0,
          spread: 0,
          color: "#171717",
          opacity: 0.9,
        },
        {
          x: 0,
          y: 10,
          blur: 18,
          color: "#000000",
          opacity: 0.18,
        },
      ],
    },
  },

  // ─── 05 SOFT GLASS ⭐ ───
  {
    id: "soft-glass",
    index: "05",
    name: "Soft Glass",
    tagline: "Frosted glass typography",
    mainLook: "Frosted glass",
    difficulty: "Medium",
    starred: true,
    typography: {
      fontFamily: "Regular/Bold (e.g. Inter)",
      weight: 700,
      letterSpacing: -1,
    },
    appearance: {
      fillType: "gradient",
      gradientAngle: 135,
      colors: ["#FFFFFF", "#DDEBFF", "#BFD4FF"],
      colorStops: [0, 30, 100],
      opacity: 0.55,
      stroke: {
        enabled: true,
        width: 1,
        color: "#FFFFFF",
        opacity: 0.85,
      },
    },
    material: {
      glass: 0.7,
      gloss: 0.7,
      transparency: 0.65,
      refraction: 0.25,
      dispersion: 0.08,
      frost: 0.25,
      lightAngle: 135,
      lightIntensity: 0.45,
    },
    depth: {
      softness: 0.8,
    },
    figmaSpecs: {
      backgroundBlur: 12,
      innerShadows: [
        {
          x: 0,
          y: 2,
          blur: 4,
          color: "#FFFFFF",
          opacity: 0.5,
        },
      ],
      dropShadows: [
        {
          x: 0,
          y: 8,
          blur: 20,
          color: "#000000",
          opacity: 0.15,
        },
      ],
    },
  },

  // ─── 06 NEON GLOW ───
  {
    id: "neon-glow",
    index: "06",
    name: "Neon Glow",
    tagline: "Bright glowing neon text",
    mainLook: "Bright glowing text",
    difficulty: "Easy",
    starred: false,
    typography: {
      fontFamily: "Bold/Condensed (e.g. Bebas)",
      weight: 700,
      letterSpacing: 0,
    },
    appearance: {
      fillType: "solid",
      colors: ["#FFFFFF"],
      stroke: {
        enabled: true,
        width: 1,
        color: "#6CFFFF",
        opacity: 1.0,
      },
    },
    depth: {
      depth: 0.15,
    },
    texture: {
      type: "noise",
      noise: 0.02,
    },
    figmaSpecs: {
      dropShadows: [
        {
          x: 0,
          y: 0,
          blur: 8,
          color: "#00FFFF",
          opacity: 0.9,
        },
        {
          x: 0,
          y: 0,
          blur: 25,
          color: "#00D9FF",
          opacity: 0.6,
        },
        {
          x: 0,
          y: 0,
          blur: 50,
          color: "#0077FF",
          opacity: 0.35,
        },
      ],
    },
  },

  // ─── 07 CHROME ⭐ ───
  {
    id: "chrome",
    index: "07",
    name: "Chrome",
    tagline: "Metallic 3D typography",
    mainLook: "Metallic 3D",
    difficulty: "Medium",
    starred: true,
    typography: {
      fontFamily: "Display (e.g. Orbitron)",
      weight: 750,
      letterSpacing: -2,
    },
    appearance: {
      fillType: "gradient",
      gradientAngle: 180,
      colors: ["#FFFFFF", "#777777", "#F8F8F8", "#4A4A4A", "#D8D8D8", "#FFFFFF"],
      colorStops: [0, 20, 38, 55, 72, 100],
      stroke: {
        enabled: true,
        width: 1,
        color: "#FFFFFF",
        opacity: 0.9,
      },
    },
    material: {
      gloss: 0.95,
      roughness: 0.18,
    },
    depth: {
      depth: 0.6,
    },
    figmaSpecs: {
      innerShadows: [
        {
          x: 0,
          y: 4,
          blur: 5,
          color: "#222222",
          opacity: 0.45,
        },
      ],
      dropShadows: [
        {
          x: 0,
          y: 7,
          blur: 12,
          color: "#000000",
          opacity: 0.3,
        },
      ],
    },
  },

  // ─── 08 HOLOGRAPHIC ⭐ ───
  {
    id: "holographic",
    index: "08",
    name: "Holographic",
    tagline: "Rainbow reflective typography",
    mainLook: "Rainbow/refraction",
    difficulty: "Advanced",
    starred: true,
    typography: {
      fontFamily: "Display (e.g. Space Grotesk)",
      weight: 700,
      letterSpacing: -1,
    },
    appearance: {
      fillType: "gradient",
      gradientAngle: 135,
      colors: ["#FF6EC7", "#9B7CFF", "#5CE1FF", "#7CFFB2", "#FFE36E"],
      colorStops: [0, 25, 50, 75, 100],
      stroke: {
        enabled: true,
        width: 1,
        color: "#FFFFFF",
        opacity: 0.8,
      },
    },
    material: {
      gloss: 0.9,
      dispersion: 0.35,
      refraction: 0.35,
    },
    texture: {
      type: "noise",
      noise: 0.05,
    },
    figmaSpecs: {
      innerShadows: [
        {
          x: 0,
          y: 3,
          blur: 6,
          color: "#FFFFFF",
          opacity: 0.45,
        },
      ],
      dropShadows: [
        {
          x: 0,
          y: 0,
          blur: 10,
          color: "#FF6EC7",
          opacity: 0.35,
        },
        {
          x: 0,
          y: 0,
          blur: 14,
          color: "#5CE1FF",
          opacity: 0.35,
        },
        {
          x: 0,
          y: 6,
          blur: 20,
          color: "#9B7CFF",
          opacity: 0.3,
        },
      ],
    },
  },

  // ─── 09 EMBOSS ───
  {
    id: "emboss",
    index: "09",
    name: "Emboss",
    tagline: "Premium raised typography",
    mainLook: "Premium raised text",
    difficulty: "Easy",
    starred: false,
    typography: {
      fontFamily: "Serif/Sans (e.g. Playfair)",
      weight: 700,
      letterSpacing: -0.5,
    },
    appearance: {
      fillType: "solid",
      colors: ["#D9D9D9"],
    },
    depth: {
      depth: 0.65,
      softness: 0.45,
    },
    texture: {
      type: "noise",
      noise: 0.015,
      amount: 0.05,
    },
    figmaSpecs: {
      innerShadows: [
        {
          x: 2,
          y: 3,
          blur: 5,
          color: "#707070",
          opacity: 0.35,
        },
        {
          x: -2,
          y: -2,
          blur: 4,
          color: "#FFFFFF",
          opacity: 0.8,
        },
      ],
      dropShadows: [
        {
          x: 2,
          y: 4,
          blur: 5,
          color: "#777777",
          opacity: 0.2,
        },
      ],
    },
  },

  // ─── 10 PAPER PRINT ───
  {
    id: "paper-print",
    index: "10",
    name: "Paper Print",
    tagline: "Printed ink / editorial style",
    mainLook: "Editorial/printed",
    difficulty: "Easy",
    starred: false,
    typography: {
      fontFamily: "Serif (e.g. Playfair)",
      weight: 700,
      letterSpacing: -0.5,
    },
    appearance: {
      fillType: "solid",
      colors: ["#171717"],
    },
    texture: {
      type: "paper",
      amount: 0.35,
      scale: 0.7,
      noise: 0.08,
    },
    figmaSpecs: {
      dropShadows: [
        {
          x: 1,
          y: 1,
          blur: 1,
          color: "#000000",
          opacity: 0.18,
        },
      ],
    },
  },

  // ─── 11 GLITCH ───
  {
    id: "glitch",
    index: "11",
    name: "Glitch",
    tagline: "Digital distorted typography",
    mainLook: "Digital distortion",
    difficulty: "Advanced",
    starred: false,
    typography: {
      fontFamily: "Condensed (e.g. Space Grotesk)",
      weight: 700,
      letterSpacing: -1,
    },
    appearance: {
      fillType: "solid",
      colors: ["#FFFFFF"],
    },
    distortion: {
      type: "glitch",
      rgbSplit: 0.65,
      amount: 0.35,
      frequency: 0.45,
    },
    texture: {
      type: "noise",
      noise: 0.1,
    },
    figmaSpecs: {
      dropShadows: [
        {
          x: -3,
          y: 0,
          blur: 0,
          color: "#FF003C",
          opacity: 0.75,
        },
        {
          x: 3,
          y: 0,
          blur: 0,
          color: "#00E5FF",
          opacity: 0.75,
        },
        {
          x: 0,
          y: 4,
          blur: 8,
          color: "#000000",
          opacity: 0.3,
        },
      ],
    },
  },

  // ─── 12 LIQUID MELT ⭐ ───
  {
    id: "liquid-melt",
    index: "12",
    name: "Liquid Melt",
    tagline: "Gooey liquid distorted text",
    mainLook: "Gooey/liquid",
    difficulty: "Advanced",
    starred: true,
    typography: {
      fontFamily: "Rounded (e.g. Baloo)",
      weight: 800,
      letterSpacing: -4,
    },
    appearance: {
      fillType: "gradient",
      gradientAngle: 135,
      colors: ["#7C5CFF", "#FF62C7", "#FF8E6E"],
      colorStops: [0, 50, 100],
      stroke: {
        enabled: true,
        width: 1.5,
        color: "#FFA3E0",
        opacity: 0.6,
      },
    },
    material: {
      glass: 0.2,
      refraction: 0.15,
      dispersion: 0.08,
    },
    distortion: {
      type: "melt",
      amount: 0.35,
      frequency: 0.25,
    },
    depth: {
      softness: 0.75,
    },
    figmaSpecs: {
      innerShadows: [
        {
          x: 0,
          y: 4,
          blur: 6,
          color: "#FFFFFF",
          opacity: 0.45,
        },
      ],
      dropShadows: [
        {
          x: 0,
          y: 8,
          blur: 20,
          color: "#7C5CFF",
          opacity: 0.2,
        },
      ],
    },
  },
];
