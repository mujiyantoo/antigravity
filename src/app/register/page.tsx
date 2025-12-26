'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function RegisterPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);

    const formData = new FormData(e.currentTarget);
    const data = Object.fromEntries(formData.entries());

    try {
      const res = await fetch('/api/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
      });

      if (res.ok) {
        setSuccess(true);
        setTimeout(() => router.push('/'), 3000);
      } else {
        alert('Gagal mendaftar. Silakan coba lagi.');
      }
    } catch (error) {
      console.error(error);
      alert('Terjadi kesalahan sistem.');
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="container" style={{ padding: '10rem 0', textAlign: 'center' }}>
        <div className="glass-card" style={{ padding: '4rem', maxWidth: '600px', margin: '0 auto' }}>
          <h2 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Pendaftaran Berhasil!</h2>
          <p>Terima kasih telah mendaftar di Bina Insan Nusantara. Tim kami akan segera menghubungi Anda melalui WhatsApp.</p>
          <button className="btn btn-primary" style={{ marginTop: '2rem' }} onClick={() => router.push('/')}>
            Kembali ke Beranda
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="register-container">
      <div className="container">
        <div className="register-flex">
          <form className="register-form glass-card" onSubmit={handleSubmit}>
            <h2 className="form-title">Formulir Pendaftaran</h2>
            <p className="form-subtitle">Segera bergabung dengan Bina Insan Nusantara</p>

            <div className="form-group">
              <label>Nama Lengkap Siswa</label>
              <input type="text" name="name" required placeholder="Contoh: Budi Santoso" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Jenjang / Kelas</label>
                <select name="grade" required>
                  <option value="">Pilih Kelas</option>
                  <option value="SD">SD (Sekolah Dasar)</option>
                  <option value="SMP">SMP (Sekolah Menengah Pertama)</option>
                  <option value="SMA">SMA (Sekolah Menengah Atas)</option>
                  <option value="Privat">Kelas Privat</option>
                </select>
              </div>
              <div className="form-group">
                <label>Sekolah</label>
                <input type="text" name="school" required placeholder="Asal Sekolah" />
              </div>
            </div>

            <div className="form-group">
              <label>Nomor WhatsApp (Aktif)</label>
              <input type="tel" name="phone" required placeholder="0812xxxxxx" />
            </div>

            <div className="form-row">
              <div className="form-group">
                <label>Nama Orang Tua / Wali</label>
                <input type="text" name="parent" required placeholder="Nama Ayah/Ibu" />
              </div>
              <div className="form-group">
                <label>Email Orang Tua</label>
                <input type="email" name="email" placeholder="email@contoh.com" />
              </div>
            </div>

            <div className="form-group">
              <label>Alamat Lengkap</label>
              <textarea name="address" rows={3} placeholder="Alamat rumah lengkap..." style={{ padding: '0.8rem 1rem', border: '1px solid #ddd', borderRadius: '0.5rem', fontFamily: 'inherit' }}></textarea>
            </div>

            <div className="btn-container">
              <button type="submit" className="btn btn-secondary submit-btn" disabled={loading}>
                {loading ? 'Mengirim...' : 'Kirim Pendaftaran'}
              </button>
            </div>
          </form>
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .register-container {
          padding: 6rem 0;
          background: linear-gradient(135deg, white, #f0f7f6);
          min-height: 90vh;
        }
        .register-flex {
          display: flex;
          justify-content: center;
        }
        .register-form {
          padding: 4rem;
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
          max-width: 800px;
          width: 100%;
          background: white;
        }
        .form-title {
          text-align: center;
          font-size: 2.25rem;
          color: var(--primary);
          margin-bottom: 0.25rem;
        }
        .form-subtitle {
          text-align: center;
          color: #666;
          margin-bottom: 2rem;
        }
        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }
        label {
          font-size: 0.9rem;
          font-weight: 600;
          color: #444;
        }
        input, select {
          padding: 0.8rem 1rem;
          border: 1px solid #ddd;
          border-radius: 0.5rem;
          font-size: 1rem;
          outline: none;
          transition: border-color 0.3s;
        }
        input:focus, select:focus {
          border-color: var(--primary);
        }
        .btn-container {
          display: flex;
          justify-content: center;
          margin-top: 1.5rem;
        }
        .submit-btn {
          padding: 1rem 3rem;
          font-size: 1.1rem;
          border-radius: 3rem;
          background-color: var(--secondary) !important;
        }
        @media (max-width: 768px) {
          .form-row {
            grid-template-columns: 1fr;
          }
          .register-form {
            padding: 2.5rem 1.5rem;
          }
        }
      `}} />
    </div>
  );
}
