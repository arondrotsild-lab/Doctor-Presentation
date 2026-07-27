const BAR = (
  <div
    className="absolute top-0 left-0 right-0"
    style={{ height: '0.7vh', background: 'linear-gradient(90deg, #D4A078, #C96852)' }}
  />
);

const SIG = (
  <p
    className="absolute font-body italic"
    style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#A07860', opacity: 0.7 }}
  >
    Карнаущенко Жасмин Ильдаровна
  </p>
);

const leftBullets = [
  'Горизонтальные складки на шее',
  'Создаются гипертонусом платизмы',
  'Бланширование — ботулотоксин в платизму',
  'Мышца расслабляется — складки сглаживаются',
];

const rightBullets = [
  'Эффект через 1–2 недели, на 4–6 месяцев',
  'Важны реалистичные ожидания',
  'Уход + осанка — поддерживают результат',
];

export default function Slide19() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: 'linear-gradient(155deg, #FDF1E8 0%, #F7E3D0 55%, #F0D4BC 100%)' }}
    >
      {BAR}
      {/* Decorative background orbs */}
      <div className="absolute pointer-events-none" style={{ width: '40vw', height: '40vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.09) 0%, transparent 65%)', top: '-12vw', right: '-8vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '28vw', height: '28vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,160,120,0.11) 0%, transparent 65%)', bottom: '-8vw', left: '-5vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '18vw', height: '18vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.06) 0%, transparent 65%)', bottom: '10vw', right: '15vw' }} />

      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1.5vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.5vw', color: '#D4A078', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Кольца Венеры
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2C1A10' }}
        >
          Ключевые тезисы
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#D4A078', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh', gap: '3vw' }}
      >
        {/* Left column */}
        <div style={{ flex: 1 }}>
          {leftBullets.map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '2vh', gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0, marginTop: '0.8vh' }} />
              <p className="font-body" style={{ fontSize: '2vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ width: '1px', background: '#EED0BC', alignSelf: 'stretch' }} />

        {/* Right column */}
        <div style={{ flex: 1 }}>
          {rightBullets.map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '2vh', gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0, marginTop: '0.8vh' }} />
              <p className="font-body" style={{ fontSize: '2vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Closing statement */}
      <div
        style={{
          marginLeft: '6vw', marginRight: '6vw', marginTop: '3vh',
          background: '#D4A078',
          borderRadius: '0.8vw',
          padding: '1.8vh 2.5vw',
          textAlign: 'center',
        }}
      >
        <p
          className="font-display font-semibold"
          style={{ fontSize: '2.6vw', color: '#FDF1E8' }}
        >
          Мы даём пациенту уверенность!
        </p>
      </div>

      {SIG}
    </div>
  );
}
