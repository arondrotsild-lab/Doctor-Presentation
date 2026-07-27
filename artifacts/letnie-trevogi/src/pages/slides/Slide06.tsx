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

export default function Slide06() {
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
          Дифференциальная диагностика
        </h2>
        <p className="font-body" style={{ fontSize: '1.9vw', color: '#9B8A86', marginTop: '0.5vh' }}>
          На что обратить внимание:
        </p>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', gap: '3vw', paddingTop: '0.5vh' }}
      >
        {/* Left: main bullets */}
        <div style={{ flex: 1 }}>
          {[
            'Внезапное появление гипергидроза',
            'Появление в зрелом возрасте',
            'Генерализованный характер',
          ].map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.8vh', gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C4978F', flexShrink: 0, marginTop: '0.8vh' }} />
              <p className="font-body" style={{ fontSize: '2vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}

          {/* Nested: Сопутствующие симптомы */}
          <div className="flex items-start" style={{ marginBottom: '1.8vh', gap: '1vw' }}>
            <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C4978F', flexShrink: 0, marginTop: '0.8vh' }} />
            <div>
              <p className="font-body font-semibold" style={{ fontSize: '2vw', color: '#2D2523', lineHeight: 1.4 }}>
                Сопутствующие симптомы:
              </p>
              <div style={{ marginLeft: '1.5vw', marginTop: '0.8vh', display: 'flex', flexDirection: 'column', gap: '0.7vh' }}>
                <p className="font-body" style={{ fontSize: '1.75vw', color: '#5A4A48' }}>— Похудение</p>
                <p className="font-body" style={{ fontSize: '1.75vw', color: '#5A4A48' }}>— Тахикардия</p>
                <p className="font-body" style={{ fontSize: '1.75vw', color: '#5A4A48' }}>— Слабость, утомляемость</p>
                <p className="font-body" style={{ fontSize: '1.75vw', color: '#5A4A48' }}>— Ночная потливость</p>
                <p className="font-body" style={{ fontSize: '1.75vw', color: '#5A4A48' }}>— Нарушения менструального цикла</p>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Action box */}
        <div style={{ width: '30vw' }}>
          <div
            style={{
              background: '#F4EBE8',
              borderRadius: '1vw',
              padding: '3vh 2vw',
              borderLeft: '0.4vw solid #C4978F',
              marginTop: '1vh',
            }}
          >
            <p
              className="font-display font-semibold mb-[2vh]"
              style={{ fontSize: '2.2vw', color: '#C4978F' }}
            >
              Действие
            </p>
            <p
              className="font-body"
              style={{ fontSize: '1.9vw', color: '#2D2523', lineHeight: 1.5 }}
            >
              Направляем к терапевту или эндокринологу для исключения вторичного гипергидроза
            </p>
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
