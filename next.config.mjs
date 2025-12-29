/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: [
      "api.coatechcoatings.com",
      "coatechcoatings.com",
      "res.cloudinary.com",
    ],
  },
  content: [
    "./app/**/*.{js,ts,jsx,tsx}",
    "./node_modules/react-pdf-flipbook-viewer/**/*.{js,ts,jsx,tsx}", // أضف ده هنا
  ],
};

export default nextConfig;
