'use client'
import { useState } from 'react'
import Image from 'next/image'
import styles from './page.module.css'

type GalleryImage = { src: string; alt: string; tag: string }

const images: GalleryImage[] = [
  { src: '/images/about-building.jpg',        alt: '빌라드몽 건물 외관',   tag: '건물 외관' },
  { src: '/images/corporate-dinner-crop.jpg', alt: '빌라드몽 연회장 내부', tag: '연회장' },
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
            <span className={styles.imgTag}>{img.tag}</span>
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
