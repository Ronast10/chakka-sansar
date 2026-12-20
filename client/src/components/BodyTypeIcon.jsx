const shapes = {
  SUV: {
    body: 'M14 76 L14 50 Q14 45 20 44 L32 42 L38 24 Q39 20 44 20 L128 20 Q133 20 136 24 L150 44 L176 48 Q186 50 186 58 L186 76 Z',
    glass: 'M43 40 L47 27 L128 27 L140 40 Z',
    lines: 'M44 15 L126 15 M72 27 L72 40 M104 27 L104 40 M112 52 L124 52',
    wheels: [52, 150],
    r: 12,
  },
  Crossover: {
    body: 'M14 76 L14 56 Q14 52 20 51 L40 48 L58 28 Q61 24 66 24 L122 24 Q128 24 132 28 L150 48 L176 51 Q186 53 186 60 L186 76 Z',
    glass: 'M52 45 L62 31 L122 31 L135 45 Z',
    lines: 'M90 31 L90 45 M104 57 L116 57',
    wheels: [52, 150],
    r: 11.5,
  },
  Sedan: {
    body: 'M12 76 L12 62 Q12 57 18 56 L44 53 L64 33 Q67 30 72 30 L116 30 Q122 30 126 34 L146 53 L176 56 Q188 58 188 64 L188 76 Z',
    glass: 'M68 50 L75 36 L114 36 L126 50 Z',
    lines: 'M94 36 L94 50 M104 60 L116 60',
    wheels: [48, 152],
    r: 11,
  },
  Hatchback: {
    body: 'M16 76 L16 60 Q16 56 22 55 L34 53 L50 31 Q53 28 58 28 L112 28 Q118 28 122 32 L142 53 L172 56 Q184 58 184 64 L184 76 Z',
    glass: 'M46 50 L55 34 L110 34 L124 50 Z',
    lines: 'M80 34 L80 50 M98 60 L110 60',
    wheels: [48, 148],
    r: 11,
  },
  MPV: {
    body: 'M12 76 L12 48 Q12 44 18 43 L30 40 Q44 22 62 22 L130 22 Q138 22 144 28 L166 50 L178 52 Q188 54 188 62 L188 76 Z',
    glass: 'M37 40 L48 27 L130 27 L148 41 Z',
    lines: 'M72 27 L72 41 M104 27 L104 41 M112 56 L124 56',
    wheels: [50, 150],
    r: 11,
  },
}

// Simple side-view car drawings. Colour follows the text colour (currentColor).
export default function BodyTypeIcon({ type, className = '' }) {
  const s = shapes[type] || shapes.Sedan

  return (
    <svg
      viewBox="0 0 200 100"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <ellipse cx="100" cy="89" rx="78" ry="3" fill="currentColor" opacity="0.08" stroke="none" />
      <path d={s.body} fill="#fff" />
      <path d={s.glass} fill="#e0f2fe" />
      <path d={s.lines} />
      {s.wheels.map((x) => (
        <g key={x}>
          <circle cx={x} cy="76" r={s.r} fill="currentColor" />
          <circle cx={x} cy="76" r={s.r * 0.45} fill="#fff" stroke="none" />
        </g>
      ))}
    </svg>
  )
}