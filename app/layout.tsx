import type { Metadata, Viewport } from "next";
import "./globals.css";
import { SiteHeader } from "@/components/site-header";
import { SiteFooter } from "@/components/site-footer";

export const metadata: Metadata = {
  metadataBase: new URL("https://seenrotech.com"),
  title: {
    default: "SEENRO Technology",
    template: "%s | SEENRO Technology",
  },
  description:
    "SEENRO Technology is an independent technology company building foundational infrastructure, developer tools and digital products.",
  openGraph: {
    type: "website",
    siteName: "SEENRO Technology",
    title: "SEENRO Technology",
    description:
      "Foundational infrastructure, developer tools and digital products from Sierra Leone.",
  },
};

export const viewport: Viewport = {
  themeColor: "#07110f",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
