import './globals.css';

export const metadata = {
  title: 'Cash Command',
  description: 'Greg Jones Platform',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
