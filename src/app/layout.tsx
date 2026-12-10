import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Joshua May — Charleston 3D Town Portfolio",
  description:
    "Interactive 3D isometric Charleston, SC town portfolio for Joshua May, Full Stack Software Engineer. Explore career landmarks from Booz Allen Hamilton, TIAG, and Shimano framed by the Ravenel and Don Holt bridges.",
  icons: {
    icon: "/icon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased selection:bg-[#EB5E47]/20 selection:text-[#1C2B29]">
        {children}
      </body>
    </html>
  );
}
