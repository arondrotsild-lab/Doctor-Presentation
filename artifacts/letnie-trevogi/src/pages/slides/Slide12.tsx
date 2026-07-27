const BAR = (
  <div
    className="absolute top-0 left-0 right-0"
    style={{ height: '0.7vh', background: 'linear-gradient(90deg, #C4978F, #A8BDB8)' }}
  />
);

const SIG = (
  <p
    className="absolute font-body italic"
    style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#9B8A86', opacity: 0.7 }}
  >
    Карнаущенко Жасмин Ильдаровна
  </p>
);

const leftBullets = [
  'Патологическое усиленное потоотделение',
  'Первичный — показание для ботулинотерапии',
  'Вторичный — требует обследования',
  'Ботулотоксин — блокирует сигнал к потовой железе',
];

const rightBullets = [
  'Работаем локально — терморегуляция не нарушается',
  'Эффект через 1–2 недели, на 6–9 месяцев',
  'Компенсаторный гипергидроз — предупреждаем',
  'Режим: 4 часа + 2 недели без тепла',
];

export default function Slide12() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#FAF6F2' }}
    >
      {BAR}

      <div style={{ paddingTop: '4vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1.5vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.5vw', color: '#C4978F', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Гипергидроз
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2D2523' }}
        >
          Ключевые тезисы
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh', gap: '3vw' }}
      >
        {/* Left column */}
        <div style={{ flex: 1 }}>
          {leftBullets.map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.8vh', gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C4978F', flexShrink: 0, marginTop: '0.8vh' }} />
              <p className="font-body" style={{ fontSize: '1.95vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div style={{ width: '1px', background: '#E8D9D5', alignSelf: 'stretch' }} />

        {/* Right column */}
        <div style={{ flex: 1 }}>
          {rightBullets.map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.8vh', gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C4978F', flexShrink: 0, marginTop: '0.8vh' }} />
              <p className="font-body" style={{ fontSize: '1.95vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Closing statement */}
      <div
        style={{
          marginLeft: '6vw', marginRight: '6vw', marginTop: '2vh',
          background: '#C4978F',
          borderRadius: '0.8vw',
          padding: '1.8vh 2.5vw',
          textAlign: 'center',
        }}
      >
        <p
          className="font-display font-semibold"
          style={{ fontSize: '2.6vw', color: '#FAF6F2' }}
        >
          Мы даём пациенту свободу!
        </p>
      </div>

      {SIG}
    </div>
  );
}
