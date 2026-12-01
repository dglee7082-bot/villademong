'use client'
import { useState } from 'react'
import Image from 'next/image'
import styles from './page.module.css'

type GalleryImage = { src: string; alt: string }

const images: GalleryImage[] = [
  { src: '/images/about-building.jpg',          alt: '빌라드몽 건물 외관' },
  { src: '/images/corporate-dinner-crop.jpg',   alt: '빌라드몽 연회장 내부' },
  { src: '/images/corporate-banquet-table.jpg', alt: '빌라드몽 연회 테이블 세팅' },
  { src: '/images/corporate-lobby.jpg',         alt: '빌라드몽 로비 공간' },
  { src: '/images/corporate-dessert-table.jpg', alt: '빌라드몽 디저트 테이블' },
  { src: '/images/corporate-champagne-tower.jpg', alt: '빌라드몽 샴페인 타워' },
  { src: '/images/corporate-table-overhead.jpg', alt: '빌라드몽 테이블 전체 세팅' },
  { src: '/images/corporate-canape-detail.jpg',  alt: '빌라드몽 핑거푸드와 디저트' },
  { src: '/images/corporate-table-garden.jpg',   alt: '정원이 보이는 빌라드몽 테이블 세팅' },
]

export default function Gallery() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  const close = () => setOpenIdx(null)
  const prev = () => setOpenIdx(i => (i === null ? null : (i - 1 + images.length) % images.length))
  const next = () => setOpenIdx(i => (i === null ? null : (i + 1) % images.length))

  return (
    <>
      <div className={styles.galleryGrid}>
        {images.map((img, i) => (
          <button
            key={img.src}
            className={styles.galleryThumb}
            onClick={() => setOpenIdx(i)}
            type="button"
            aria-label={`${img.alt} 확대보기`}
          >
            <Image src={img.src} alt={img.alt} fill style={{ objectFit: 'cover' }} />
          </button>
        ))}
      </div>

      {openIdx !== null && (
        <div className={styles.lightbox} onClick={close} role="dialog" aria-modal="true">
          <button className={styles.lightboxClose} onClick={close} aria-label="닫기">✕</button>
          <button
            className={styles.lightboxPrev}
            onClick={(e) => { e.stopPropagation(); prev() }}
            aria-label="이전 사진"
          >‹</button>
          <div className={styles.lightboxImageWrap} onClick={(e) => e.stopPropagation()}>
            <Image
              src={images[openIdx].src}
              alt={images[openIdx].alt}
              fill
              style={{ objectFit: 'contain' }}
            />
          </div>
          <button
            className={styles.lightboxNext}
            onClick={(e) => { e.stopPropagation(); next() }}
            aria-label="다음 사진"
          >›</button>
        </div>
      )}
    </>
  )
}
