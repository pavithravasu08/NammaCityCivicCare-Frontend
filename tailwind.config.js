/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        forest: "#153D32",
        emerald: "#187B55",
        mint: "#DCEFE5",
        canvas: "#F7F9F7",
      },
    },
  },
  plugins: [],
};

