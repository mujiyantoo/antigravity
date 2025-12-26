import { Phone, MapPin, Instagram, Globe, MessageCircle } from 'lucide-react';

export default function ContactPage() {
    return (
        <div className="contact-page">
            <section className="contact-hero">
                <div className="container">
                    <span className="badge">Daftar Sekarang!</span>
                    <h1>Hubungi Kami untuk Informasi <br /><span className="gradient-text">Lebih Lanjut dan Pendaftaran</span></h1>
                </div>
            </section>

            <section className="contact-details">
                <div className="container">
                    <div className="contact-grid">
                        {/* Contact Persons */}
                        <div className="contact-card glass-card">
                            <div className="card-header">
                                <Phone className="icon" />
                                <h3>Hubungi Kami</h3>
                            </div>
                            <div className="contact-person">
                                <p className="name">Nia Kurniawati</p>
                                <a href="https://wa.me/6287871079085" target="_blank" className="wa-btn-small">
                                    <MessageCircle size={16} /> 08787 107 9085 (WA)
                                </a>
                            </div>
                            <div className="contact-person" style={{ marginTop: '1.5rem' }}>
                                <p className="name">Salam Irawan</p>
                                <a href="https://wa.me/62895402847670" target="_blank" className="wa-btn-small">
                                    <MessageCircle size={16} /> 089540 284 7670 (WA)
                                </a>
                            </div>
                        </div>

                        {/* Address */}
                        <div className="contact-card glass-card">
                            <div className="card-header">
                                <MapPin className="icon" />
                                <h3>Alamat Kantor</h3>
                            </div>
                            <div className="address-item">
                                <p className="label">Kantor Pusat</p>
                                <p className="text">Jl. Cisalam Kubang Rt. 01 RW. 05 Rancamacan Kulon - Karikil - Mangkubumi, Kota Tasikmalaya</p>
                            </div>
                            <div className="address-item">
                                <p className="label">Cabang</p>
                                <p className="text">Jl. Raya Panumbangan Kp. Sindangharja RT.005/005 Ds. Tanjungmulya - Ciamis (Masuk dari sebelah Bakso Aqila -/+ 30 meter dari Jalan Raya)</p>
                            </div>
                        </div>

                        {/* Social Media */}
                        <div className="contact-card glass-card">
                            <div className="card-header">
                                <Instagram className="icon" />
                                <h3>Ikuti Kami</h3>
                            </div>
                            <div className="social-item">
                                <p className="label">Instagram</p>
                                <a href="https://instagram.com/binbimbel_official" target="_blank">@binbimbel_official</a>
                            </div>
                            <div className="social-item">
                                <p className="label">Situs web</p>
                                <a href="https://www.binbimbel.com" target="_blank">www.binbimbel.com</a>
                            </div>
                        </div>
                    </div>

                    {/* CTA Box */}
                    <div className="cta-banner glass-card" style={{ marginTop: '4rem' }}>
                        <h2>Dapatkan Konsultasi Gratis!</h2>
                        <p>Hubungi kami sekarang untuk mendapatkan konsultasi gratis tentang program belajar yang sesuai.</p>
                        <a href="https://wa.me/6287871079085" target="_blank" className="btn btn-secondary cta-btn">
                            <MessageCircle /> Hubungi via WhatsApp
                        </a>
                    </div>
                </div>
            </section>

            <style dangerouslySetInnerHTML={{
                __html: `
        .contact-page {
          background: #fbfbfb;
          padding-bottom: 8rem;
        }
        .contact-hero {
          padding: 8rem 0 4rem;
          text-align: center;
        }
        .contact-hero h1 {
          font-size: 3rem;
          margin-top: 1.5rem;
          line-height: 1.3;
        }
        .contact-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        .contact-card {
          padding: 2.5rem;
        }
        .card-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 2rem;
        }
        .card-header .icon {
          color: var(--primary);
          width: 2rem;
          height: 2rem;
        }
        .card-header h3 {
          font-size: 1.5rem;
          color: #1a1a1a;
        }
        .contact-person .name {
          font-weight: 700;
          font-size: 1.1rem;
          margin-bottom: 0.5rem;
        }
        .wa-btn-small {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          color: #25D366;
          text-decoration: none;
          font-weight: 600;
          font-size: 0.95rem;
        }
        .wa-btn-small:hover {
          text-decoration: underline;
        }
        .address-item, .social-item {
          margin-bottom: 1.5rem;
        }
        .label {
          font-weight: 700;
          color: var(--primary);
          font-size: 0.9rem;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 0.25rem;
        }
        .text, .social-item a {
          color: #555;
          font-size: 1rem;
          line-height: 1.5;
          text-decoration: none;
        }
        .social-item a:hover {
          color: var(--primary);
          text-decoration: underline;
        }
        .cta-banner {
          padding: 4rem;
          text-align: center;
          background: var(--primary);
          color: white;
          border: none;
        }
        .cta-banner h2 {
          font-size: 2.5rem;
          margin-bottom: 1rem;
          color: var(--secondary);
        }
        .cta-banner p {
          font-size: 1.25rem;
          margin-bottom: 2.5rem;
          opacity: 0.9;
          max-width: 600px;
          margin-left: auto;
          margin-right: auto;
        }
        .cta-btn {
          font-size: 1.1rem;
          padding: 1rem 2rem;
        }
        @media (max-width: 768px) {
          .contact-hero h1 {
            font-size: 2.25rem;
          }
          .cta-banner {
            padding: 3rem 1.5rem;
          }
        }
      `}} />
        </div>
    );
}
