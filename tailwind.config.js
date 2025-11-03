/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/**/*.{js,jsx,ts,tsx}",
    "./public/index.html",
  ],
  theme: {
    extend: {
      fontFamily: {
        delicio: ['Delicio', 'serif'],
        happyfood: ['HappyFood', 'serif'],
      },
    },
  }, // ✅ <-- comma added here
  plugins: [],
};
