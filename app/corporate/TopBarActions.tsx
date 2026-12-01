'use client'
import { useState } from 'react'
import styles from './page.module.css'

const SHARE_TITLE = 'Villa de Mong 기업 행사 대관'
const SHARE_TEXT = '빌라드몽에서 품격 있는 기업 행사를 준비하세요.'

export default function TopBarActions() {
  const [toast, setToast] = useState('')

  const showToast = (msg: string) => {
    setToast(msg)
    setTimeout(() => setToast(''), 2200)
  }

  const copyLink = async (msg: string) => {
    try {
      await navigator.clipboard.writeText(window.location.href)
      showToast(msg)
    } catch {
      showToast('링크 복사에 실패했어요.')
    }
  }

  const handleShare = async () => {
    const shareData = { title: SHARE_TITLE, text: SHARE_TEXT, url: window.location.href }
    if (navigator.share) {
      try {
        await navigator.share(shareData)
      } catch {
        /* user cancelled the share sheet */
      }
    } else {
      copyLink('링크가 복사되었습니다.')
    }
  }

  const handleSendToPhone = () => {
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)
    if (!isMobile) {
      copyLink('링크를 복사했어요. 문자 앱에 붙여넣어 보내보세요.')
      return
    }
    const isIOS = /iPhone|iPad|iPod/i.test(navigator.userAgent)
    const body = encodeURIComponent(`${SHARE_TITLE} - ${window.location.href}`)
    window.location.href = `sms:${isIOS ? '&' : '?'}body=${body}`
  }

  return (
    <div className={styles.topActions}>
      <button type="button" className={styles.shareBtn} onClick={handleShare}>공유</button>
      <button type="button" className={styles.phoneBtn} onClick={handleSendToPhone}>내 폰으로</button>
      {toast && <span className={styles.toast} role="status">{toast}</span>}
    </div>
  )
}
