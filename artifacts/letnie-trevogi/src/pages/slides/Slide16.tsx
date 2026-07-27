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

export default function Slide16() {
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
          Результат и длительность
        </h2>
        <p className="font-body" style={{ fontSize: '1.9vw', color: '#A07860', marginTop: '0.5vh' }}>
          Что получает пациент:
        </p>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#D4A078', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh', gap: '4vw' }}
      >
        {/* Left: Benefits */}
        <div style={{ flex: 1 }}>
          {[
            'Складки становятся более плоскими',
            'Шея выглядит ровной и гладкой',
            'Естественный результат',
            'Нет эффекта «натянутости»',
          ].map((text, i) => (
            <div
              key={i}
              className="flex items-start"
              style={{
                marginBottom: '2.2vh',
                padding: '1.5vh 1.5vw',
                borderRadius: '0.8vw',
                background: '#FBE8DA',
                borderLeft: '0.35vw solid #D4A078',
              }}
            >
              <p className="font-body" style={{ fontSize: '2.1vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Right: Time info */}
        <div style={{ width: '36vw' }}>
          <p className="font-body font-semibold mb-[1.5vh]" style={{ fontSize: '1.8vw', color: '#A07860' }}>
            Время:
          </p>
          {[
            ['Первые изменения', '3–7 дней'],
            ['Полный результат', '10–14 дней'],
            ['Длительность эффекта', '4–6 месяцев'],
            ['При регулярных процедурах', 'интервал может увеличиваться'],
          ].map(([label, value], i) => (
            <div
              key={i}
              className="flex items-center justify-between"
              style={{
                padding: '1.4vh 1.5vw',
                marginBottom: '1vh',
                borderRadius: '0.6vw',
                background: i === 2 ? '#FBE8DA' : '#FDF4EC',
                borderLeft: i === 2 ? '0.35vw solid #D4A078' : '0.35vw solid #EED0BC',
              }}
            >
              <p className="font-body" style={{ fontSize: '1.8vw', color: '#A07860' }}>{label}</p>
              <p
                className="font-body font-semibold"
                style={{ fontSize: '1.8vw', color: i === 2 ? '#B86040' : '#2C1A10' }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {SIG}
    </div>
  );
}
