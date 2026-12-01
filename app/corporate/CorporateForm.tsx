'use client'
import { useState } from 'react'
import styles from './page.module.css'

type FormData = {
  company:   string
  name:      string
  phone:     string
  email:     string
  eventType: string
  guests:    string
  date:      string
  message:   string
  agree:     boolean
}

const initForm: FormData = {
  company: '', name: '', phone: '', email: '',
  eventType: '', guests: '', date: '', message: '', agree: false,
}

export default function CorporateForm() {
  const [form, setForm] = useState<FormData>(initForm)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    if (type === 'checkbox') {
      setForm(prev => ({ ...prev, [name]: (e.target as HTMLInputElement).checked }))
    } else {
      setForm(prev => ({ ...prev, [name]: value }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (!form.company || !form.name || !form.phone || !form.eventType || !form.guests) {
      setStatus('error')
      setErrorMsg('필수 항목을 모두 입력해주세요.')
      return
    }
    if (!form.agree) {
      setStatus('error')
      setErrorMsg('개인정보 수집·이용에 동의해주세요.')
      return
    }

    setStatus('loading')
    setErrorMsg('')

    try {
      const res = await fetch('/api/corporate-inquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      })
      if (!res.ok) throw new Error('서버 오류가 발생했습니다.')
      setStatus('success')
      setForm(initForm)
    } catch (err: unknown) {
      setStatus('error')
      setErrorMsg(err instanceof Error ? err.message : '오류가 발생했습니다.')
    }
  }

  if (status === 'success') {
    return (
      <div className={styles.formSuccess}>
        <div className={styles.formSuccessIcon}>✓</div>
        <h3>접수 완료</h3>
        <p>1~2 영업일 내에 입력하신 연락처로 가능 일정과 견적을 안내드립니다.</p>
        <button className={styles.btnOutline} onClick={() => setStatus('idle')}>
          다시 작성하기
        </button>
      </div>
    )
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit} noValidate>
      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="company">회사명 *</label>
          <input id="company" name="company" type="text" value={form.company}
            onChange={handleChange} placeholder="(주)빌라드몽" required />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="name">담당자 *</label>
          <input id="name" name="name" type="text" value={form.name}
            onChange={handleChange} placeholder="홍길동" required />
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="phone">연락처 *</label>
          <input id="phone" name="phone" type="tel" value={form.phone}
            onChange={handleChange} placeholder="010-0000-0000" required />
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="email">이메일</label>
          <input id="email" name="email" type="email" value={form.email}
            onChange={handleChange} placeholder="example@company.com" />
        </div>
      </div>

      <div className={styles.formRow}>
        <div className={styles.formGroup}>
          <label htmlFor="eventType">행사 유형 *</label>
          <select id="eventType" name="eventType" value={form.eventType} onChange={handleChange} required>
            <option value="">선택해주세요</option>
            <option value="yearend">송년회 / 시상식</option>
            <option value="workshop">워크숍 / 세미나</option>
            <option value="launch">브랜드 론칭 / 네트워킹</option>
            <option value="dinner">임원 만찬</option>
            <option value="other">기타</option>
          </select>
        </div>
        <div className={styles.formGroup}>
          <label htmlFor="guests">예상 인원 *</label>
          <select id="guests" name="guests" value={form.guests} onChange={handleChange} required>
            <option value="">선택해주세요</option>
            <option value="~30">30명 이하</option>
            <option value="31~60">31 – 60명</option>
            <option value="61~100">61 – 100명</option>
            <option value="101~150">101 – 150명</option>
            <option value="151~">151명 이상</option>
          </select>
        </div>
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="date">희망 날짜</label>
        <input id="date" name="date" type="text" value={form.date} onChange={handleChange}
          placeholder="예: 5월 20일 오후 6시 또는 5월 중 평일" />
      </div>

      <div className={styles.formGroup}>
        <label htmlFor="message">요청사항</label>
        <textarea id="message" name="message" value={form.message}
          onChange={handleChange} placeholder="행사 목적, 희망 분위기 등 자유롭게 적어주세요." />
      </div>

      <label className={styles.agreeRow}>
        <input type="checkbox" name="agree" checked={form.agree} onChange={handleChange} />
        <span>
          개인정보 수집·이용에 동의합니다.
          <small>수집 항목: 회사명, 담당자명, 연락처, 이메일 / 목적: 기업행사 상담 및 견적 안내 / 보유기간: 상담 완료 후 즉시 파기</small>
        </span>
      </label>

      {status === 'error' && <p className={styles.formError}>⚠ {errorMsg}</p>}

      <button type="submit" className={styles.btnPrimary} disabled={status === 'loading'}>
        {status === 'loading' ? '접수 중...' : '문의 남기기'}
      </button>
    </form>
  )
}
