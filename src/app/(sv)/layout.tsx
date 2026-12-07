import { siteMetadata } from "@/lib/site-metadata";
import "../globals.css";

export const metadata = siteMetadata("sv");

export default function SwedishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="sv"><body>{children}</body></html>;
}
