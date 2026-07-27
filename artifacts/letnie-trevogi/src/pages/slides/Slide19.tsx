import bgPhoto from '/slide19-bg.jpg';

const leftBullets = [
  { icon: '◆', text: 'Горизонтальные складки на шее' },
  { icon: '◆', text: 'Создаются гипертонусом платизмы' },
  { icon: '◆', text: 'Бланширование — ботулотоксин в платизму' },
  { icon: '◆', text: 'Мышца расслабляется — складки сглаживаются' },
];

const rightBullets = [
  { icon: '◆', text: 'Эффект через 1–2 недели, на 4–6 месяцев' },
  { icon: '◆', text: 'Важны реалистичные ожидания' },
  { icon: '◆', text: 'Уход + осанка — поддерживают результат' },
];

export default function Slide19() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 25%' }}
      />

      {/* ── Light overlays — bright warm tones ── */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(112deg, rgba(255,248,242,0.95) 0%, rgba(252,238,224,0.90) 38%, rgba(248,228,208,0.70) 60%, rgba(235,210,185,0.28) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 130% 110% at 32% 50%, transparent 48%, rgba(180,110,60,0.18) 100%)',
        }}
      />

      {/* ── Top accent bar ── */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '0.7vh', background: 'linear-gradient(90deg, #C96852, #E8A878, #C96852)' }}
      />

      {/* ── Content ── */}
      <div
        className="relative flex flex-col h-full"
        style={{ paddingTop: '4vh', paddingLeft: '5.5vw', paddingRight: '5.5vw', paddingBottom: '2vh' }}
      >

        {/* Header */}
        <div style={{ marginBottom: '2vh' }}>
          <p
            className="font-body uppercase tracking-widest"
            style={{ fontSize: '1.4vw', color: '#A02A10', fontWeight: 700, letterSpacing: '0.26em' }}
          >
            Кольца Венеры
          </p>
          <h2
            className="font-display font-bold leading-tight"
            style={{ fontSize: '3.8vw', color: '#120400', marginTop: '0.4vh' }}
          >
            Ключевые тезисы
          </h2>
          <div style={{ marginTop: '0.8vh', width: '5vw', height: '0.28vh', background: '#C96852', borderRadius: '2px' }} />
        </div>

        {/* Two columns of bullets */}
        <div className="flex" style={{ gap: '2.5vw', flex: 1 }}>

          {/* Left column */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.2vh' }}>
            {leftBullets.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.1vw',
                  padding: '1.4vh 1.6vw',
                  borderRadius: '0.7vw',
                  background: 'rgba(255,245,238,0.88)',
                  backdropFilter: 'blur(10px)',
                  borderLeft: '0.35vw solid #C96852',
                  boxShadow: '0 3px 18px rgba(180,80,30,0.13), 0 1px 4px rgba(0,0,0,0.06)',
                }}
              >
                <span style={{ color: '#C96852', fontSize: '0.9vw', flexShrink: 0 }}>{item.icon}</span>
                <p className="font-body font-medium" style={{ fontSize: '1.9vw', color: '#180600', lineHeight: 1.35 }}>{item.text}</p>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{ width: '1px', background: 'rgba(201,104,82,0.25)', alignSelf: 'stretch', margin: '1vh 0' }} />

          {/* Right column */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: '1.2vh' }}>
            {rightBullets.map((item, i) => (
              <div
                key={i}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1.1vw',
                  padding: '1.4vh 1.6vw',
                  borderRadius: '0.7vw',
                  background: 'rgba(255,245,238,0.88)',
                  backdropFilter: 'blur(10px)',
                  borderLeft: '0.35vw solid #D4A078',
                  boxShadow: '0 3px 18px rgba(180,100,40,0.11), 0 1px 4px rgba(0,0,0,0.05)',
                }}
              >
                <span style={{ color: '#D4A078', fontSize: '0.9vw', flexShrink: 0 }}>{item.icon}</span>
                <p className="font-body font-medium" style={{ fontSize: '1.9vw', color: '#180600', lineHeight: 1.35 }}>{item.text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Hero closing statement ── */}
        <div
          style={{
            marginTop: '2.4vh',
            padding: '2.2vh 3vw',
            borderRadius: '1.1vw',
            background: 'linear-gradient(100deg, rgba(201,104,82,0.14) 0%, rgba(228,168,120,0.18) 100%)',
            backdropFilter: 'blur(14px)',
            border: '1.5px solid rgba(201,104,82,0.40)',
            boxShadow: '0 6px 36px rgba(180,70,30,0.16), inset 0 1px 0 rgba(255,220,180,0.5)',
            textAlign: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Subtle glow strip top */}
          <div style={{
            position: 'absolute', top: 0, left: '10%', right: '10%', height: '2px',
            background: 'linear-gradient(90deg, transparent, #C96852, transparent)',
            borderRadius: '2px',
          }} />
          <p
            className="font-display font-extrabold"
            style={{
              fontSize: '3.2vw',
              background: 'linear-gradient(100deg, #8C2008 0%, #C96852 45%, #A03818 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '0.01em',
              lineHeight: 1.2,
              textShadow: 'none',
            }}
          >
            Мы даём пациенту уверенность!
          </p>
        </div>
      </div>

      {/* ── Signature ── */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.5vh', right: '3vw', fontSize: '1.3vw', color: '#8A5030', opacity: 0.70 }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
