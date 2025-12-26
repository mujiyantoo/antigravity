import Link from 'next/link';

export default function BlogPage() {
    const posts = [
        {
            id: 1,
            title: 'Tips Efektif Belajar Matematika untuk Siswa SD',
            excerpt: 'Matematika seringkali dianggap menakutkan, padahal bisa sangat menyenangkan jika kita tahu triknya...',
            date: '24 Des 2025',
            category: 'Tips Belajar',
            image: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?q=80&w=800&auto=format&fit=crop',
        },
        {
            id: 2,
            title: 'Persiapan Menghadapi UTBK 2026 Sejak Dini',
            excerpt: 'Bagi siswa kelas 10 dan 11, persiapan UTBK sebaiknya dimulai dari sekarang. Berikut langkah-langkahnya...',
            date: '20 Des 2025',
            category: 'Persiapan Ujian',
            image: 'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?q=80&w=800&auto=format&fit=crop',
        },
        {
            id: 3,
            title: 'Pentingnya Peran Orang Tua dalam Motivasi Belajar Anak',
            excerpt: 'Dukungan orang tua adalah kunci utama keberhasilan akademik anak di sekolah maupun di bimbel...',
            date: '15 Des 2025',
            category: 'Parenting',
            image: 'https://images.unsplash.com/photo-1536337005238-94b997371b40?q=80&w=800&auto=format&fit=crop',
        },
    ];

    return (
        <div className="blog-container">
            <div className="container">
                <div className="section-header">
                    <span className="badge">Blog & Artikel</span>
                    <h2>Wawasan & Tips untuk <span className="gradient-text">Kemajuan Belajar</span></h2>
                    <p>Update informasi terbaru seputar dunia pendidikan dan tips belajar efektif.</p>
                </div>

                <div className="blog-grid">
                    {posts.map(post => (
                        <article key={post.id} className="blog-card glass-card">
                            <div className="blog-image">
                                <img src={post.image} alt={post.title} />
                                <span className="post-category">{post.category}</span>
                            </div>
                            <div className="blog-content">
                                <span className="post-date">{post.date}</span>
                                <h3>{post.title}</h3>
                                <p>{post.excerpt}</p>
                                <Link href={`/blog/${post.id}`} className="read-more">
                                    Baca Selengkapnya
                                </Link>
                            </div>
                        </article>
                    ))}
                </div>
            </div>

            <style dangerouslySetInnerHTML={{
                __html: `
        .blog-container {
          padding: 6rem 0;
          background: #fbfbfb;
        }
        .blog-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
          gap: 2.5rem;
          margin-top: 3rem;
        }
        .blog-card {
          overflow: hidden;
          transition: transform 0.3s;
          display: flex;
          flex-direction: column;
        }
        .blog-card:hover {
          transform: translateY(-8px);
        }
        .blog-image {
          height: 200px;
          position: relative;
        }
        .blog-image img {
          width: 100%;
          height: 100%;
          object-fit: crop;
        }
        .post-category {
          position: absolute;
          bottom: 1rem;
          left: 1rem;
          background: var(--primary);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 0.25rem;
          font-size: 0.75rem;
          font-weight: 600;
        }
        .blog-content {
          padding: 1.5rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .post-date {
          font-size: 0.85rem;
          color: #888;
        }
        .blog-content h3 {
          font-size: 1.25rem;
          line-height: 1.4;
          color: #1a1a1a;
        }
        .blog-content p {
          color: #666;
          font-size: 0.95rem;
          display: -webkit-box;
          -webkit-line-clamp: 3;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
        .read-more {
          color: var(--primary);
          text-decoration: none;
          font-weight: 700;
          font-size: 0.9rem;
          margin-top: 1rem;
          display: inline-block;
        }
        .read-more:hover {
          text-decoration: underline;
        }
      `}} />
        </div>
    );
}
