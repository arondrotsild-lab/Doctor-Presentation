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

export default function Slide03() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#FAF6F2' }}
    >
      {BAR}

      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '2vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.5vw', color: '#A8BDB8', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Структура
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2D2523' }}
        >
          Сегодня мы разберём:
        </h2>
        <div style={{ marginTop: '1.5vh', width: '5vw', height: '0.25vh', background: '#A8BDB8', borderRadius: '2px' }} />
      </div>

      {/* Two columns */}
      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '2vh', gap: '3vw' }}
      >
        {/* Column 1: Гипергидроз */}
        <div
          className="flex-1 rounded-2xl"
          style={{ background: '#F4EBE8', padding: '3vh 2.5vw', borderTop: '0.5vh solid #C4978F' }}
        >
          <p
            className="font-display font-semibold mb-[2.5vh]"
            style={{ fontSize: '2.8vw', color: '#C4978F' }}
          >
            1. Гипергидроз
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6vh' }}>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C4978F', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523' }}>Что это такое</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C4978F', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523' }}>Почему это важно</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C4978F', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523' }}>Как работает ботулинотерапия</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C4978F', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523' }}>Результаты и рекомендации</p>
            </div>
          </div>
        </div>

        {/* Column 2: Кольца Венеры */}
        <div
          className="flex-1 rounded-2xl"
          style={{ background: '#EBF2F0', padding: '3vh 2.5vw', borderTop: '0.5vh solid #A8BDB8' }}
        >
          <p
            className="font-display font-semibold mb-[2.5vh]"
            style={{ fontSize: '2.8vw', color: '#7A9E9A' }}
          >
            2. Кольца Венеры
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6vh' }}>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#A8BDB8', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523' }}>Что это такое</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#A8BDB8', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523' }}>Почему появляются</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#A8BDB8', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523' }}>Что такое бланширование</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#A8BDB8', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523' }}>Результаты и рекомендации</p>
            </div>
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
