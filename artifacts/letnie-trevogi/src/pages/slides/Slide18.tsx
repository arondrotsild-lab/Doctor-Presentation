import bgPhoto from '/slide18-bg.jpg';

export default function Slide18() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 30%' }}
      />

      {/* ── Light overlays — noticeably brighter than slide 17 ── */}
      {/* Warm cream wash, left-heavy */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(108deg, rgba(253,243,235,0.93) 0%, rgba(249,231,212,0.88) 42%, rgba(243,218,195,0.60) 65%, rgba(230,200,175,0.22) 100%)',
        }}
      />
      {/* Gentle vignette only at edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 130% 110% at 30% 50%, transparent 45%, rgba(160,100,60,0.22) 100%)',
        }}
      />

      {/* ── Top accent bar ── */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '0.7vh', background: 'linear-gradient(90deg, #D4A078, #C96852, #D4A078)' }}
      />

      {/* ── Content ── */}
      <div
        className="relative flex flex-col h-full"
        style={{ paddingTop: '3.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '3.5vh' }}
      >

        {/* Header */}
        <div style={{ marginBottom: '1.5vh' }}>
          <p
            className="font-body uppercase tracking-widest"
            style={{ fontSize: '1.5vw', color: '#9E2C14', fontWeight: 700, letterSpacing: '0.22em' }}
          >
            Кольца Венеры
          </p>
          <h2
            className="font-display font-bold leading-tight"
            style={{ fontSize: '3.8vw', color: '#120400', marginTop: '0.4vh' }}
          >
            Временные эффекты и режим
          </h2>
          <div style={{ marginTop: '0.9vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
        </div>

        {/* Two columns */}
        <div className="flex" style={{ gap: '3vw', flex: 1 }}>

          {/* Left: two cards */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.8vh' }}>

            {/* Temporary effects */}
            <div
              style={{
                background: 'rgba(251,229,213,0.88)',
                backdropFilter: 'blur(10px)',
                borderRadius: '1vw',
                padding: '2vh 1.8vw',
                borderLeft: '0.4vw solid #C96852',
                boxShadow: '0 3px 20px rgba(180,80,40,0.14)',
              }}
            >
              <p className="font-body font-semibold" style={{ fontSize: '1.8vw', color: '#8C1E08', marginBottom: '1.2vh' }}>
                Временные явления (1–2 недели):
              </p>
              {[
                'Лёгкая слабость мышц шеи',
                'Сложность поднять голову с подушки',
                'Сложность пить через трубочку',
              ].map((text, i) => (
                <div key={i} className="flex items-start" style={{ marginBottom: '0.9vh', gap: '0.8vw' }}>
                  <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#C96852', flexShrink: 0, marginTop: '0.7vh' }} />
                  <p className="font-body" style={{ fontSize: '1.85vw', color: '#1A0600', lineHeight: 1.4 }}>{text}</p>
                </div>
              ))}
              <p className="font-body font-semibold" style={{ fontSize: '1.8vw', color: '#7A3020', marginTop: '0.9vh' }}>
                Это нормально! Проходит самостоятельно.
              </p>
            </div>

            {/* Recommendations */}
            <div
              style={{
                background: 'rgba(251,232,218,0.84)',
                backdropFilter: 'blur(10px)',
                borderRadius: '1vw',
                padding: '2vh 1.8vw',
                borderLeft: '0.4vw solid #D4A078',
                boxShadow: '0 3px 20px rgba(180,100,50,0.12)',
              }}
            >
              <p className="font-body font-semibold" style={{ fontSize: '1.8vw', color: '#7A3810', marginBottom: '1.2vh' }}>
                Дополнительные рекомендации:
              </p>
              {[
                'Ежедневное увлажнение шеи',
                'SPF ежедневно',
                'Контроль осанки',
                'Упражнения для шеи',
              ].map((text, i) => (
                <div key={i} className="flex items-start" style={{ marginBottom: '0.8vh', gap: '0.8vw' }}>
                  <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0, marginTop: '0.7vh' }} />
                  <p className="font-body" style={{ fontSize: '1.85vw', color: '#1A0600', lineHeight: 1.4 }}>{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Regimen table */}
          <div style={{ width: '42vw', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p className="font-body font-semibold" style={{ fontSize: '1.8vw', color: '#6B2E10', marginBottom: '1.4vh' }}>
              Режим после процедуры:
            </p>
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
              <tbody>
                {[
                  ['Время', 'Ограничения'],
                  ['Первые 4 часа', 'Не наклоняться, не ложиться, без активности'],
                  ['Первые 2 недели', 'Сауна, баня, солярий, горячий душ, спорт — исключить'],
                ].map((row, i) => (
                  <tr key={i}>
                    <td
                      style={{
                        padding: '1.6vh 1.5vw',
                        fontSize: i === 0 ? '1.75vw' : '1.85vw',
                        fontFamily: 'var(--font-body-family)',
                        fontWeight: i === 0 ? 700 : 600,
                        color: i === 0 ? '#FFF5EE' : '#1A0600',
                        background: i === 0
                          ? 'rgba(180,70,40,0.82)'
                          : 'rgba(251,229,213,0.82)',
                        backdropFilter: 'blur(8px)',
                        borderBottom: '1px solid rgba(212,160,120,0.35)',
                        width: '35%',
                        borderTopLeftRadius: i === 0 ? '0.6vw' : '0',
                        borderBottomLeftRadius: i === 2 ? '0.6vw' : '0',
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {row[0]}
                    </td>
                    <td
                      style={{
                        padding: '1.6vh 1.5vw',
                        fontSize: i === 0 ? '1.75vw' : '1.8vw',
                        fontFamily: 'var(--font-body-family)',
                        fontWeight: i === 0 ? 700 : 400,
                        color: i === 0 ? '#FFF5EE' : '#1A0600',
                        background: i === 0
                          ? 'rgba(180,70,40,0.72)'
                          : 'rgba(253,244,236,0.82)',
                        backdropFilter: 'blur(8px)',
                        borderBottom: '1px solid rgba(212,160,120,0.35)',
                        borderLeft: '1px solid rgba(212,160,120,0.25)',
                        borderTopRightRadius: i === 0 ? '0.6vw' : '0',
                        borderBottomRightRadius: i === 2 ? '0.6vw' : '0',
                      }}
                    >
                      {row[1]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* ── Signature ── */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#7A4830', opacity: 0.75 }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
