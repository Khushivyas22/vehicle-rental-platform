import { createContext, useContext, useRef, useState, type ReactNode } from 'react'

const Context = createContext<(text: string) => void>(() => {})
export const useToast = () => useContext(Context)

export function ToastProvider({ children }: { children: ReactNode }) {
  const [text, setText] = useState('')
  const timer = useRef(0)
  const show = (next: string) => {
    window.clearTimeout(timer.current)
    setText(next)
    timer.current = window.setTimeout(() => setText(''), 3000)
  }
  return (
    <Context.Provider value={show}>
      {children}
      <p aria-live="polite" className={text ? 'fixed right-4 bottom-4 z-40 rounded-xl bg-green-700 px-4 py-3 text-sm font-semibold text-white' : 'sr-only'}>{text}</p>
    </Context.Provider>
  )
}
