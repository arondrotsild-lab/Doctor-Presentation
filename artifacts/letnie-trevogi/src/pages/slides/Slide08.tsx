const BAR = (
  <div
    className="absolute top-0 left-0 right-0"
    style={{ height: '0.7vh', background: 'linear-gradient(90deg, #C96852, #D4A078)' }}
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

export default function Slide08() {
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
          style={{ fontSize: '1.5vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Гипергидроз
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2C1A10' }}
        >
          Не влияет на терморегуляцию!
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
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
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C96852', flexShrink: 0, marginTop: '0.8vh' }} />
              <p className="font-body" style={{ fontSize: '2vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Right: Patient quote box */}
        <div style={{ width: '35vw' }}>
          <div
            style={{
              background: '#FBE5D5',
              borderRadius: '1vw',
              padding: '3vh 2vw',
              borderTop: '0.4vw solid #C96852',
            }}
          >
            <p
              className="font-body font-semibold mb-[2vh]"
              style={{ fontSize: '1.7vw', color: '#C96852', textTransform: 'uppercase', letterSpacing: '0.1em' }}
            >
              Главный страх пациента снимается:
            </p>
            <p
              className="font-display"
              style={{ fontSize: '2.3vw', color: '#2C1A10', lineHeight: 1.4, fontStyle: 'italic' }}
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
