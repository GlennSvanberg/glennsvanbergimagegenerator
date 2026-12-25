import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Glenn Svanberg - Alla heter inte Glenn",
  description: "Skapa roliga AI-bilder av Glenn Svanberg",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="sv">
      <head>
        <script
          defer
          src="https://umami.glennsvanberg.se/script.js"
          data-website-id="a0eed412-7dc4-4026-83e0-2da9be4eebbf"
        />
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}