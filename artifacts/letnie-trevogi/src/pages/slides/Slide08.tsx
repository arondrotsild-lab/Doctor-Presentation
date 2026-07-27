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

        {/* Right: patient quote — redesigned */}
        <div
          style={{
            width: '35vw',
            background: 'linear-gradient(145deg, rgba(253,241,232,0.82) 0%, rgba(251,229,213,0.78) 100%)',
            backdropFilter: 'blur(14px)',
            borderRadius: '1.4vw',
            padding: '2.8vh 2.4vw',
            border: '1px solid rgba(201,104,82,0.18)',
            boxShadow: '0 0.6vw 2.5vw rgba(121,73,49,0.18), inset 0 1px 0 rgba(255,255,255,0.6)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative accent line top */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '0.35vw',
            background: 'linear-gradient(90deg, #C96852, #D4A078, #C96852)',
            borderRadius: '1.4vw 1.4vw 0 0',
          }} />

          {/* Decorative large quote mark */}
          <div style={{
            position: 'absolute', top: '1.5vh', right: '1.5vw',
            fontSize: '9vw', lineHeight: 1, color: '#C96852',
            fontFamily: 'Georgia, serif', opacity: 0.10, pointerEvents: 'none',
            userSelect: 'none',
          }}>
            "
          </div>

          {/* Label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.8vw', marginBottom: '2.2vh' }}>
            <div style={{
              width: '0.35vw', height: '3.5vh',
              background: 'linear-gradient(180deg, #C96852, #D4A078)',
              borderRadius: '2px', flexShrink: 0,
            }} />
            <p
              className="font-body font-semibold"
              style={{ fontSize: '1.4vw', color: '#C96852', letterSpacing: '0.06em', lineHeight: 1.3 }}
            >
              Главный страх пациента<br />снимается
            </p>
          </div>

          {/* Opening quote mark inline */}
          <span style={{
            fontSize: '3vw', lineHeight: 0.5, color: '#C96852',
            fontFamily: 'Georgia, serif', opacity: 0.55,
            display: 'block', marginBottom: '0.8vh',
          }}>
            "
          </span>

          <p
            className="font-display"
            style={{ fontSize: '2.05vw', color: '#2C1A10', lineHeight: 1.6, fontStyle: 'italic', paddingLeft: '0.5vw' }}
          >
            Я не перегреюсь, потому что остальные железы продолжают работать
          </p>
        </div>
      </div>

      {SIG}
    </div>
  );
}
