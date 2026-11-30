import "./globals.css";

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
      <body>{children}</body>
    </html>
  );
}
