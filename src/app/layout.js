import localFont from "next/font/local";
import "./globals.css";

const outfit = localFont({
  src: "./fonts/Outfit-Variable.woff2",
  weight: "400 700",
  variable: "--font-outfit",
  display: "swap",
});

const nohemi = localFont({
  src: [
    { path: "./fonts/Nohemi-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/Nohemi-Medium.ttf", weight: "500", style: "normal" },
    { path: "./fonts/Nohemi-SemiBold.ttf", weight: "600", style: "normal" },
    { path: "./fonts/Nohemi-Bold.ttf", weight: "700", style: "normal" },
  ],
  variable: "--font-nohemi",
  display: "swap",
});

export const metadata = {
  title: "Tech Hustle Solutions | Innovative IT Solutions. Powering Your Growth.",
  description:
    "Technology solutions, built around your business — IT & web services, custom software, mobile apps, cloud infrastructure, and dedicated technical support.",
  icons: {
    icon: "/images/favicon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${outfit.variable} ${nohemi.variable} h-full scroll-smooth antialiased`}
    >
      <body className={`${outfit.className} min-h-full bg-[#f8fafc] text-[#0b132b] font-sans`}>
        {children}
      </body>
    </html>
  );
}
