import type { Body } from '../config/site'

/** Ilustração vetorial usada enquanto não há fotos reais de antes e depois. */
export function Silhouette({ body, after }: { body: Body; after: boolean }) {
  const { shoulders: S, waist: W, hips: H, arms: A } = body
  const c = 100
  const torso = [
    `M ${c - S + 4} 80`,
    `Q ${c} 68 ${c + S - 4} 80`,
    `Q ${c + S + 3} 86 ${c + S - 2} 106`,
    `Q ${c + W + 5} 140 ${c + W} 166`,
    `Q ${c + H + 3} 188 ${c + H} 210`,
    `L ${c + H - 8} 292 L ${c + 5} 292 L ${c + 2} 224 L ${c - 2} 224 L ${c - 5} 292 L ${c - H + 8} 292`,
    `L ${c - H} 210`,
    `Q ${c - H - 3} 188 ${c - W} 166`,
    `Q ${c - W - 5} 140 ${c - S + 2} 106`,
    `Q ${c - S - 3} 86 ${c - S + 4} 80 Z`,
  ].join(' ')
  const fill = after ? '#F5C518' : '#F2F0EA'
  const op = after ? 0.92 : 0.28
  const id = `g${S}${W}${H}${after ? 'a' : 'b'}`
  return (
    <svg viewBox="0 0 200 310" className="h-full w-full" aria-hidden="true" preserveAspectRatio="xMidYMax meet">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={fill} stopOpacity={op} />
          <stop offset="1" stopColor={fill} stopOpacity={op * 0.55} />
        </linearGradient>
      </defs>
      <g fill={`url(#${id})`} stroke="none">
        <ellipse cx={c} cy="40" rx="16" ry="20" />
        <rect x={c - 7} y="56" width="14" height="18" rx="4" />
        <path d={torso} />
      </g>
      <g stroke={`url(#${id})`} strokeLinecap="round" fill="none">
        <path d={`M ${c - S + 3} 92 Q ${c - S - 7} 150 ${c - S - 2} 208`} strokeWidth={A * 2} />
        <path d={`M ${c + S - 3} 92 Q ${c + S + 7} 150 ${c + S + 2} 208`} strokeWidth={A * 2} />
      </g>
      {after && (
        <g stroke="#0B0B0A" strokeOpacity=".35" strokeWidth="1.2" fill="none" strokeLinecap="round">
          <path d={`M ${c} 100 L ${c} 190`} />
          <path d={`M ${c - 9} 140 L ${c + 9} 140 M ${c - 9} 156 L ${c + 9} 156 M ${c - 8} 172 L ${c + 8} 172`} />
          <path d={`M ${c - S + 10} 100 Q ${c - 10} 120 ${c - 2} 112 M ${c + S - 10} 100 Q ${c + 10} 120 ${c + 2} 112`} />
        </g>
      )}
      {/* fita métrica na cintura */}
      <g stroke={after ? '#F5C518' : '#B9B6AC'} strokeWidth="1" fill="none" opacity=".9">
        <path d={`M ${c - W - 10} 166 L ${c + W + 10} 166`} strokeDasharray="2 3" />
        <path d={`M ${c - W - 10} 161 L ${c - W - 10} 171 M ${c + W + 10} 161 L ${c + W + 10} 171`} />
      </g>
      <line x1="20" y1="296" x2="180" y2="296" stroke="#F2F0EA" strokeOpacity=".15" />
    </svg>
  )
}
