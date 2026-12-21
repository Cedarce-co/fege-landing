import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { Toaster } from "@/components/ui/Toaster";
import { brand } from "@/content/site";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const tabTitle = brand.shareTitle;
const shareTitle = brand.shareTitle;
const description = brand.shareDescription;

export const metadata: Metadata = {
  title: {
    default: tabTitle,
    template: `%s · Fege`,
  },
  description,
  applicationName: "Fege",
  metadataBase: new URL("https://fege.ng"),
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: [{ url: "/fege-icon.png", type: "image/png", sizes: "512x512" }],
    apple: [{ url: "/fege-icon.png", type: "image/png", sizes: "512x512" }],
    shortcut: ["/fege-icon.png"],
  },
  openGraph: {
    type: "website",
    url: "https://fege.ng",
    siteName: "Fege",
    title: shareTitle,
    description,
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Fege — Build instant trust for your business",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description,
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full bg-background font-sans text-foreground">
        {children}
        <Toaster />
      </body>
    </html>
  );
}
