/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Pakget brand palette — blue icons/accents match the Android app UI
        primary: '#07111F', // deep navy background
        accent: '#2F80FF', // app blue
        card: '#0F1A2C', // elevated dark navy surface
        cta: '#3B9EFF', // bright CTA blue
        'cta-icon': '#1E6FFF', // saturated icon blue
      },
    },
  },
  plugins: [],
}
