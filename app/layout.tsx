import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = { title: "DealerScope | Auction Portal", description: "Private auction vehicle tracking" };
export default function RootLayout({ children }: Readonly<{children: React.ReactNode}>) {
  return <html lang="en"><body>{children}</body></html>;
}
