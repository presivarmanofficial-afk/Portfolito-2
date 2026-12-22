import type { Metadata } from "next";
import "@fontsource/inter/400.css";
import "@fontsource/inter/500.css";
import "@fontsource/inter/600.css";
import "@fontsource/space-grotesk/500.css";
import "@fontsource/space-grotesk/600.css";
import "@fontsource/space-grotesk/700.css";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sangeetha K. | Software Developer",
  description: "Explore the portfolio of Sangeetha K., a Computer Science and Engineering student interested in software development, programming, and web technologies.",
  openGraph: {
    title: "Sangeetha K. | Software Developer",
    description: "Portfolio of Sangeetha K., a Computer Science and Engineering student and aspiring software professional.",
    type: "website",
  },
  icons: { icon: "/icon.svg" },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
