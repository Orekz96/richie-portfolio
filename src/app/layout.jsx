import "./globals.css";

export const metadata = {
  title: "Richard Orekoya Portfolio",
  description: "Portfolio website of Richard Orekoya, full stack developer.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
