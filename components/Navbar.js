'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import Image from 'next/image'

export default function Navbar() {
  const pathname = usePathname()

  return (
    <header>
      <div className="container">

        {/* Logo */}
        <Link href="/" className="logo" aria-label="SiJimat Home">
          <div className="logo-icon">
            <Image src="/logo.png" alt="Logo SiJimat" width={40} height={40} style={{ objectFit: 'contain' }} />
          </div>
          <div>
            <div className="logo-text">SiJimat</div>
            <div className="logo-sub">Sistem Jadwal Imam Tarawih</div>
          </div>
        </Link>

        {/* Navigasi */}
        <nav aria-label="Navigasi utama">
          <Link href="/#features">Fitur</Link>
          <Link href="/#cara-kerja">Cara Kerja</Link>
          <Link href="/#testimonial">Ulasan</Link>
          <Link href="/#daftar">Kontak</Link>
        </nav>

        {/* Tombol CTA */}
        <div className="nav-cta">
          <Link href="/#daftar" className="btn btn-secondary" style={{ padding: '0.55rem 1.2rem', fontSize: '0.85rem' }}>
            Masuk
          </Link>
        </div>

      </div>
    </header>
  )
}