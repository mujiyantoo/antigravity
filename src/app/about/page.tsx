export default function AboutPage() {
    return (
        <div className="about-page">
            <section className="about-hero">
                <div className="container">
                    <span className="badge">Tentang Kami</span>
                    <h1>Bina Insan Nusantara: <span className="gradient-text">Membangun Masa Depan</span></h1>
                    <p className="intro-text">
                        Bina Insan Nusantara (BIN) adalah pusat bimbingan belajar yang berdedikasi tinggi untuk mencetak generasi unggul yang cerdas, berkarakter, dan siap menghadapi tantangan masa depan.
                    </p>
                </div>
            </section>

            <section className="vision-mission">
                <div className="container grid-2">
                    <div className="glass-card info-box">
                        <h3>Visi Kami</h3>
                        <p>Menjadi bimbingan belajar terdepan dalam inovasi pengajaran dan pengembangan potensi siswa di tingkat nasional.</p>
                    </div>
                    <div className="glass-card info-box">
                        <h3>Misi Kami</h3>
                        <ul>
                            <li>Menyediakan metode pembelajaran yang interaktif dan menyenangkan.</li>
                            <li>Membangun fondasi akademik yang kuat bagi siswa SD hingga SMA.</li>
                            <li>Mengembangkan soft skills dan karakter positif pada setiap siswa.</li>
                            <li>Memberikan pelayanan profesional bagi orang tua dan siswa.</li>
                        </ul>
                    </div>
                </div>
            </section>

            <section className="about-content">
                <div className="container">
                    <div className="glass-card main-content">
                        <h2>Bright Excellence</h2>
                        <p>Motto kami, <strong>"Bright Excellence"</strong>, mencerminkan komitmen kami untuk tidak hanya memberikan pengetahuan, tetapi juga menerangi jalan bagi siswa untuk mencapai keunggulan dalam setiap aspek kehidupan akademik mereka.</p>
                        <p>Sejak didirikan, BIN telah menjadi mitra bagi ribuan orang tua dalam mendampingi tumbuh kembang intelektual anak-anak mereka. Dengan tim pengajar yang profesional dan berpengalaman, kami memastikan setiap siswa mendapatkan perhatian yang mereka butuhkan.</p>
                    </div>
                </div>
            </section>

            <style dangerouslySetInnerHTML={{
                __html: `
        .about-page {
          background: #fbfbfb;
          padding-bottom: 5rem;
        }
        .about-hero {
          padding: 8rem 0 4rem;
          text-align: center;
        }
        .about-hero h1 {
          font-size: 3.5rem;
          margin: 2rem 0;
          color: #1a1a1a;
        }
        .intro-text {
          max-width: 800px;
          margin: 0 auto;
          font-size: 1.25rem;
          color: #555;
          line-height: 1.6;
        }
        .grid-2 {
          display: grid;
          grid-template-columns: 1fr 1.2fr;
          gap: 2rem;
          margin: 4rem auto;
        }
        .info-box {
          padding: 3rem;
        }
        .info-box h3 {
          font-size: 1.75rem;
          color: var(--primary);
          margin-bottom: 1.5rem;
        }
        .info-box p, .info-box li {
          color: #555;
          line-height: 1.7;
          font-size: 1.05rem;
        }
        .info-box ul {
          padding-left: 1.5rem;
        }
        .info-box li {
          margin-bottom: 0.5rem;
        }
        .main-content {
          padding: 4rem;
          text-align: center;
          max-width: 900px;
          margin: 0 auto;
        }
        .main-content h2 {
          font-size: 2.5rem;
          color: var(--secondary);
          margin-bottom: 2rem;
        }
        .main-content p {
          font-size: 1.1rem;
          color: #444;
          line-height: 1.8;
          margin-bottom: 1.5rem;
        }
        @media (max-width: 768px) {
          .grid-2 {
            grid-template-columns: 1fr;
          }
          .about-hero h1 {
            font-size: 2.5rem;
          }
        }
      `}} />
        </div>
    );
}
