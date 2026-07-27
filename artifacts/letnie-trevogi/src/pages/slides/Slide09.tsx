import bgPhoto from '@assets/slide09-bg.jpg';

const zoneRows = [
  ['Зона', 'Эффективность'],
  ['Подмышки', '80–100% сухости'],
  ['Ладони', 'Высокая, но чуть ниже'],
  ['Стопы', 'Хорошая, индивидуально'],
];

const timeRows = [
  { label: 'Первые изменения', value: '3–5 дней', accent: false },
  { label: 'Полный результат', value: '10–14 дней', accent: false },
  { label: 'Длительность эффекта', value: '6–9 месяцев', accent: true },
  { label: 'При регулярных процедурах', value: 'интервал растёт', accent: false },
];

export default function Slide09() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 30%' }}
      />

      {/* ── Layered overlays for depth + readability ── */}
      {/* deep gradient from left — where text lives */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(10,5,2,0.92) 0%, rgba(20,8,4,0.82) 38%, rgba(18,8,4,0.55) 62%, rgba(12,5,2,0.30) 100%)',
        }}
      />
      {/* warm cinematic vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 110% 95% at 30% 50%, transparent 40%, rgba(5,2,1,0.65) 100%)',
        }}
      />
      {/* subtle warm tint over whole slide */}
      <div
        className="absolute inset-0"
        style={{ background: 'rgba(180,80,40,0.08)' }}
      />

      {/* ── Top accent bar ── */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '0.6vh', background: 'linear-gradient(90deg, #FF7A54, #FFBF8A, #FF7A54)', opacity: 0.9 }}
      />

      {/* ── Content ── */}
      <div
        className="relative flex h-full"
        style={{ paddingLeft: '5vw', paddingRight: '4vw', paddingTop: '4vh', paddingBottom: '3vh' }}
      >
        {/* LEFT COLUMN */}
        <div className="flex flex-col justify-between" style={{ width: '50%', paddingRight: '3vw' }}>

          {/* Header */}
          <div>
            <p
              className="font-body uppercase tracking-widest"
              style={{ fontSize: '1.3vw', color: '#FF9A6C', fontWeight: 700, letterSpacing: '0.3em', textShadow: '0 0 20px rgba(255,120,60,0.6)' }}
            >
              Гипергидроз
            </p>
            <h2
              className="font-display font-bold leading-tight"
              style={{
                fontSize: '4.2vw',
                color: '#FFFFFF',
                marginTop: '0.6vh',
                textShadow: '0 2px 30px rgba(0,0,0,0.8), 0 0 60px rgba(255,100,40,0.25)',
              }}
            >
              Эффективность<br />
              <span style={{ color: '#FFD0A8' }}>и длительность</span>
            </h2>
            <p
              className="font-body"
              style={{ fontSize: '1.8vw', color: '#FFB48A', marginTop: '0.8vh', textShadow: '0 1px 12px rgba(0,0,0,0.7)' }}
            >
              Что получает пациент:
            </p>
            <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.2vh', background: 'linear-gradient(90deg,#FF7A54,transparent)', borderRadius: '2px' }} />
          </div>

          {/* Zone table */}
          <div style={{ marginTop: '2vh' }}>
            {zoneRows.map((row, i) => (
              <div
                key={i}
                className="flex items-stretch"
                style={{
                  marginBottom: i === 0 ? '0.5vh' : '0.6vh',
                  borderRadius: '0.5vw',
                  overflow: 'hidden',
                  background: i === 0
                    ? 'linear-gradient(90deg, rgba(201,80,50,0.85), rgba(200,100,60,0.75))'
                    : 'rgba(255,255,255,0.06)',
                  backdropFilter: 'blur(6px)',
                  border: i === 0 ? 'none' : '1px solid rgba(255,160,100,0.15)',
                  boxShadow: i === 0 ? '0 4px 20px rgba(200,70,30,0.35)' : '0 1px 8px rgba(0,0,0,0.3)',
                }}
              >
                <div
                  style={{
                    width: '52%',
                    padding: '1.3vh 1.5vw',
                    fontSize: i === 0 ? '1.7vw' : '1.9vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 400,
                    color: i === 0 ? '#FFFFFF' : '#FFD0B0',
                    textShadow: '0 1px 8px rgba(0,0,0,0.5)',
                    borderRight: '1px solid rgba(255,255,255,0.1)',
                  }}
                >
                  {row[0]}
                </div>
                <div
                  style={{
                    flex: 1,
                    padding: '1.3vh 1.5vw',
                    fontSize: i === 0 ? '1.7vw' : '1.9vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 600,
                    color: i === 0 ? '#FFE8CC' : '#FFFFFF',
                    textShadow: '0 1px 8px rgba(0,0,0,0.5)',
                  }}
                >
                  {row[1]}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN — Time */}
        <div className="flex flex-col justify-center" style={{ width: '50%' }}>
          <p
            className="font-body font-semibold"
            style={{ fontSize: '1.7vw', color: '#FF9A6C', marginBottom: '1.5vh', textShadow: '0 0 20px rgba(255,100,40,0.5)' }}
          >
            Сроки результата:
          </p>
          {timeRows.map(({ label, value, accent }, i) => (
            <div
              key={i}
              className="flex items-center justify-between"
              style={{
                padding: '1.4vh 1.6vw',
                marginBottom: '0.9vh',
                borderRadius: '0.6vw',
                background: accent
                  ? 'linear-gradient(90deg, rgba(201,80,50,0.55), rgba(180,60,30,0.45))'
                  : 'rgba(255,255,255,0.05)',
                backdropFilter: 'blur(8px)',
                border: accent
                  ? '1px solid rgba(255,120,70,0.5)'
                  : '1px solid rgba(255,180,120,0.12)',
                boxShadow: accent
                  ? '0 4px 24px rgba(200,60,20,0.4), inset 0 1px 0 rgba(255,180,100,0.2)'
                  : '0 2px 10px rgba(0,0,0,0.3)',
              }}
            >
              <p
                className="font-body"
                style={{
                  fontSize: '1.75vw',
                  color: accent ? '#FFD5B0' : '#FFBF90',
                  textShadow: '0 1px 10px rgba(0,0,0,0.6)',
                }}
              >
                {label}
              </p>
              <p
                className="font-body font-bold"
                style={{
                  fontSize: '1.85vw',
                  color: accent ? '#FFFFFF' : '#FFE8CC',
                  textShadow: accent
                    ? '0 0 20px rgba(255,120,60,0.8), 0 2px 12px rgba(0,0,0,0.6)'
                    : '0 1px 10px rgba(0,0,0,0.6)',
                  letterSpacing: '0.01em',
                }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ── Signature ── */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.3vw', color: 'rgba(255,200,160,0.45)' }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
