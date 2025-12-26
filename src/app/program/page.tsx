import Link from 'next/link';
import { CheckCircle2 } from 'lucide-react';

export default function ProgramPage() {
    const packages = [
        {
            title: 'SD',
            fullName: 'Sekolah Dasar',
            price: 'Rp 200.000',
            period: 'per bulan',
            features: [
                '3x pertemuan per minggu',
                'Matematika, IPA, IPS, PKN, B. Indonesia, B. Inggris',
                'Modul dan latihan soal',
                'Laporan Kemajuan',
            ],
            color: 'var(--primary)',
        },
        {
            title: 'SMP',
            fullName: 'Sekolah Menengah Pertama',
            price: 'Rp 250.000',
            period: 'per bulan',
            features: [
                '3x pertemuan per minggu',
                'Matematika, IPA, B. Indonesia, B. Inggris',
                'Persiapan ujian sekolah',
                'Coba berkala',
            ],
            color: 'var(--primary)',
        },
        {
            title: 'SMA',
            fullName: 'Sekolah Menengah Atas',
            price: 'Rp 300.000',
            period: 'per bulan',
            features: [
                '3x pertemuan per minggu',
                'Matematika, IPA, Bahasa Indonesia, Bahasa Inggris',
                'Fokus UTBK & ujian',
                'Pembahasan soal intensif',
                'Uji coba ujian',
            ],
            color: 'var(--primary)',
        },
        {
            title: 'Privat',
            fullName: 'Belajar Satu Lawan Satu',
            price: 'Rp 250.000',
            period: 'per 8x pertemuan',
            features: [
                'Pengajaran personal',
                'Jadwal sangat fleksibel',
                'Bahan custom sesuai kebutuhan',
                'Lokasi bisa di rumah',
                'Kemajuan lebih cepat',
            ],
            color: 'var(--primary)',
        },
    ];

    return (
        <div className="program-page">
            <section className="program-header">
                <div className="container">
                    <span className="badge">Paket Belajar Kami</span>
                    <h1>Pilih Program yang Tepat untuk <span className="gradient-text">Masa Depan Anda</span></h1>
                    <p>Kami menyediakan berbagai pilihan paket belajar yang dirancang khusus untuk memenuhi kebutuhan siswa di setiap jenjang pendidikan.</p>
                </div>
            </section>

            <section className="program-selection">
                <div className="container">
                    <div className="program-row">
                        {packages.map((pkg, idx) => (
                            <div key={idx} className="pkg-card glass-card">
                                <div className="pkg-header">
                                    <h2 className="pkg-title">{pkg.title}</h2>
                                    <p className="pkg-fullname">{pkg.fullName}</p>
                                </div>
                                <div className="pkg-price-box">
                                    <span className="pkg-amount">{pkg.price}</span>
                                    <span className="pkg-period">{pkg.period}</span>
                                </div>
                                <ul className="pkg-features">
                                    {pkg.features.map((feature, fIdx) => (
                                        <li key={fIdx}>
                                            <CheckCircle2 size={16} color="var(--secondary)" />
                                            <span>{feature}</span>
                                        </li>
                                    ))}
                                </ul>
                                <Link href="/register" className="btn btn-primary pkg-btn">
                                    Pilih Paket
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            <style dangerouslySetInnerHTML={{
                __html: `
        .program-page {
          background: #fdfdfd;
          padding-bottom: 5rem;
        }
        .program-header {
          padding: 6rem 0 4rem;
          text-align: center;
        }
        .program-header h1 {
          font-size: 3rem;
          margin: 1.5rem 0;
          color: #1a1a1a;
        }
        .program-header p {
          max-width: 700px;
          margin: 0 auto;
          color: #666;
          font-size: 1.1rem;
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
        .program-row {
          display: grid;
          grid-template-columns: repeat(4, 1fr);
          gap: 1.5rem;
        }
        .pkg-card {
          padding: 2.5rem 1.5rem;
          display: flex;
          flex-direction: column;
          text-align: center;
          transition: transform 0.3s, box-shadow 0.3s;
          background: white;
          border: 1px solid var(--border);
        }
        .pkg-card:hover {
          transform: translateY(-10px);
          box-shadow: 0 10px 30px rgba(0,0,0,0.05);
          border-color: var(--primary);
        }
        .pkg-header {
          margin-bottom: 1.5rem;
        }
        .pkg-title {
          font-size: 1.75rem;
          color: var(--primary);
          margin-bottom: 0.25rem;
          font-weight: 800;
        }
        .pkg-fullname {
          font-size: 0.85rem;
          color: #888;
          font-weight: 500;
        }
        .pkg-price-box {
          margin-bottom: 2rem;
          padding: 1.5rem 0;
          border-top: 1px solid #eee;
          border-bottom: 1px solid #eee;
        }
        .pkg-amount {
          display: block;
          font-size: 1.5rem;
          font-weight: 800;
          color: #1a1a1a;
        }
        .pkg-period {
          font-size: 0.8rem;
          color: #888;
        }
        .pkg-features {
          list-style: none;
          margin-bottom: 2rem;
          flex-grow: 1;
          text-align: left;
        }
        .pkg-features li {
          margin-bottom: 0.75rem;
          display: flex;
          gap: 0.75rem;
          font-size: 0.9rem;
          color: #555;
          line-height: 1.4;
        }
        .pkg-features li span {
          flex: 1;
        }
        .pkg-btn {
          width: 100%;
          justify-content: center;
        }
        @media (max-width: 1100px) {
          .program-row {
            grid-template-columns: repeat(2, 1fr);
          }
        }
        @media (max-width: 600px) {
          .program-row {
            grid-template-columns: 1fr;
          }
        }
      `}} />
        </div>
    );
}
