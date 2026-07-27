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

export default function Slide14() {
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
          Почему появляются кольца Венеры?
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#A8BDB8', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh', gap: '3vw' }}
      >
        {/* Left: Anatomy */}
        <div
          style={{
            flex: 1,
            background: '#EBF2F0',
            borderRadius: '1vw',
            padding: '2.5vh 2vw',
            borderTop: '0.4vw solid #A8BDB8',
          }}
        >
          <p className="font-display font-semibold mb-[1.8vh]" style={{ fontSize: '2.2vw', color: '#5A8A84' }}>
            Анатомия
          </p>
          {[
            'Кожа шеи тонкая, без сальных желез',
            'Нет подкожно-жировой клетчатки',
            'Платизма — поверхностная мышца шеи',
            'Не имеет костного крепления снизу',
          ].map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.5vh', gap: '0.8vw' }}>
              <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#A8BDB8', flexShrink: 0, marginTop: '0.8vh' }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Right: Causes */}
        <div
          style={{
            flex: 1,
            background: '#F4EBE8',
            borderRadius: '1vw',
            padding: '2.5vh 2vw',
            borderTop: '0.4vw solid #C4978F',
          }}
        >
          <p className="font-display font-semibold mb-[1.8vh]" style={{ fontSize: '2.2vw', color: '#C4978F' }}>
            Причины
          </p>
          {[
            'Генетическая предрасположенность',
            'Постуральные привычки («текстовая шея»)',
            'Недостаток увлажнения',
            'Возрастные изменения',
          ].map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.5vh', gap: '1.2vw' }}>
              <span
                className="flex-shrink-0 flex items-center justify-center font-body font-bold"
                style={{
                  width: '2vw', height: '2vw', minWidth: '2vw',
                  borderRadius: '50%', background: '#C4978F', color: '#FAF6F2',
                  fontSize: '1.3vw', marginTop: '0.1vh',
                }}
              >
                {i + 1}
              </span>
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom statement */}
      <div
        style={{
          marginLeft: '6vw', marginRight: '6vw', marginTop: '2vh',
          padding: '1.5vh 2.5vw',
          borderRadius: '0.8vw',
          background: '#F2EAE7',
          borderLeft: '0.4vw solid #C4978F',
        }}
      >
        <p className="font-body font-semibold" style={{ fontSize: '1.9vw', color: '#2D2523' }}>
          Платизма в гипертонусе — стягивает кожу — формируются складки
        </p>
      </div>

      {SIG}
    </div>
  );
}
