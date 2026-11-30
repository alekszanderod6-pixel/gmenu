import "./globals.css";
import { Toaster } from "@/components/ui/toast";

export const metadata = {
  title: "FoodHub - Workplace Food Ordering",
  description: "Order delicious meals at your workplace",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {children}
        <Toaster />
      </body>
    </html>
  );
}
