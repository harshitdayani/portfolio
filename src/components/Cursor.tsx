import { useCursor } from '../hooks/useCursor'

export default function Cursor() {
  const { cursorRef, ringRef } = useCursor()

  return (
    <>
      <div
        ref={cursorRef}
        className="fixed pointer-events-none z-[9999] rounded-full"
        style={{
          width: 10,
          height: 10,
          background: 'var(--accent2)',
          transform: 'translate(-50%,-50%)',
          mixBlendMode: 'screen',
          transition: 'width .2s, height .2s',
        }}
      />
      <div
        ref={ringRef}
        className="fixed pointer-events-none z-[9998] rounded-full"
        style={{
          width: 36,
          height: 36,
          border: '1.5px solid rgba(129,140,248,.4)',
          transform: 'translate(-50%,-50%)',
          mixBlendMode: 'screen',
          transition: 'width .2s, height .2s',
        }}
      />
    </>
  )
}
