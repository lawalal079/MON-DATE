import '../styles/globals.css';
import Navbar from '../components/Navbar';
import Providers from '../components/Providers';

export const metadata = {
  title: 'MonDate',
  description: 'A minimal dating app MVP on Monad testnet'
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Navbar />
          <main className="container py-6">{children}</main>
        </Providers>
      </body>
    </html>
  );
}
