import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Shopify App Cost Leak Detector – Find Hidden App Costs",
  description:
    "Analyze your Shopify store's installed apps to identify redundant features, unused apps, and cost optimization opportunities. Stop losing profit to hidden app fees."
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <script
          defer
          src="https://umami.microtool.dev/script.js"
          data-website-id="f40aa4cf-f81f-4241-83d3-6ba9dd60bda4"
        />
      </head>
      <body className="bg-[#0d1117] text-[#c9d1d9] antialiased">{children}</body>
    </html>
  );
}
