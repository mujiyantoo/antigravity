'use client';

import { useState, useEffect } from 'react';
import { Download, Users, Calendar, MapPin, Mail } from 'lucide-react';

export default function AdminPage() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/register')
      .then(res => res.json())
      .then(json => {
        setData(Array.isArray(json) ? json.reverse() : []);
        setLoading(false);
      });
  }, []);

  const handleExport = async () => {
    const res = await fetch('/api/admin/export');
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `pendaftar-bin-bimbel-${new Date().toISOString().split('T')[0]}.xlsx`;
    document.body.appendChild(a);
    a.click();
    a.remove();
  };

  return (
    <div className="admin-container">
      <div className="container">
        <div className="admin-header">
          <div>
            <h1>Dashboard Admin</h1>
            <p>Kelola data pendaftar Bina Insan Nusantara</p>
          </div>
          <button className="btn btn-secondary" onClick={handleExport}>
            <Download size={18} /> Export Excel
          </button>
        </div>

        <div className="stats-grid">
          <div className="stat-card glass-card">
            <Users color="var(--primary)" />
            <div>
              <span className="stat-label">Total Pendaftar</span>
              <span className="stat-value">{data.length}</span>
            </div>
          </div>
          <div className="stat-card glass-card">
            <Calendar color="var(--primary)" />
            <div>
              <span className="stat-label">Minggu Ini</span>
              <span className="stat-value">
                {data.filter(d => new Date(d.timestamp) > new Date(Date.now() - 7 * 24 * 60 * 60 * 1000)).length}
              </span>
            </div>
          </div>
        </div>

        <div className="table-container glass-card">
          {loading ? (
            <p style={{ padding: '2rem', textAlign: 'center' }}>Memuat data...</p>
          ) : data.length === 0 ? (
            <p style={{ padding: '2rem', textAlign: 'center' }}>Belum ada pendaftar.</p>
          ) : (
            <table className="admin-table">
              <thead>
                <tr>
                  <th>Tanggal</th>
                  <th>Nama Siswa</th>
                  <th>Kelas</th>
                  <th>WhatsApp</th>
                  <th>Orang Tua / Wali</th>
                  <th>Alamat / Email</th>
                </tr>
              </thead>
              <tbody>
                {data.map((item: any) => (
                  <tr key={item.id}>
                    <td>{new Date(item.timestamp).toLocaleDateString('id-ID')}</td>
                    <td style={{ fontWeight: 600 }}>{item.name}</td>
                    <td><span className={`badge-small ${item.grade.toLowerCase()}`}>{item.grade}</span></td>
                    <td><a href={`https://wa.me/${item.phone.replace(/[^0-9]/g, '')}`} target="_blank" rel="noreferrer" className="wa-link">{item.phone}</a></td>
                    <td>{item.parent}</td>
                    <td>
                      <div className="sub-info">
                        {item.email && <span title={item.email}><Mail size={12} /> Email</span>}
                        {item.address && <span title={item.address}><MapPin size={12} /> Alamat</span>}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>

      <style dangerouslySetInnerHTML={{
        __html: `
        .admin-container {
          padding: 4rem 0;
          background: #f8f9fa;
          min-height: 80vh;
        }
        .admin-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 3rem;
        }
        .admin-header h1 {
          font-size: 2rem;
          color: #1a1a1a;
        }
        .admin-header p {
          color: #666;
        }
        .stats-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
          gap: 1.5rem;
          margin-bottom: 3rem;
        }
        .stat-card {
          padding: 1.5rem;
          display: flex;
          align-items: center;
          gap: 1.5rem;
        }
        .stat-label {
          display: block;
          font-size: 0.875rem;
          color: #666;
        }
        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: var(--primary);
        }
        .table-container {
          overflow-x: auto;
          background: white;
        }
        .admin-table {
          width: 100%;
          border-collapse: collapse;
          text-align: left;
        }
        .admin-table th {
          padding: 1.25rem 1.5rem;
          background: #fdfdfd;
          border-bottom: 2px solid #eee;
          font-size: 0.9rem;
          color: #444;
        }
        .admin-table td {
          padding: 1.25rem 1.5rem;
          border-bottom: 1px solid #eee;
          font-size: 0.95rem;
        }
        .sub-info {
          display: flex;
          gap: 0.75rem;
          font-size: 0.75rem;
          color: #777;
        }
        .sub-info span {
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
        .badge-small {
          padding: 0.2rem 0.6rem;
          border-radius: 1rem;
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
        }
        .badge-small.sd { background: #e3f2fd; color: #1976d2; }
        .badge-small.smp { background: #fff3e0; color: #f57c00; }
        .badge-small.sma { background: #e8f5e9; color: #388e3c; }
        .badge-small.privat { background: #f3e5f5; color: #7b1fa2; }
        
        .wa-link {
          color: var(--primary);
          text-decoration: none;
          font-weight: 500;
        }
        .wa-link:hover {
          text-decoration: underline;
        }
      `}} />
    </div>
  );
}
