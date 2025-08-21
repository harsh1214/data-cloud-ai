// /** @type {import('tailwindcss').Config} */
tailwind.config = {
  content: ["./**/*.{html,js}",
  "./../pages/**/*.{html.js}",
  "./../**/*.{html,js}",
  "./*.{html,js}"
],
  theme: {
    screens: {
      sm: '576px',
      md: '768px',
      lg: '992px',
      xlg: '1200px',
      xl: '1440px',
      xxl: '1600px',
      xxxl: '1920px',
  },
  fontFamily: {
      sans: ['Gilroy', 'sans-serif'],
      serif: ['Texta', 'serif'],
  },
    extend: {
      colors: {
        gsBlue: "#0798ff",
        gsLightBlue: "#49D3F2",
        gsDarkBlue: "#093A6B",
        gsGreen: "#7DBF3B",
        gsYellow: "#F2E30F",
        gsDarkYellow: "#C6D93B",
        blueNeon: '#00ffff',
        lightBlue: '#29c2f2',
        lightNeonBlue: '#0dd4ea',
        neon: '#4aeaed',
        neonPurple: '#9124ff',
        berry: '#ff3d6a',
        themeYellow: '#e3f207',
      },
    },
  },
  plugins: [],
}

