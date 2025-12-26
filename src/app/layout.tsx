import './globals.css';
import { Inter, Outfit } from 'next/font/google';
import Link from 'next/link';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });
const outfit = Outfit({ subsets: ['latin'], variable: '--font-outfit' });

export const metadata = {
    title: 'Bina Insan Nusantara | Bright Excellence',
    description: 'Bimbel modern untuk SD hingga SMA. Profesional, interaktif, dan berkualitas.',
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html lang="id">
            <body className={`${inter.variable} ${outfit.variable}`}>
                <header className="sticky-header">
                    <nav className="container nav-bar">
                        <Link href="/" className="logo-link">
                            <img src="/logo.png" alt="Bina Insan Nusantara Logo" className="header-logo" />
                        </Link>
                        <div className="nav-links">
                            <Link href="/">Beranda</Link>
                            <Link href="/about">Tentang Kami</Link>
                            <Link href="/program">Program</Link>
                            <Link href="/blog">Blog</Link>
                            <Link href="/contact">Kontak</Link>
                            <Link href="/register" className="btn btn-primary">Daftar Sekarang</Link>
                        </div>
                    </nav>
                </header>
                <main>{children}</main>
                <footer className="footer">
                    <div className="container footer-grid">
                        <div className="footer-info">
                            <img src="/logo.png" alt="Bina Insan Nusantara Logo" className="footer-logo" />
                            <p>Bright Excellence - Solusi belajar terbaik untuk masa depan buah hati Anda.</p>
                        </div>
                        <div className="footer-links">
                            <h4>Navigasi</h4>
                            <Link href="/">Beranda</Link>
                            <Link href="/about">Tentang Kami</Link>
                            <Link href="/program">Program</Link>
                            <Link href="/blog">Blog</Link>
                            <Link href="/contact">Kontak</Link>
                        </div>
                        <div className="footer-contact">
                            <h4>Kontak</h4>
                            <p>WhatsApp 1: 08787 107 9085</p>
                            <p>WhatsApp 2: 089540 284 7670</p>
                            <p>Email: info@binbimbel.com</p>
                        </div>
                    </div>
                    <div className="footer-bottom">
                        <p>&copy; 2025 Bina Insan Nusantara. All rights reserved.</p>
                    </div>
                </footer>

                <style dangerouslySetInnerHTML={{
                    __html: `
          .sticky-header {
            position: sticky;
            top: 0;
            background: rgba(255, 255, 255, 0.9);
            backdrop-filter: blur(10px);
            z-index: 100;
            border-bottom: 1px solid var(--border);
          }
          .nav-bar {
            height: 6rem;
            display: flex;
            align-items: center;
            justify-content: space-between;
          }
          .logo-link {
            display: flex;
            align-items: center;
          }
          .header-logo {
            height: 60px;
            width: auto;
          }
          .footer-logo {
            height: 80px;
            width: auto;
            margin-bottom: 1.5rem;
          }
          .nav-links {
            display: flex;
            align-items: center;
            gap: 2rem;
          }
          .nav-links a {
            text-decoration: none;
            color: var(--foreground);
            font-weight: 500;
            transition: color 0.3s;
          }
          .nav-links a:hover {
            color: var(--primary);
          }
          .footer {
            background: #1a1a1a;
            color: white;
            padding: 4rem 0 2rem;
            margin-top: 5rem;
          }
          .footer-grid {
            display: grid;
            grid-template-columns: 2fr 1fr 1fr;
            gap: 4rem;
          }
          .footer h3, .footer h4 {
            color: var(--secondary);
            margin-bottom: 1.5rem;
          }
          .footer p, .footer a {
            color: #ccc;
            text-decoration: none;
            margin-bottom: 0.5rem;
            display: block;
          }
          .footer-bottom {
            border-top: 1px solid #333;
            margin-top: 3rem;
            padding-top: 2rem;
            text-align: center;
            font-size: 0.9rem;
            color: #888;
          }
          @media (max-width: 768px) {
            .footer-grid {
              grid-template-columns: 1fr;
              gap: 2rem;
            }
            .nav-links {
              display: none;
            }
          }
        `}} />
            </body>
        </html>
    );
}
