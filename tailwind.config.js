/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",   
    "./pages/**/*.{js,ts,jsx,tsx}",
    "./components/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors:{
        "co-red" :"#E92F3D",
        "co-blue" :"#00BEEE",
        "co-dark-blue":"#0A2347"
        
      }
    },
  },
  plugins: [],
}