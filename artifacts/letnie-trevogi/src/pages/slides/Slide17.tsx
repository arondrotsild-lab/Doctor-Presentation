import bgPhoto from '/slide17-bg.jpg';

const expectRows = [
  ['Случай', 'Результат'],
  ['Умеренные складки', 'Отличный результат'],
  ['Глубокие складки + избыток кожи', 'Улучшение, но не идеал'],
];

export default function Slide17() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 30%' }}
      />

      {/* ── Overlays for readability ── */}
      {/* Deep gradient covers entire left+center where content lives */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(108deg, rgba(12,5,2,0.94) 0%, rgba(20,8,3,0.86) 42%, rgba(18,8,3,0.60) 64%, rgba(10,4,1,0.28) 100%)',
        }}
      />
      {/* Cinematic vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 115% 95% at 32% 50%, transparent 38%, rgba(4,1,0,0.68) 100%)',
        }}
      />
      {/* Subtle warm tint */}
      <div className="absolute inset-0" style={{ background: 'rgba(160,65,25,0.07)' }} />

      {/* ── Top accent bar ── */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '0.7vh', background: 'linear-gradient(90deg, #D4A078, #C96852, #D4A078)', opacity: 0.95 }}
      />

      {/* ── Content ── */}
      <div
        className="relative flex flex-col h-full"
        style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '3.5vh' }}
      >

        {/* Header */}
        <div style={{ marginBottom: '1.8vh' }}>
          <p
            className="font-body uppercase tracking-widest"
            style={{ fontSize: '1.5vw', color: '#E8B890', fontWeight: 700, letterSpacing: '0.25em', textShadow: '0 0 18px rgba(232,184,144,0.5)' }}
          >
            Кольца Венеры
          </p>
          <h2
            className="font-display font-bold leading-tight"
            style={{
              fontSize: '4vw',
              color: '#FFFFFF',
              marginTop: '0.5vh',
              textShadow: '0 2px 28px rgba(0,0,0,0.9), 0 0 50px rgba(200,120,60,0.2)',
            }}
          >
            Реалистичные ожидания
          </h2>
          <p className="font-body" style={{ fontSize: '1.9vw', color: '#F0C8A0', marginTop: '0.4vh', textShadow: '0 1px 12px rgba(0,0,0,0.8)' }}>
            Важно калибровать ожидания!
          </p>
          <div style={{ marginTop: '1vh', width: '5vw', height: '0.22vh', background: 'linear-gradient(90deg, #D4A078, transparent)', borderRadius: '2px' }} />
        </div>

        {/* Two columns */}
        <div className="flex" style={{ gap: '3.5vw', flex: 1 }}>

          {/* Left: Table + NOT section */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>

            {/* Table */}
            <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', marginBottom: '2vh' }}>
              <tbody>
                {expectRows.map((row, i) => (
                  <tr key={i}>
                    <td
                      style={{
                        padding: '1.7vh 1.6vw',
                        fontSize: i === 0 ? '1.8vw' : '1.95vw',
                        fontFamily: 'var(--font-body-family)',
                        fontWeight: i === 0 ? 700 : 400,
                        color: i === 0 ? '#FFF5EC' : '#FFFFFF',
                        background: i === 0
                          ? 'rgba(201,104,82,0.80)'
                          : 'rgba(255,255,255,0.10)',
                        backdropFilter: 'blur(10px)',
                        borderBottom: '1px solid rgba(212,160,120,0.25)',
                        width: '55%',
                        borderTopLeftRadius: i === 0 ? '0.6vw' : '0',
                        borderBottomLeftRadius: i === expectRows.length - 1 ? '0.6vw' : '0',
                        textShadow: '0 1px 8px rgba(0,0,0,0.7)',
                      }}
                    >
                      {row[0]}
                    </td>
                    <td
                      style={{
                        padding: '1.7vh 1.6vw',
                        fontSize: i === 0 ? '1.8vw' : '1.95vw',
                        fontFamily: 'var(--font-body-family)',
                        fontWeight: i === 0 ? 700 : 600,
                        color: i === 0 ? '#FFF5EC' : '#FFE8CC',
                        background: i === 0
                          ? 'rgba(201,104,82,0.70)'
                          : 'rgba(255,255,255,0.06)',
                        backdropFilter: 'blur(10px)',
                        borderBottom: '1px solid rgba(212,160,120,0.25)',
                        borderLeft: '1px solid rgba(212,160,120,0.20)',
                        borderTopRightRadius: i === 0 ? '0.6vw' : '0',
                        borderBottomRightRadius: i === expectRows.length - 1 ? '0.6vw' : '0',
                        textShadow: '0 1px 8px rgba(0,0,0,0.7)',
                      }}
                    >
                      {row[1]}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>

            {/* NOT section */}
            <div
              style={{
                background: 'rgba(255,255,255,0.08)',
                backdropFilter: 'blur(12px)',
                borderRadius: '1vw',
                padding: '2vh 2vw',
                borderLeft: '0.4vw solid rgba(212,160,120,0.6)',
                border: '1px solid rgba(212,160,120,0.18)',
              }}
            >
              <p className="font-body font-semibold" style={{ fontSize: '1.9vw', color: '#F0C8A0', marginBottom: '1.2vh', textShadow: '0 1px 10px rgba(0,0,0,0.7)' }}>
                Бланширование — это НЕ:
              </p>
              {[
                'Подтяжка овала',
                'Удаление второго подбородка',
                'Коррекция брылей',
              ].map((text, i) => (
                <div key={i} className="flex items-center" style={{ marginBottom: '0.9vh', gap: '0.9vw' }}>
                  <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0, boxShadow: '0 0 6px rgba(212,160,120,0.5)' }} />
                  <p className="font-body" style={{ fontSize: '1.85vw', color: '#FFE0C8', textShadow: '0 1px 8px rgba(0,0,0,0.7)' }}>{text}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Quote */}
          <div style={{ width: '36vw', display: 'flex', alignItems: 'center' }}>
            <div
              style={{
                background: 'rgba(201,104,82,0.22)',
                backdropFilter: 'blur(14px)',
                borderRadius: '1vw',
                padding: '3.5vh 2.5vw',
                borderLeft: '0.4vw solid #D4A078',
                border: '1px solid rgba(212,160,120,0.35)',
                boxShadow: '0 6px 36px rgba(0,0,0,0.45), inset 0 1px 0 rgba(255,200,150,0.12)',
              }}
            >
              <p
                className="font-body font-semibold"
                style={{ fontSize: '1.7vw', color: '#F0C8A0', textTransform: 'uppercase', letterSpacing: '0.12em', marginBottom: '2vh', textShadow: '0 0 16px rgba(240,200,160,0.4)' }}
              >
                Говорим честно:
              </p>
              <p
                className="font-display"
                style={{ fontSize: '2.2vw', color: '#FFFFFF', lineHeight: 1.55, fontStyle: 'italic', textShadow: '0 2px 18px rgba(0,0,0,0.8)' }}
              >
                «Мы сделаем лучше, но для идеала могут потребоваться другие методы»
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* ── Signature ── */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: 'rgba(212,160,120,0.50)', textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
