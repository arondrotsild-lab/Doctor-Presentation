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

export default function Slide15() {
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
          Бланширование — суть метода
        </h2>
        <p className="font-body" style={{ fontSize: '1.7vw', color: '#9B8A86', marginTop: '0.5vh' }}>
          от фр. blanchir — осветлять, сглаживать
        </p>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#A8BDB8', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1.5vh', gap: '3vw' }}
      >
        {/* Left: What we do */}
        <div
          style={{
            flex: 1,
            background: '#EBF2F0',
            borderRadius: '1vw',
            padding: '2.5vh 2vw',
            borderLeft: '0.4vw solid #A8BDB8',
          }}
        >
          <p className="font-display font-semibold mb-[2vh]" style={{ fontSize: '2.3vw', color: '#5A8A84' }}>
            Что мы делаем:
          </p>
          {[
            'Вводим ботулотоксин в платизму',
            'Мышца расслабляется',
            'Перестаёт стягивать кожу',
            'Складка сглаживается или исчезает',
          ].map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.7vh', gap: '0.8vw' }}>
              <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#A8BDB8', flexShrink: 0, marginTop: '0.8vh' }} />
              <p className="font-body" style={{ fontSize: '2vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Right: What we do NOT do */}
        <div
          style={{
            flex: 1,
            background: '#F8F4F1',
            borderRadius: '1vw',
            padding: '2.5vh 2vw',
            borderLeft: '0.4vw solid #DDD0CC',
          }}
        >
          <p className="font-display font-semibold mb-[2vh]" style={{ fontSize: '2.3vw', color: '#9B8A86' }}>
            Что мы НЕ делаем:
          </p>
          {[
            'Не заполняем складку филлером',
            'Не подтягиваем кожу',
            'Не удаляем избыток кожи',
          ].map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.7vh', gap: '0.8vw' }}>
              <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#DDD0CC', flexShrink: 0, marginTop: '0.8vh' }} />
              <p className="font-body" style={{ fontSize: '2vw', color: '#9B8A86', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom statement */}
      <div
        style={{
          marginLeft: '6vw', marginRight: '6vw', marginTop: '2.5vh',
          padding: '1.8vh 2.5vw',
          borderRadius: '0.8vw',
          background: '#A8BDB8',
          textAlign: 'center',
        }}
      >
        <p className="font-display font-semibold" style={{ fontSize: '2.4vw', color: '#FAF6F2' }}>
          Работает с причиной — не маскирует, а устраняет
        </p>
      </div>

      {SIG}
    </div>
  );
}
