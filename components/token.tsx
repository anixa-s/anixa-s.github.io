import type { Token } from '@/lib/content'
import { accentVar } from '@/lib/content'

export function Tokens({ tokens }: { tokens: Token[] }) {
  return (
    <>
      {tokens.map((t, i) =>
        t.accent ? (
          <span
            key={i}
            className="tok"
            style={{ ['--tok-color' as string]: accentVar[t.accent] }}
          >
            {t.text}
          </span>
        ) : (
          <span key={i}>{t.text}</span>
        ),
      )}
    </>
  )
}
