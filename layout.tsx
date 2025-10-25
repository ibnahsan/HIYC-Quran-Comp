import "./globals.css";

export const metadata = {
  title: "HIYC Annual Quran Competition",
  description:
    "HIYC Annual Quran Competition is a national event dedicated to nurturing a love for the Quran in the hearts of all Australians.",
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
