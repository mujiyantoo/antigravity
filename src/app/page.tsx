import Link from 'next/link';
import { BookOpen, Star, User, Clock, ChevronRight } from 'lucide-react';

export default function HomePage() {
    return (
        <div className="home-container">
            {/* Hero Section */}
            <section className="hero">
                <div className="container hero-content">
                    <div className="hero-text">
                        <span className="badge">Bina Insan Nusantara</span>
                        <h1>Investasikan Masa Depan Cemerlang <span className="gradient-text">Buah Hati Anda</span></h1>
                        <p>Bimbel modern untuk semua jenjang pendidikan dengan metode pengajaran yang interaktif, profesional, dan menyenangkan.</p>
                        <div className="hero-btns">
                            <Link href="/register" className="btn btn-primary">Daftar Sekarang <ChevronRight size={18} /></Link>
                            <Link href="/program" className="btn btn-outline">Lihat Program</Link>
                        </div>
                    </div>
                    <div className="hero-image">
                        <div className="logo-placeholder glass-card">
                            <img src="/logo.png" alt="Logo" style={{ width: '80%', height: 'auto' }} />
                            <p style={{ marginTop: '1rem', fontWeight: 600, color: 'var(--primary)' }}>Bright Excellence</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features Section */}
            <section className="features-section">
                <div className="container">
                    <div className="section-header">
                        <h2>Mengapa Memilih Kami?</h2>
                        <p>Kami hadir dengan fasilitas dan metode terbaik untuk mendukung prestasi siswa.</p>
                    </div>
                    <div className="features-grid">
                        <div className="feature-item">
                            <div className="icon-box"><BookOpen /></div>
                            <h4>Metode Interaktif</h4>
                            <p>Belajar tidak lagi membosankan dengan metode yang mendorong siswa aktif.</p>
                        </div>
                        <div className="feature-item">
                            <div className="icon-box"><User /></div>
                            <h4>Tentor Profesional</h4>
                            <p>Dibimbing oleh pengajar berpengalaman dan ahli di bidangnya.</p>
                        </div>
                        <div className="feature-item">
                            <div className="icon-box"><Clock /></div>
                            <h4>Jadwal Fleksibel</h4>
                            <p>Sesuaikan waktu belajar dengan jadwal sekolah dan aktivitas lainnya.</p>
                        </div>
                        <div className="feature-item">
                            <div className="icon-box"><Star /></div>
                            <h4>Hasil Terjamin</h4>
                            <p>Peningkatan prestasi akademik dan persiapan ujian yang matang.</p>
                        </div>
                    </div>
                </div>
            </section>

            <style dangerouslySetInnerHTML={{
                __html: `
        .home-container {
          background: #fbfbfb;
        }
        .hero {
          background: linear-gradient(rgba(81, 140, 136, 0.05), rgba(239, 129, 14, 0.05)), url('https://www.transparenttextures.com/patterns/cubes.png');
          padding: 8rem 0;
        }
        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        .hero-text h1 {
          font-size: 3.5rem;
          line-height: 1.2;
          margin: 1.5rem 0;
          color: #1a1a1a;
        }
        .hero-text p {
          font-size: 1.125rem;
          color: #555;
          margin-bottom: 2.5rem;
          line-height: 1.6;
        }
        .badge {
          background: rgba(81, 140, 136, 0.1);
          color: var(--primary);
          padding: 0.5rem 1rem;
          border-radius: 2rem;
          font-weight: 700;
          font-size: 0.875rem;
          text-transform: uppercase;
        }
        .hero-btns {
          display: flex;
          gap: 1rem;
        }
        .btn-outline {
          border: 2px solid var(--primary);
          color: var(--primary);
          background: transparent;
        }
        .btn-outline:hover {
          background: var(--primary);
          color: white;
        }
        .logo-placeholder {
          height: 400px;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: white;
          border-radius: 2rem;
          position: relative;
          overflow: hidden;
          padding: 2rem;
        }
        .section-header {
          text-align: center;
          margin-bottom: 4rem;
        }
        .section-header h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
        }
        .features-section {
          background: #fff;
          padding: 8rem 0;
        }
        .features-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 3rem;
        }
        .feature-item {
          text-align: center;
        }
        .icon-box {
          width: 4rem;
          height: 4rem;
          background: rgba(81, 140, 136, 0.1);
          color: var(--primary);
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 1rem;
          margin: 0 auto 1.5rem;
        }
        .feature-item h4 {
          margin-bottom: 1rem;
          font-size: 1.25rem;
        }
        .feature-item p {
          color: #666;
          font-size: 0.95rem;
        }
        @media (max-width: 968px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
          }
          .hero-btns {
            justify-content: center;
          }
          .hero-text h1 {
            font-size: 2.5rem;
          }
        }
      `}} />
        </div>
    );
}
