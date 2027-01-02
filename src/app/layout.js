import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import GoToTopButton from "@/components/GoToTopButton";
import LiveUpdateListener from "@/components/LiveUpdateListener";
import { withBasePath } from "@/lib/basePath";

export const metadata = {
  title: "PRECI-MAC ENGINEERING ENTERPRISES | Precision Machined Components",
  description:
    "Established in 2001 in Bengaluru, PRECI-MAC Engineering Enterprises manufactures precision-machined components, castings, forgings, and hydraulic gear pump end covers.",
  icons: {
    icon: withBasePath("/preci-logo.png"),
    shortcut: withBasePath("/preci-logo.png"),
    apple: withBasePath("/preci-logo.png"),
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Exo:wght@400;600;700&family=Oswald:wght@500;600;700&family=Poppins:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body style={{ fontFamily: "'Poppins', sans-serif" }} suppressHydrationWarning>
        <LiveUpdateListener />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <GoToTopButton />
      </body>
    </html>
  );
}
