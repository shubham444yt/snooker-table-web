import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "../../context/ThemeContext";
import { Toaster } from "react-hot-toast";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "CueMaster | Premium Snooker Table Booking",
  description: "Book your perfect snooker table instantly with our modern booking system.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} antialiased`}>
        <ThemeProvider>
          <Toaster position="bottom-right" />
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
