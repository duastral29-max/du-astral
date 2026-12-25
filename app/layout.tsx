import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  icons: {
    icon: "/logo-transparent.png",
    apple: "/logo-transparent.png",
  },
  title: {
    template: "%s | DU-Astral Construction & Maintenance Pvt Ltd",
    default: "DU-Astral Construction & Maintenance Pvt Ltd | Heavy Industrial, Cement & Steel Contractors India",
  },
  description:
    "DU-Astral delivers heavy mechanical erection, piping, structural steel, and plant shutdown maintenance for cement, steel, oil & gas, and heavy industries across India.",
  keywords: [
    "cement plant contractors India",
    "steel plant mechanical erection",
    "rotary kilns",
    "VRMs",
    "blast furnaces",
    "rolling mills",
    "structural steel fabrication",
    "industrial piping",
    "plant shutdown maintenance",
    "oil and gas",
    "power plant",
  ],
  openGraph: {
    type: "website",
    title: "DU-Astral Construction & Maintenance Pvt Ltd | Heavy Industrial, Cement & Steel Contractors India",
    description:
      "DU-Astral delivers heavy mechanical erection, piping, structural steel, and plant shutdown maintenance for cement, steel, oil & gas, and heavy industries across India.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* Space Grotesk — Display & Headings: premium, modern, architectural */}
        {/* Inter — Body: clean, modern, highly readable */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap"
        />
        {/* Material Symbols Outlined for UI Icons */}
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,300,0,0&display=block"
        />
      </head>
      <body className="bg-white text-[#111] antialiased overflow-x-hidden">
        <Loader />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
