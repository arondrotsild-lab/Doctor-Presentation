import molecularBg from '@assets/generated_images/slide07-molecular-skin-bg.jpg';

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

const steps = [
  'Потовые железы иннервируются холинергическими волокнами',
  'Сигнал передаётся через ацетилхолин',
  'Ботулотоксин блокирует высвобождение ацетилхолина',
  'Сигнал не доходит до потовой железы',
  'Потоотделение прекращается',
];

const facts = [
  'Не разрушаем железу',
  'Не удаляем железу',
  'Временно «отключаем» функцию',
  'Иннервация восстанавливается через 6–9 месяцев',
  'Метод обратимый и безопасный',
];

export default function Slide07() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#2a0e06' }}
    >
      {/* Molecular skin background */}
      <img
        src={molecularBg}
        alt=""
        className="absolute inset-0 w-full h-full object-cover pointer-events-none"
        style={{ objectPosition: 'center center' }}
      />

      {/* Light semi-transparent overlay — tinted warm, not dark */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: 'linear-gradient(155deg, rgba(253,241,232,0.45) 0%, rgba(247,227,208,0.38) 55%, rgba(240,212,188,0.42) 100%)' }}
      />

      {BAR}

      {/* Header */}
      <div style={{ position: 'relative', paddingTop: '4vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.6vh]"
          style={{ fontSize: '1.5vw', color: '#C96852', fontWeight: 700, letterSpacing: '0.2em', textShadow: '0 1px 6px rgba(255,241,232,0.7)' }}
        >
          Гипергидроз
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '3.8vw', color: '#2C1A10', textShadow: '0 2px 12px rgba(255,241,232,0.6)' }}
        >
          Механизм действия ботулотоксина
        </h2>
        <div style={{ marginTop: '1vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
      </div>

      {/* Two-column content */}
      <div
        className="flex"
        style={{ position: 'relative', paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh', gap: '2.5vw' }}
      >
        {/* Left: numbered steps on glass panel */}
        <div
          style={{
            flex: 1,
            background: 'rgba(253,241,232,0.72)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1.2vw',
            padding: '2.2vh 2vw',
            border: '1px solid rgba(201,104,82,0.20)',
            boxShadow: '0 0.4vw 2vw rgba(121,73,49,0.12)',
          }}
        >
          <p
            className="font-body font-semibold"
            style={{ fontSize: '1.75vw', color: '#C96852', marginBottom: '1.6vh', letterSpacing: '0.02em' }}
          >
            Как работает при гипергидрозе:
          </p>
          {steps.map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.4vh', gap: '1.2vw' }}>
              <span
                className="flex-shrink-0 flex items-center justify-center font-body font-bold"
                style={{
                  width: '2.1vw', height: '2.1vw', minWidth: '2.1vw',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, #C96852, #D4906A)',
                  color: '#FDF1E8',
                  fontSize: '1.25vw',
                  marginTop: '0.1vh',
                  boxShadow: '0 0.2vw 0.6vw rgba(201,104,82,0.35)',
                }}
              >
                {i + 1}
              </span>
              <p className="font-body" style={{ fontSize: '1.8vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Right: Важно on glass panel */}
        <div
          style={{
            width: '34vw',
            background: 'rgba(253,241,232,0.72)',
            backdropFilter: 'blur(10px)',
            borderRadius: '1.2vw',
            padding: '2.2vh 2vw',
            border: '1px solid rgba(201,104,82,0.20)',
            boxShadow: '0 0.4vw 2vw rgba(121,73,49,0.12)',
            borderTop: '0.35vw solid #C96852',
          }}
        >
          <p
            className="font-display font-semibold"
            style={{ fontSize: '2.2vw', color: '#C96852', marginBottom: '1.8vh' }}
          >
            Важно
          </p>
          {facts.map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.5vh', gap: '1vw' }}>
              <div
                style={{
                  width: '0.45vw', height: '0.45vw', borderRadius: '50%',
                  background: '#C96852', flexShrink: 0, marginTop: '0.8vh',
                }}
              />
              <p className="font-body" style={{ fontSize: '1.8vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {SIG}
    </div>
  );
}
