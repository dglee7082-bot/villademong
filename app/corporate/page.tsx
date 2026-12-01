import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import CorporateForm from './CorporateForm'
import Gallery from './Gallery'
import TopBarActions from './TopBarActions'
import styles from './page.module.css'

export const metadata: Metadata = {
  title: '기업 행사 대관 | Villa de Mong 빌라드몽',
  description: '송년회, 시상식, 워크숍, 브랜드 행사까지. 빌라드몽에서 품격 있는 기업 행사를 준비하세요.',
}

const tickerItems = [
  '송년회', '시상식', '워크숍', '세미나', '브랜드 론칭', '네트워킹', '임원 만찬', '창립기념일',
]

const compare = [
  {
    title: '그 동안의 연회장',
    tag: '기존',
    items: [
      '창문 없는 폐쇄형 홀, 어디서든 비슷한 분위기',
      '다른 행사와 같은 날 겹쳐 동선이 분주함',
      '케이터링·AV·플로럴을 업체마다 따로 조율',
    ],
  },
  {
    title: '빌라드몽',
    tag: '추천',
    items: [
      '자연광이 드는 하우스 홀과 사계절 정원',
      '문의부터 행사 당일까지 번거로움 없이 한 번에 진행',
      '케이터링·음향·조명·플로럴·주차까지 올인원',
    ],
  },
]

const includes = [
      { icon: '🍽️', title: '케이터링', price: '(1인 80,000원~)', desc: '한식·양식·뷔페 등 행사 성격에 맞춘 메뉴 구성' },
  { icon: '🎤', title: '음향·조명·빔', desc: '발표, 시상식, 공연까지 가능한 AV 인프라' },
  { icon: '🌸', title: '플로럴 데코레이션', desc: '행사 컨셉에 맞춘 생화 장식과 테이블 세팅' },
  { icon: '🅿️', title: '전용 주차장', desc: '건물 내 무료 주차 130대 가능' },
]

const eventTypes = [
  {
    tag: 'YEAR-END · AWARD',
    title: '송년회 · 시상식',
    desc: '한 해를 함께한 팀원들과, 우리 회사만의 밤을 보내세요.',
    img: '/images/banquet-70-80.jpg',
  },
  {
    tag: 'LAUNCH · NETWORKING',
    title: '브랜드 론칭 · 네트워킹',
    desc: '정원과 홀을 함께 활용해 브랜드 분위기를 완성합니다.',
    img: '/images/banquet-party.jpg',
  },
  {
    tag: 'WORKSHOP · DINNER',
    title: '워크숍 · 임원 만찬',
    desc: '오전 세션부터 저녁 만찬까지, 하루 전체를 한 공간에서.',
    img: '/images/banquet-corporate.jpg',
  },
]

export default function CorporatePage() {
  return (
    <main className={styles.main}>
      {/* ── Header ───────────────────────────── */}
      <header className={styles.header}>
        <Link href="/corporate" className={styles.logo}>
          <Image src="/logo-dark.png" alt="빌라드몽 Villa de Mong" width={170} height={27} priority className={styles.logoImg} />
        </Link>
        <TopBarActions />
      </header>

      {/* ── Hero ─────────────────────────────── */}
      <section className={styles.hero}>
        <Image src="/images/corporate-hero.jpg" alt="빌라드몽 기업 행사 연회 공간" fill priority className={styles.heroImage} />
        <div className={styles.heroShade} />
        <div className={styles.heroCopy}>
          <p className={styles.eyebrow}>CORPORATE EVENTS AT VILLA de MONG</p>
          <h1>기업 행사를 위한<br /><mark className={styles.highlight}>프라이빗 베뉴</mark></h1>
          <p className={styles.heroSub}>송년회부터 시상식, 브랜드 행사까지<br />빌라드몽에서 품격 있게 준비하세요</p>
          <a href="#inquiry" className={styles.heroCtaBtn}>상담 신청하기 <span>↗</span></a>
        </div>
        <div className={styles.heroMeta}>
          <span>경기도 성남시 분당구</span>
          <span className={styles.heroRule} />
          <span>70~300명 · 1:1 상담</span>
        </div>
      </section>

      {/* ── Ticker ───────────────────────────── */}
      <div className={styles.ticker} aria-hidden="true">
        <div className={styles.tickerTrack}>
          {[...tickerItems, ...tickerItems].map((t, i) => (
            <span key={i} className={styles.tickerItem}>
              <span className={styles.tickerStar}>★</span>{t}
            </span>
          ))}
        </div>
      </div>

      {/* ── Compare ──────────────────────────── */}
      <section className={styles.compare} id="compare">
        <div className={styles.sectionKicker}>REAL TALK</div>
        <h2 className={styles.sectionTitle}>올해도 어디서나 똑같은<br /><mark className={styles.highlight}>연회장</mark>이신가요?</h2>
        <div className={styles.compareGrid}>
          {compare.map((col, i) => (
            <div key={col.title} className={`${styles.compareCard} ${i === 1 ? styles.compareCardHighlight : styles.compareCardMuted}`}>
              <span className={`${styles.cardTag} ${i === 1 ? styles.cardTagCoral : styles.cardTagMuted}`}>{col.tag}</span>
              <h3>{col.title}</h3>
              <ul>
                {col.items.map(item => (
                  <li key={item}>
                    <span>{i === 1 ? '✓' : '✕'}</span>{item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* ── Space intro ──────────────────────── */}
      <section className={styles.story} id="spaces">
        <div className={styles.storyGrid}>
          <div>
            <div className={styles.sectionKickerOnDark}>ONE VENUE · ONE EVENT</div>
            <h2 className={styles.sectionTitleOnDark}>넓은 정원과 단독 건물,<br /><mark className={styles.highlight}>하루 한 팀만을 위한 프라이빗 대관</mark></h2>
            <p>빌라드몽은 넓은 정원과 단독 건물 전체를 하루 한 팀만 단독으로 사용하는 기업 행사 베뉴입니다.</p>
            <p>행사의 목적과 분위기에 맞춰 공간 전체를 프라이빗하게 구성할 수 있습니다.</p>
            <a href="#gallery" className={styles.textLinkOnDark}>사진 전체보기 <span>↗</span></a>
          </div>
          <div className={styles.storyCollage}>
            <div className={styles.storyImageMain}>
              <Image src="/images/corporate-dinner-crop.jpg" alt="빌라드몽 기업 디너 공간" fill style={{ objectFit: 'cover' }} />
              <span className={styles.imgTag}>하우스 홀</span>
            </div>
            <div className={styles.storyImageSub}>
              <Image src="/images/hero-outdoor.jpg" alt="빌라드몽 야외 정원" fill style={{ objectFit: 'cover' }} />
              <span className={styles.imgTag}>사계절 정원</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── Included ─────────────────────────── */}
      <section className={styles.included}>
        <div className={styles.sectionKicker}>ALL-IN-ONE</div>
        <h2 className={styles.sectionTitle}>복잡한 준비는 저희가,<br /><mark className={styles.highlight}>행사 날짜만</mark> 알려주세요</h2>

        <div className={styles.statGrid}>
          <div className={styles.statCardCoral}>
            <strong>70~300명</strong>
            <span>정원 + 하우스 홀, 인원에 맞춰 공간을 배정합니다.</span>
          </div>
          <div className={styles.statCardMint}>
            <strong>1인 기준 7만원대~</strong>
            <span>케이터링·음향·조명·플로럴·주차까지 한 번에 준비합니다.</span>
          </div>
        </div>
        <p className={styles.includedNote}>정확한 견적은 행사 규모와 성격에 맞춰 안내드립니다.</p>

        <div className={styles.includesGrid}>
          {includes.map(item => (
            <div key={item.title} className={styles.includeCard}>
              <span className={styles.includeIcon}>{item.icon}</span>
                  <h3>
                    {item.title}
                    {item.price && <small className={styles.includePrice}>{item.price}</small>}
                  </h3>
              <p>{item.desc}</p>
            </div>
          ))}
        </div>

        <div className={styles.lowerStats}>
          <div className={styles.locationCard}>
            <strong>경기도 성남시 분당구</strong>
            <span>석운로 181</span>
          </div>
          <div className={styles.stickyNote}>
            옵션 추가 가능
            <small>플로럴·촬영 등 맞춤 구성</small>
          </div>
        </div>
      </section>

      {/* ── Event types ──────────────────────── */}
      <section className={styles.events} id="events">
        <div className={styles.sectionHead}>
          <div>
            <div className={styles.sectionKicker}>EVENT EXPERIENCES</div>
            <h2 className={styles.sectionTitle}>행사의 목적에 맞는<br />세 가지 장면</h2>
          </div>
          <p>함께한 시간을 기념하는 자리부터<br />새로운 시작을 알리는 순간까지.</p>
        </div>
        <div className={styles.eventGrid}>
          {eventTypes.map((e, i) => (
            <article key={e.title} className={styles.eventCard}>
              <Image src={e.img} alt={e.title} fill style={{ objectFit: 'cover' }} />
              <div className={styles.eventCardShade} />
              <div className={styles.eventCardContent}>
                <span className={i % 2 === 0 ? styles.eventTagCoral : styles.eventTagMint}>{e.tag}</span>
                <h3>{e.title}</h3>
                <p>{e.desc}</p>
                <b>0{i + 1}</b>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* ── Visit prompt ─────────────────────── */}
      <section className={styles.visit}>
        <h2>꼭 <mark className={styles.highlightOnCoral}>현장 방문</mark>해보세요.</h2>
        <p>직접 보시면 공간의 분위기를 더 잘 느끼실 수 있습니다.</p>
        <a href="#inquiry" className={styles.btnNeubrutal}>방문 상담 신청하기 <span>↗</span></a>
      </section>

      {/* ── Gallery ──────────────────────────── */}
      <section className={styles.galleryWrap} id="gallery">
        <Gallery />
      </section>

      {/* ── Inquiry ──────────────────────────── */}
      <section className={styles.inquiry} id="inquiry">
        <div className={styles.inquiryInner}>
          <div className={styles.inquiryIntro}>
            <div className={styles.sectionKicker}>PLAN YOUR EVENT</div>
            <h2 className={styles.sectionTitle}>행사 날짜부터<br /><mark className={styles.highlight}>지금 문의하세요</mark></h2>
            <p>회사명, 행사 유형, 예상 인원을 남겨주시면<br />가능한 일정과 맞춤 견적을 빠르게 안내드립니다.</p>
            <div className={styles.inquiryContacts}>
              <a href="tel:031-708-0181">📞 031-708-0181</a>
              <a href="https://pf.kakao.com/_xoEwmn" target="_blank" rel="noopener noreferrer">💬 카카오톡 상담</a>
            </div>
          </div>
          <div className={styles.inquiryFormWrap}>
            <CorporateForm />
          </div>
        </div>
      </section>

      {/* ── Footer ───────────────────────────── */}
      <footer className={styles.footer}>
        <Image src="/logo-light.png" alt="빌라드몽 Villa de Mong" width={170} height={27} className={styles.footerLogo} />
        <p>기업 행사 · 송년회 · 시상식 · 워크숍 · 브랜드 이벤트</p>
        <p className={styles.footerContact}>경기도 성남시 분당구 석운로 181 · 031-708-0181 · wedding@villademong.com</p>
        <small>© 2026 Villa de Mong (주)빌라드몽. All Rights Reserved.</small>
      </footer>

      {/* ── Kakao float ──────────────────────── */}
      <a
        href="https://pf.kakao.com/_xoEwmn"
        target="_blank"
        rel="noopener noreferrer"
        className={styles.kakaoFloat}
        aria-label="카카오톡 상담"
      >
        <svg viewBox="0 0 24 24" fill="#3C1E1E">
          <path d="M12 3C6.48 3 2 6.69 2 11.25c0 2.88 1.74 5.42 4.38 6.96L5.5 21l3.67-1.93A11.3 11.3 0 0012 19.5c5.52 0 10-3.69 10-8.25S17.52 3 12 3z" />
        </svg>
      </a>

      {/* ── Sticky bottom CTA ─────────────────── */}
      <div className={styles.stickyBar}>
        <a href="#inquiry" className={styles.stickyBarBtn}>원하는 날짜 확인하기 <span>→</span></a>
      </div>
    </main>
  )
}
