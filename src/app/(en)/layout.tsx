import { siteMetadata } from "@/lib/site-metadata";
import "../globals.css";

export const metadata = siteMetadata("en");

export default function EnglishLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
