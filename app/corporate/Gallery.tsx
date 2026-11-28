'use client'
import { useState } from 'react'
import Image from 'next/image'
import styles from './page.module.css'

type GalleryImage = { src: string; alt: string; tag: string }

const images: GalleryImage[] = [
  { src: '/images/corporate-hero.jpg',       alt: '빌라드몽 연회장 전경',   tag: '연회장' },
  { src: '/images/banquet-corporate.jpg',    alt: '기업 행사장 세팅',       tag: '연회장' },
  { src: '/images/corporate-dinner.jpg',     alt: '기업 디너 테이블 세팅',  tag: '연회장' },
  { src: '/images/corporate-dinner-crop.jpg',alt: '기업 디너 공간',        tag: '연회장' },
  { src: '/images/gallery-banquet.jpg',      alt: '연회홀 내부',           tag: '연회장' },
  { src: '/images/hero-outdoor.jpg',         alt: '야외 정원',             tag: '정원' },
  { src: '/images/about-building.jpg',       alt: '빌라드몽 건물 전경',     tag: '정원' },
  { src: '/images/banquet-70-80.jpg',        alt: '송년회 연출 사례',      tag: '행사 장면' },
  { src: '/images/banquet-party.jpg',        alt: '기업 파티 연출 사례',    tag: '행사 장면' },
]

const tabs = ['전체', '연회장', '정원', '행사 장면']

export default function Gallery() {
  const [active, setActive] = useState('전체')
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  const filtered = active === '전체' ? images : images.filter(img => img.tag === active)

  const close = () => setOpenIdx(null)
  const prev = () => setOpenIdx(i => (i === null ? null : (i - 1 + filtered.length) % filtered.length))
  const next = () => setOpenIdx(i => (i === null ? null : (i + 1) % filtered.length))

  return (
    <>
      <div className={styles.galleryTabs}>
        {tabs.map(tab => (
          <button
            key={tab}
            className={`${styles.galleryTab} ${active === tab ? styles.galleryTabActive : ''}`}
            onClick={() => setActive(tab)}
            type="button"
          >
            {tab}
          </button>
        ))}
      </div>

      <div className={styles.galleryGrid}>
        {filtered.map((img, i) => (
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
              src={filtered[openIdx].src}
              alt={filtered[openIdx].alt}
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
