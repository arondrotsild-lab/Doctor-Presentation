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

export default function Slide02() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#FAF6F2' }}
    >
      {BAR}

      {/* Title area */}
      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '2vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.5vw', color: '#C4978F', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Почему именно летом
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2D2523' }}
        >
          Почему «летние тревоги»?
        </h2>
        <div style={{ marginTop: '1.5vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
      </div>

      {/* Content */}
      <div style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1.5vh' }}>
        {[
          'Пациент видит проблему каждый день',
          'Открытая одежда, отпуск, пляж, активная социализация',
          'Мотивация — максимальная',
          'Ограничения по времени на реабилитацию — минимальные',
          'Ботулинотерапия — быстро, безопасно, без реабилитации',
        ].map((text, i) => (
          <div
            key={i}
            className="flex items-start"
            style={{ marginBottom: '2.4vh' }}
          >
            <span
              className="flex-shrink-0 rounded-full flex items-center justify-center font-body font-semibold"
              style={{
                width: '2.4vw', height: '2.4vw', minWidth: '2.4vw',
                background: i === 4 ? '#C4978F' : '#F2EAE7',
                color: i === 4 ? '#FAF6F2' : '#C4978F',
                fontSize: '1.4vw', marginRight: '1.5vw', marginTop: '0.2vh',
              }}
            >
              {i + 1}
            </span>
            <p
              className="font-body"
              style={{ fontSize: '2.1vw', color: '#2D2523', lineHeight: 1.4, fontWeight: i === 4 ? 600 : 400 }}
            >
              {text}
            </p>
          </div>
        ))}
      </div>

      {SIG}
    </div>
  );
}
