import bgPhoto from '/slide20-bg.jpg';

const summaryRows = [
  ['', 'Гипергидроз', 'Кольца Венеры'],
  ['Метод', 'Ботулинотерапия', 'Бланширование'],
  ['Механизм', 'Блокировка сигнала к потовой железе', 'Расслабление платизмы'],
  ['Эффект', 'Сухость', 'Сглаживание складок'],
  ['Длительность', '6–9 месяцев', '4–6 месяцев'],
];

const principles = [
  'Дифференциальная диагностика',
  'Честность с пациентом',
  'Калибровка ожиданий',
  'Чёткие рекомендации',
  'Комплексный подход',
];

export default function Slide20() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 20%' }}
      />

      {/* ── Bright light overlay ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(110deg, rgba(255,250,246,0.96) 0%, rgba(253,242,232,0.92) 35%, rgba(250,232,215,0.75) 58%, rgba(240,215,190,0.30) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 130% 110% at 30% 55%, transparent 48%, rgba(180,110,55,0.16) 100%)',
        }}
      />

      {/* ── Top bar ── */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '1vh', background: 'linear-gradient(90deg, #C96852, #E8A878, #C96852)' }}
      />

      {/* ── Content ── */}
      <div
        className="relative flex flex-col h-full"
        style={{ paddingTop: '3.8vh', paddingLeft: '5.5vw', paddingRight: '5.5vw', paddingBottom: '1vh' }}
      >

        {/* ── Hero headline ── */}
        <div style={{ marginBottom: '2vh' }}>
          <p
            className="font-body uppercase tracking-widest"
            style={{ fontSize: '1.35vw', color: '#9E2810', fontWeight: 700, letterSpacing: '0.28em' }}
          >
            Заключение
          </p>
          <h2
            className="font-display font-extrabold leading-tight"
            style={{
              fontSize: '3.7vw',
              background: 'linear-gradient(100deg, #180400 0%, #6B1A06 50%, #180400 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              marginTop: '0.3vh',
            }}
          >
            Летние тревоги — под контролем профессионала
          </h2>
          <div style={{ marginTop: '0.8vh', width: '5vw', height: '0.28vh', background: '#C96852', borderRadius: '2px' }} />
        </div>

        {/* ── Summary table ── */}
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', marginBottom: '1.8vh' }}>
          <tbody>
            {summaryRows.map((row, i) => (
              <tr key={i}>
                {/* Row label */}
                <td
                  style={{
                    padding: '1.05vh 1.4vw',
                    fontSize: i === 0 ? '1.6vw' : '1.65vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: 700,
                    color: i === 0 ? '#FFF5EE' : '#7A2C10',
                    background: i === 0
                      ? 'rgba(180,65,35,0.82)'
                      : i % 2 === 0 ? 'rgba(255,248,242,0.88)' : 'rgba(252,235,220,0.88)',
                    backdropFilter: 'blur(8px)',
                    borderBottom: '1px solid rgba(201,104,82,0.20)',
                    width: '18%',
                    borderTopLeftRadius: i === 0 ? '0.6vw' : '0',
                    borderBottomLeftRadius: i === summaryRows.length - 1 ? '0.6vw' : '0',
                  }}
                >
                  {row[0]}
                </td>
                {/* Гипергидроз */}
                <td
                  style={{
                    padding: '1.05vh 1.4vw',
                    fontSize: i === 0 ? '1.6vw' : '1.65vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 500,
                    color: i === 0 ? '#FFF5EE' : '#120400',
                    background: i === 0
                      ? 'rgba(180,65,35,0.72)'
                      : i % 2 === 0 ? 'rgba(255,248,242,0.88)' : 'rgba(252,235,220,0.88)',
                    backdropFilter: 'blur(8px)',
                    borderBottom: '1px solid rgba(201,104,82,0.20)',
                    borderLeft: '1px solid rgba(201,104,82,0.18)',
                    width: '41%',
                  }}
                >
                  {row[1]}
                </td>
                {/* Кольца Венеры */}
                <td
                  style={{
                    padding: '1.05vh 1.4vw',
                    fontSize: i === 0 ? '1.6vw' : '1.65vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 500,
                    color: i === 0 ? '#FFF5EE' : '#120400',
                    background: i === 0
                      ? 'rgba(200,130,70,0.72)'
                      : i % 2 === 0 ? 'rgba(255,248,242,0.88)' : 'rgba(252,235,220,0.88)',
                    backdropFilter: 'blur(8px)',
                    borderBottom: '1px solid rgba(201,104,82,0.20)',
                    borderLeft: '1px solid rgba(201,104,82,0.18)',
                    borderTopRightRadius: i === 0 ? '0.6vw' : '0',
                    borderBottomRightRadius: i === summaryRows.length - 1 ? '0.6vw' : '0',
                    width: '41%',
                  }}
                >
                  {row[2]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* ── Key principles ── */}
        <div style={{ marginBottom: '2vh' }}>
          <p className="font-body font-bold" style={{ fontSize: '1.55vw', color: '#6B2010', marginBottom: '1.1vh', letterSpacing: '0.04em' }}>
            Ключевые принципы:
          </p>
          <div style={{ display: 'flex', gap: '1vw' }}>
            {principles.map((text, i) => (
              <div
                key={i}
                style={{
                  flex: 1,
                  background: i % 2 === 0
                    ? 'rgba(201,104,82,0.15)'
                    : 'rgba(212,160,120,0.14)',
                  backdropFilter: 'blur(10px)',
                  borderRadius: '0.7vw',
                  padding: '1.3vh 1vw',
                  textAlign: 'center',
                  borderTop: `0.28vw solid ${i % 2 === 0 ? '#C96852' : '#D4A078'}`,
                  boxShadow: '0 2px 14px rgba(180,80,30,0.12)',
                  border: `1px solid ${i % 2 === 0 ? 'rgba(201,104,82,0.30)' : 'rgba(212,160,120,0.28)'}`,
                  borderTopColor: i % 2 === 0 ? '#C96852' : '#D4A078',
                  borderTopWidth: '0.28vw',
                }}
              >
                <p
                  className="font-body font-semibold"
                  style={{ fontSize: '1.55vw', color: '#1A0600', lineHeight: 1.3 }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Author / closing block ── */}
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: '1.2vw',
            background: 'linear-gradient(105deg, #C96852 0%, #D4836A 38%, #E8A878 70%, #D4A078 100%)',
            boxShadow: '0 8px 40px rgba(180,70,30,0.28), 0 2px 8px rgba(0,0,0,0.08)',
          }}
        >
          {/* Inner highlight stripe */}
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'rgba(255,255,255,0.40)', borderRadius: '1.2vw 1.2vw 0 0' }} />
          {/* Decorative orb left */}
          <div style={{ position: 'absolute', width: '18vw', height: '18vw', borderRadius: '50%', background: 'rgba(255,255,255,0.07)', top: '-6vw', left: '-4vw', pointerEvents: 'none' }} />
          {/* Decorative orb right */}
          <div style={{ position: 'absolute', width: '14vw', height: '14vw', borderRadius: '50%', background: 'rgba(255,255,255,0.06)', bottom: '-4vw', right: '8vw', pointerEvents: 'none' }} />

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '2.2vh 2.8vw', position: 'relative' }}>
            {/* Left: author */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '1.6vw' }}>
              {/* Accent vertical line */}
              <div style={{ width: '0.3vw', height: '5.5vh', borderRadius: '2px', background: 'rgba(255,255,255,0.55)', flexShrink: 0 }} />
              <div>
                <p
                  className="font-display font-extrabold"
                  style={{ fontSize: '2.4vw', color: '#FFFFFF', lineHeight: 1.15, textShadow: '0 2px 16px rgba(100,30,10,0.30)' }}
                >
                  Карнаущенко Жасмин Ильдаровна
                </p>
                <p
                  className="font-body font-medium uppercase tracking-widest"
                  style={{ fontSize: '1.25vw', color: 'rgba(255,255,255,0.80)', letterSpacing: '0.28em', marginTop: '0.4vh' }}
                >
                  Врач-косметолог
                </p>
              </div>
            </div>

            {/* Center dot divider */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.5vh', opacity: 0.45 }}>
              <div style={{ width: '0.4vw', height: '0.4vw', borderRadius: '50%', background: '#fff' }} />
              <div style={{ width: '0.3vw', height: '0.3vw', borderRadius: '50%', background: '#fff' }} />
              <div style={{ width: '0.4vw', height: '0.4vw', borderRadius: '50%', background: '#fff' }} />
            </div>

            {/* Right: tagline */}
            <div style={{ textAlign: 'right', maxWidth: '30vw' }}>
              <p
                className="font-display font-bold italic"
                style={{ fontSize: '2vw', color: '#FFFFFF', lineHeight: 1.4, textShadow: '0 2px 14px rgba(100,30,10,0.25)' }}
              >
                Красота — это уверенность,
              </p>
              <p
                className="font-display font-bold italic"
                style={{ fontSize: '2vw', color: 'rgba(255,255,255,0.85)', lineHeight: 1.4 }}
              >
                которую вы заслуживаете
              </p>
            </div>
          </div>
        </div>

      </div>

      {/* ── Bottom bar ── */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: '0.55vh', background: 'linear-gradient(90deg, #C96852, #E8A878, #C96852)' }}
      />
    </div>
  );
}
