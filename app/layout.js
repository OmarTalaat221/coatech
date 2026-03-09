import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "./../components/shared/Header";
import CoatechFooter from "../components/shared/Footer";
import SidebarWithToggle from "../components/shared/SidebarWithToggle";
import AiButton from "../components/shared/AiButton";
import ReduxProvider from "@/components/ReduxProvider/ReduxProvider";
import Script from "next/script";
import QuoteButton from "../components/shared/CartBtn";
import CartButton from "../components/shared/CartBtn";
import { ToastContainer } from "react-toastify";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata = {
  title: "Coatech Coatings",
  description:
    "Delivering Innovative Coating Solutions with Precision and Excellence",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link
          rel="icon"
          // href="https://api.coatechcoatings.com/wp-content/uploads/2025/01/11.png"
        />

        {/* Google Tag Manager */}
        {/* Google Tag Manager */}
        <Script
          id="gtm-script"
          strategy="afterInteractive"
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-5S45STMW');`,
          }}
        />
        {/* <script async src="https://www.googletagmanager.com/gtag/js?id=G-FSH4Z2EMY4"></script> */}
        {/* Google Analytics */}

        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-0L613E5DH3"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-0L613E5DH3');
          `}
        </Script>
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-5S45STMW"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>

        <Header />
        <ReduxProvider>
          <SidebarWithToggle />
          {children}
          <AiButton />
          {/* <QuoteButton /> */}
          <CartButton />
        </ReduxProvider>
        <CoatechFooter />
        <ToastContainer />
      </body>
    </html>
  );
}
