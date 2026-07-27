import body3d from '@assets/generated_images/slide08-3d-body.jpg';

const BAR = (
  <div
    className="absolute top-0 left-0 right-0"
    style={{ height: '0.7vh', background: 'linear-gradient(90deg, #C96852, #D4A078)' }}
  />
);

const SIG = (
  <p
    className="absolute font-body italic"
    style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#F0C8B0', opacity: 0.85 }}
  >
    Карнаущенко Жасмин Ильдаровна
  </p>
);

const bullets = [
  'Работаем строго локально',
  'На теле — несколько миллионов потовых желёз',
  'В подмышечной области — несколько сотен / тысяча',
  'Отключаем только локальную зону',
  'Терморегуляция сохраняется через другие участки тела',
];

export default function Slide08() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#1e0a04' }}
    >
      {/* 3D body background */}
      <img
        src={body3d}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ objectPosition: 'center center' }}
      />

      {/* Warm semi-transparent overlay */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(155deg, rgba(253,241,232,0.42) 0%, rgba(247,227,208,0.35) 55%, rgba(240,212,188,0.38) 100%)' }}
      />

      {BAR}

      {/* Header */}
      <div style={{ position: 'relative', paddingTop: '4vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.6vh]"
          style={{ fontSize: '1.5vw', color: '#C96852', fontWeight: 700, letterSpacing: '0.2em', textShadow: '0 1px 8px rgba(255,241,232,0.8)' }}
        >
          Гипергидроз
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '3.8vw', color: '#2C1A10', textShadow: '0 2px 14px rgba(255,241,232,0.7)' }}
        >
          Не влияет на терморегуляцию!
        </h2>
        <div style={{ marginTop: '1vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
      </div>

      {/* Two-column content */}
      <div
        className="flex"
        style={{ position: 'relative', paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1.2vh', gap: '2.5vw' }}
      >
        {/* Left: bullet list on glass panel */}
        <div
          style={{
            flex: 1,
            background: 'rgba(253,241,232,0.72)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1.2vw',
            padding: '2.2vh 2vw',
            border: '1px solid rgba(201,104,82,0.20)',
            boxShadow: '0 0.4vw 2vw rgba(121,73,49,0.14)',
          }}
        >
          {bullets.map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.7vh', gap: '1vw' }}>
              <div
                style={{
                  width: '0.5vw', height: '0.5vw', borderRadius: '50%',
                  background: '#C96852', flexShrink: 0, marginTop: '0.75vh',
                  boxShadow: '0 0 0.4vw rgba(201,104,82,0.5)',
                }}
              />
              <p className="font-body" style={{ fontSize: '1.95vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Right: patient quote on glass panel */}
        <div
          style={{
            width: '35vw',
            background: 'rgba(253,241,232,0.72)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1.2vw',
            padding: '2.5vh 2.2vw',
            border: '1px solid rgba(201,104,82,0.20)',
            boxShadow: '0 0.4vw 2vw rgba(121,73,49,0.14)',
            borderTop: '0.35vw solid #C96852',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
          }}
        >
          <p
            className="font-body font-semibold"
            style={{ fontSize: '1.55vw', color: '#C96852', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: '2vh' }}
          >
            Главный страх пациента снимается:
          </p>
          {/* Quote mark */}
          <div style={{ fontSize: '5vw', lineHeight: 0.8, color: '#D4A078', fontFamily: 'Georgia, serif', marginBottom: '1vh', opacity: 0.6 }}>
            "
          </div>
          <p
            className="font-display"
            style={{ fontSize: '2.1vw', color: '#2C1A10', lineHeight: 1.5, fontStyle: 'italic' }}
          >
            Я не перегреюсь, потому что остальные железы продолжают работать
          </p>
        </div>
      </div>

      {SIG}
    </div>
  );
}
