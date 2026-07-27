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

export default function Slide07() {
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
          Механизм действия ботулотоксина
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh', gap: '3vw' }}
      >
        {/* Left: Steps */}
        <div style={{ flex: 1 }}>
          <p className="font-body font-semibold mb-[1.5vh]" style={{ fontSize: '1.8vw', color: '#9B8A86' }}>
            Как работает при гипергидрозе:
          </p>
          {[
            'Потовые железы иннервируются холинергическими волокнами',
            'Сигнал передаётся через ацетилхолин',
            'Ботулотоксин блокирует высвобождение ацетилхолина',
            'Сигнал не доходит до потовой железы',
            'Потоотделение прекращается',
          ].map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.6vh', gap: '1.2vw' }}>
              <span
                className="flex-shrink-0 flex items-center justify-center font-body font-bold"
                style={{
                  width: '2.2vw', height: '2.2vw', minWidth: '2.2vw',
                  borderRadius: '50%',
                  background: '#C4978F',
                  color: '#FAF6F2',
                  fontSize: '1.3vw',
                  marginTop: '0.1vh',
                }}
              >
                {i + 1}
              </span>
              <p className="font-body" style={{ fontSize: '1.85vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Right: Important box */}
        <div style={{ width: '36vw' }}>
          <div
            style={{
              background: '#EBF2F0',
              borderRadius: '1vw',
              padding: '2.5vh 2vw',
              borderLeft: '0.4vw solid #A8BDB8',
            }}
          >
            <p
              className="font-display font-semibold mb-[1.8vh]"
              style={{ fontSize: '2.2vw', color: '#5A8A84' }}
            >
              Важно
            </p>
            {[
              'Не разрушаем железу',
              'Не удаляем железу',
              'Временно «отключаем» функцию',
              'Иннервация восстанавливается через 6–9 месяцев',
              'Метод обратимый и безопасный',
            ].map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '1.4vh', gap: '0.8vw' }}>
                <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#A8BDB8', flexShrink: 0, marginTop: '0.8vh' }} />
                <p className="font-body" style={{ fontSize: '1.8vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
