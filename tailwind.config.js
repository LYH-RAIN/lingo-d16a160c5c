/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        baidu: {
          blue: '#316ef3',
          lightBlue: '#f8f9fc',
          gray: '#999',
          darkGray: '#666'
        }
      }
    },
  },
  plugins: [],
}