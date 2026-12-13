import { useEffect, useRef } from 'react'
import { X } from 'lucide-react'

let openWindows = 0
let previousOverflow = ''
let previousScroll = { x: 0, y: 0 }

export default function MacWindow({ title, size = 'small', onClose, children }) {
  const ref = useRef(null)
  useEffect(() => {
    const dialog = ref.current
    const previousFocus = document.activeElement
    if (openWindows === 0) {
      previousOverflow = document.body.style.overflow
      previousScroll = { x: window.scrollX, y: window.scrollY }
      document.body.style.overflow = 'hidden'
    }
    openWindows += 1
    dialog.showModal()
    return () => {
      if (dialog.open) dialog.close()
      openWindows -= 1
      if (previousFocus?.isConnected) previousFocus.focus({ preventScroll: true })
      if (openWindows === 0) {
        document.body.style.overflow = previousOverflow
        window.scrollTo({ left: previousScroll.x, top: previousScroll.y, behavior: 'instant' })
      }
    }
  }, [])
  return <dialog ref={ref} className={`mac-window mac-window--${size}`} aria-label={title} onCancel={event => { event.preventDefault(); onClose() }} onClick={event => { if (event.target === ref.current) onClose() }}>
    <div className="mac-window-bar"><span className="mac-window-controls" aria-hidden="true"><i/><i/><i/></span><span className="mac-window-title">{title}</span><button className="mac-window-close" type="button" aria-label={`Close ${title}`} onClick={onClose}><X size={16} aria-hidden="true"/></button></div>
    <div className="mac-window-content">{children}</div>
  </dialog>
}
