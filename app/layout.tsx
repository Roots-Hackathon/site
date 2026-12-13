import type { Metadata } from "next";
import Nav from "./_shared/Nav";
import Footer from "./_shared/Footer";
import "./globals.css";

// קובץ משותף. שייך לצוות שאחראי על "המשותף" לפי TEAMS.md.
// כאן מוסיפים את הפונט שנבחר יחד (next/font), ושום דבר של צוות מסוים.

export const metadata: Metadata = {
  title: "שם האתר",
  description: "משפט אחד שמסביר מה האתר נותן למבקר",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="he" dir="rtl" className="h-full antialiased">
      <body className="min-h-full flex flex-col">
        <Nav />
        <div className="flex flex-1 flex-col">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
