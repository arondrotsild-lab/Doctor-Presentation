import bgPhoto from '@assets/slide10-bg.jpg';

const bullets = [
  { text: 'Встречается в 5–10% случаев', accent: false },
  { text: 'Усиление потоотделения на других участках — спина, грудь, живот', accent: false },
  { text: 'Это не осложнение и не ошибка врача', accent: false },
  { text: 'Вариант физиологической реакции организма', accent: false },
  { text: 'Не опасен, обратим', accent: false },
  { text: 'Важно предупредить пациента ДО процедуры', accent: true },
];

const whyBullets = [
  'Чтобы пациент не испугался',
  'Чтобы сохранить доверие',
  'Чтобы пациент был готов',
];

export default function Slide10() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 20%' }}
      />

      {/* ── Lighter overlays (vs slide 9) ── */}
      {/* soft warm wash — much lighter left gradient */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(108deg, rgba(255,245,235,0.78) 0%, rgba(255,235,215,0.65) 40%, rgba(255,225,200,0.38) 65%, rgba(255,215,185,0.18) 100%)',
        }}
      />
      {/* edge vignette — subtle */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 120% 100% at 28% 50%, transparent 50%, rgba(180,100,40,0.18) 100%)',
        }}
      />

      {/* ── Highlight frame — glowing warm amber border ── */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          border: '0.25vw solid rgba(210,120,50,0.55)',
          borderRadius: '0.4vw',
          boxShadow:
            'inset 0 0 3vw rgba(220,130,50,0.18), 0 0 0 0.12vw rgba(255,180,80,0.35)',
        }}
      />

      {/* ── Top accent bar ── */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{
          height: '0.65vh',
          background: 'linear-gradient(90deg, #C96030, #E8A050, #C96030)',
          opacity: 0.95,
        }}
      />

      {/* ── "Важно знать" badge ── */}
      <div
        className="absolute"
        style={{
          top: '3.2vh',
          right: '4vw',
          background: 'linear-gradient(135deg, rgba(201,96,48,0.92), rgba(210,130,60,0.88))',
          borderRadius: '2vw',
          padding: '0.6vh 1.6vw',
          backdropFilter: 'blur(6px)',
          boxShadow: '0 2px 16px rgba(200,80,20,0.45), inset 0 1px 0 rgba(255,220,160,0.3)',
          border: '1px solid rgba(255,190,100,0.4)',
        }}
      >
        <p
          className="font-body font-bold uppercase tracking-widest"
          style={{ fontSize: '1.15vw', color: '#FFF5E0', letterSpacing: '0.2em' }}
        >
          ⚠ Важно знать
        </p>
      </div>

      {/* ── Content ── */}
      <div
        className="relative flex h-full"
        style={{ paddingLeft: '5vw', paddingRight: '4vw', paddingTop: '4vh', paddingBottom: '3vh' }}
      >
        {/* LEFT COLUMN */}
        <div className="flex flex-col" style={{ width: '53%', paddingRight: '3vw' }}>

          {/* Header */}
          <div style={{ marginBottom: '2vh' }}>
            <p
              className="font-body uppercase tracking-widest"
              style={{
                fontSize: '1.3vw', color: '#B05020', fontWeight: 700,
                letterSpacing: '0.25em',
                textShadow: '0 1px 6px rgba(255,255,255,0.8)',
              }}
            >
              Гипергидроз
            </p>
            <h2
              className="font-display font-bold leading-tight"
              style={{
                fontSize: '3.8vw', color: '#2C1005', marginTop: '0.5vh',
                textShadow: '0 1px 12px rgba(255,255,255,0.9), 0 2px 4px rgba(0,0,0,0.1)',
              }}
            >
              Компенсаторный<br />
              <span style={{ color: '#B05020' }}>гипергидроз</span>
            </h2>
            <div style={{ marginTop: '1vh', width: '5vw', height: '0.2vh', background: 'linear-gradient(90deg,#C96030,transparent)', borderRadius: '2px' }} />
          </div>

          {/* Bullets */}
          <div>
            {bullets.map(({ text, accent }, i) => (
              <div
                key={i}
                className="flex items-start"
                style={{
                  marginBottom: '1.3vh',
                  gap: '1vw',
                  padding: accent ? '1vh 1.2vw' : '0',
                  borderRadius: accent ? '0.5vw' : '0',
                  background: accent ? 'rgba(201,96,48,0.12)' : 'transparent',
                  border: accent ? '1px solid rgba(201,96,48,0.3)' : 'none',
                  backdropFilter: accent ? 'blur(4px)' : 'none',
                }}
              >
                <div
                  style={{
                    width: '0.55vw', height: '0.55vw', borderRadius: '50%',
                    background: accent ? '#C96030' : 'rgba(180,100,50,0.5)',
                    flexShrink: 0, marginTop: '0.75vh',
                    boxShadow: accent ? '0 0 6px rgba(201,96,48,0.6)' : 'none',
                  }}
                />
                <p
                  className="font-body"
                  style={{
                    fontSize: '1.85vw', lineHeight: 1.4,
                    fontWeight: accent ? 700 : 400,
                    color: accent ? '#8B2A05' : '#2C1005',
                    textShadow: '0 1px 8px rgba(255,255,255,0.7)',
                  }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT COLUMN — Why box */}
        <div className="flex flex-col justify-center" style={{ width: '47%' }}>
          <div
            style={{
              background: 'rgba(255,248,238,0.72)',
              backdropFilter: 'blur(14px)',
              borderRadius: '1vw',
              padding: '2.8vh 2.2vw',
              border: '1px solid rgba(210,130,60,0.35)',
              boxShadow:
                '0 8px 40px rgba(180,80,20,0.18), 0 2px 0 rgba(255,210,140,0.6) inset',
            }}
          >
            <p
              className="font-display font-bold"
              style={{
                fontSize: '2.1vw', color: '#8B2A05', marginBottom: '2vh',
                textShadow: '0 1px 4px rgba(255,255,255,0.6)',
              }}
            >
              Почему предупреждаем?
            </p>
            {whyBullets.map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '1.6vh', gap: '0.9vw' }}>
                <div
                  style={{
                    width: '0.5vw', height: '0.5vw', borderRadius: '50%',
                    background: '#D4804A', flexShrink: 0, marginTop: '0.8vh',
                  }}
                />
                <p
                  className="font-body"
                  style={{
                    fontSize: '1.9vw', color: '#2C1005', lineHeight: 1.4,
                    textShadow: '0 1px 4px rgba(255,255,255,0.5)',
                  }}
                >
                  {text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Signature ── */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.3vw', color: 'rgba(120,60,20,0.55)' }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
