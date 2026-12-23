import "@fontsource/instrument-serif/latin-400.css";
import "@fontsource/instrument-serif/latin-400-italic.css";
import "@fontsource-variable/inter-tight/wght.css";
import "@fontsource-variable/jetbrains-mono/wght.css";
import "./globals.css";
import { ScrollMotion } from "@/components/scroll-motion";

export const metadata = {
  title: { default: "Vishal Graphics — Print & Packaging", template: "%s | Vishal Graphics" },
  description:
    "Proof-first printing for pharma packaging, food boxes, healthcare, brand stationery and catalogs.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en-IN">
      <body className="vp">
        <a className="skip-link" href="#content">
          Skip to content
        </a>
        {children}
        <ScrollMotion />
      </body>
    </html>
  );
}
