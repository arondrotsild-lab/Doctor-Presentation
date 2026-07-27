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

export default function Slide08() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#FAF6F2' }}
    >
      {BAR}

      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1.5vh' }}>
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
          Не влияет на терморегуляцию!
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1.5vh', gap: '3vw' }}
      >
        {/* Left: Bullets */}
        <div style={{ flex: 1 }}>
          {[
            'Работаем строго локально',
            'На теле — несколько миллионов потовых желёз',
            'В подмышечной области — несколько сотен / тысяча',
            'Отключаем только локальную зону',
            'Терморегуляция сохраняется через другие участки тела',
          ].map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '2vh', gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C4978F', flexShrink: 0, marginTop: '0.8vh' }} />
              <p className="font-body" style={{ fontSize: '2vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Right: Patient quote box */}
        <div style={{ width: '35vw' }}>
          <div
            style={{
              background: '#F4EBE8',
              borderRadius: '1vw',
              padding: '3vh 2vw',
              borderTop: '0.4vw solid #C4978F',
            }}
          >
            <p
              className="font-body font-semibold mb-[2vh]"
              style={{ fontSize: '1.7vw', color: '#C4978F', textTransform: 'uppercase', letterSpacing: '0.1em' }}
            >
              Главный страх пациента снимается:
            </p>
            <p
              className="font-display"
              style={{ fontSize: '2.3vw', color: '#2D2523', lineHeight: 1.4, fontStyle: 'italic' }}
            >
              «Я не перегреюсь, потому что остальные железы продолжают работать»
            </p>
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
