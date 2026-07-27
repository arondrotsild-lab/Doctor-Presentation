import bgPhoto from '@assets/slide12-bg.jpg';

const leftBullets = [
  'Патологическое усиленное потоотделение',
  'Первичный — показание для ботулинотерапии',
  'Вторичный — требует обследования',
  'Ботулотоксин блокирует сигнал к потовой железе',
];

const rightBullets = [
  'Работаем локально — терморегуляция не нарушается',
  'Эффект через 1–2 недели, на 6–9 месяцев',
  'Компенсаторный гипергидроз — предупреждаем',
  'Режим: 4 часа + 2 недели без тепла',
];

export default function Slide12() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 20%' }}
      />

      {/* ── Overlays: keep photo bright but readable ── */}
      {/* warm white wash from left where text lives */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(108deg, rgba(255,248,235,0.88) 0%, rgba(255,242,220,0.78) 38%, rgba(255,235,200,0.50) 58%, rgba(255,225,180,0.15) 100%)',
      }} />
      {/* subtle top vignette */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, rgba(180,100,30,0.12) 0%, transparent 15%, transparent 80%, rgba(140,70,10,0.18) 100%)',
      }} />

      {/* ── Top accent bar ── */}
      <div className="absolute top-0 left-0 right-0" style={{
        height: '0.65vh',
        background: 'linear-gradient(90deg, #C96030, #E8A050, #F0C070, #E8A050, #C96030)',
      }} />

      {/* ── Content ── */}
      <div className="relative flex flex-col h-full" style={{
        paddingLeft: '5.5vw', paddingRight: '5.5vw',
        paddingTop: '4vh', paddingBottom: '3.5vh',
      }}>

        {/* Header */}
        <div style={{ marginBottom: '2.2vh' }}>
          <p className="font-body uppercase tracking-widest" style={{
            fontSize: '1.3vw', color: '#B05020', fontWeight: 700,
            letterSpacing: '0.28em',
            textShadow: '0 1px 6px rgba(255,255,255,0.9)',
          }}>
            Гипергидроз
          </p>
          <h2 className="font-display font-bold leading-tight" style={{
            fontSize: '4vw', color: '#2C1005', marginTop: '0.4vh',
            textShadow: '0 1px 14px rgba(255,255,255,0.95), 0 2px 6px rgba(0,0,0,0.08)',
          }}>
            Ключевые тезисы
          </h2>
          <div style={{
            marginTop: '1vh', width: '5vw', height: '0.22vh',
            background: 'linear-gradient(90deg, #C96030, transparent)',
            borderRadius: '2px',
          }} />
        </div>

        {/* Two-column bullets */}
        <div className="flex" style={{ gap: '3vw', flex: 1 }}>
          {/* Left */}
          <div style={{ flex: 1 }}>
            {leftBullets.map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '1.6vh', gap: '0.9vw' }}>
                <div style={{
                  width: '0.5vw', height: '0.5vw', borderRadius: '50%',
                  background: '#C96030', flexShrink: 0, marginTop: '0.75vh',
                  boxShadow: '0 0 4px rgba(200,80,20,0.4)',
                }} />
                <p className="font-body" style={{
                  fontSize: '1.9vw', color: '#2C1005', lineHeight: 1.45,
                  textShadow: '0 1px 8px rgba(255,255,255,0.8)',
                }}>{text}</p>
              </div>
            ))}
          </div>

          {/* Divider */}
          <div style={{
            width: '1px',
            background: 'linear-gradient(180deg, transparent, rgba(200,100,40,0.35) 20%, rgba(200,100,40,0.35) 80%, transparent)',
            alignSelf: 'stretch',
          }} />

          {/* Right */}
          <div style={{ flex: 1 }}>
            {rightBullets.map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '1.6vh', gap: '0.9vw' }}>
                <div style={{
                  width: '0.5vw', height: '0.5vw', borderRadius: '50%',
                  background: '#C96030', flexShrink: 0, marginTop: '0.75vh',
                  boxShadow: '0 0 4px rgba(200,80,20,0.4)',
                }} />
                <p className="font-body" style={{
                  fontSize: '1.9vw', color: '#2C1005', lineHeight: 1.45,
                  textShadow: '0 1px 8px rgba(255,255,255,0.8)',
                }}>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ── Closing statement banner ── */}
        <div style={{
          background: 'linear-gradient(105deg, rgba(201,96,48,0.92), rgba(220,130,50,0.88))',
          backdropFilter: 'blur(8px)',
          borderRadius: '0.9vw',
          padding: '2.2vh 2.8vw',
          textAlign: 'center',
          border: '1px solid rgba(255,200,100,0.45)',
          boxShadow: '0 6px 40px rgba(180,70,10,0.35), 0 1px 0 rgba(255,230,150,0.4) inset',
        }}>
          <p className="font-display font-bold" style={{
            fontSize: '2.8vw', color: '#FFFFFF',
            textShadow: '0 2px 20px rgba(180,70,0,0.6), 0 1px 4px rgba(0,0,0,0.2)',
            letterSpacing: '0.01em',
          }}>
            Мы даём пациенту свободу!
          </p>
        </div>
      </div>

      {/* ── Signature ── */}
      <p className="absolute font-body italic" style={{
        bottom: '1.8vh', right: '3vw',
        fontSize: '1.3vw', color: 'rgba(120,60,15,0.50)',
      }}>
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
