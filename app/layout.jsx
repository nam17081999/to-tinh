import { Be_Vietnam_Pro, Dancing_Script, Playfair_Display } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  subsets: ["latin", "vietnamese"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-be-vietnam",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const handwriting = Dancing_Script({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "600"],
  variable: "--font-hand",
  display: "swap",
});

const cute = Dancing_Script({
  subsets: ["latin", "latin-ext", "vietnamese"],
  weight: ["400", "600"],
  variable: "--font-cute",
  display: "swap",
});

export const metadata = {
  title: "Gửi Hương",
  description: "Một điều nhỏ anh muốn nói với em.",
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#fff8f2",
};

export default function RootLayout({ children }) {
  return (
    <html lang="vi">
      <body className={`${beVietnam.variable} ${playfair.variable} ${handwriting.variable} ${cute.variable}`}>
        {children}
      </body>
    </html>
  );
}
