const BAR = (
  <div
    className="absolute top-0 left-0 right-0"
    style={{ height: '0.7vh', background: 'linear-gradient(90deg, #A8BDB8, #C4978F)' }}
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

export default function Slide16() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#FAF6F2' }}
    >
      {BAR}

      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1.5vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.5vw', color: '#A8BDB8', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Кольца Венеры
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2D2523' }}
        >
          Результат и длительность
        </h2>
        <p className="font-body" style={{ fontSize: '1.9vw', color: '#9B8A86', marginTop: '0.5vh' }}>
          Что получает пациент:
        </p>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#A8BDB8', borderRadius: '2px' }} />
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
                background: '#EBF2F0',
                borderLeft: '0.35vw solid #A8BDB8',
              }}
            >
              <p className="font-body" style={{ fontSize: '2.1vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Right: Time info */}
        <div style={{ width: '36vw' }}>
          <p className="font-body font-semibold mb-[1.5vh]" style={{ fontSize: '1.8vw', color: '#9B8A86' }}>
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
                background: i === 2 ? '#EBF2F0' : '#F8F4F1',
                borderLeft: i === 2 ? '0.35vw solid #A8BDB8' : '0.35vw solid #E8D9D5',
              }}
            >
              <p className="font-body" style={{ fontSize: '1.8vw', color: '#9B8A86' }}>{label}</p>
              <p
                className="font-body font-semibold"
                style={{ fontSize: '1.8vw', color: i === 2 ? '#5A8A84' : '#2D2523' }}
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
