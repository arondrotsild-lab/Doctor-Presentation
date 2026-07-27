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

const expectRows = [
  ['Случай', 'Результат'],
  ['Умеренные складки', 'Отличный результат'],
  ['Глубокие складки + избыток кожи', 'Улучшение, но не идеал'],
];

export default function Slide17() {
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
          Реалистичные ожидания
        </h2>
        <p className="font-body" style={{ fontSize: '1.9vw', color: '#9B8A86', marginTop: '0.5vh' }}>
          Важно калибровать ожидания!
        </p>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#A8BDB8', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh', gap: '4vw' }}
      >
        {/* Left: Table */}
        <div style={{ flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', marginBottom: '2.5vh' }}>
            <tbody>
              {expectRows.map((row, i) => (
                <tr key={i}>
                  <td
                    style={{
                      padding: '1.8vh 1.8vw',
                      fontSize: i === 0 ? '1.9vw' : '2vw',
                      fontFamily: 'var(--font-body-family)',
                      fontWeight: i === 0 ? 700 : 400,
                      color: i === 0 ? '#FAF6F2' : '#2D2523',
                      background: i === 0 ? '#A8BDB8' : '#EBF2F0',
                      borderBottom: '1px solid #E8D9D5',
                      width: '55%',
                      borderTopLeftRadius: i === 0 ? '0.6vw' : '0',
                      borderBottomLeftRadius: i === expectRows.length - 1 ? '0.6vw' : '0',
                    }}
                  >
                    {row[0]}
                  </td>
                  <td
                    style={{
                      padding: '1.8vh 1.8vw',
                      fontSize: i === 0 ? '1.9vw' : '2vw',
                      fontFamily: 'var(--font-body-family)',
                      fontWeight: i === 0 ? 700 : 600,
                      color: i === 0 ? '#FAF6F2' : '#2D2523',
                      background: i === 0 ? '#8FA8A4' : '#F4F9F8',
                      borderBottom: '1px solid #E8D9D5',
                      borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #E8D9D5',
                      borderTopRightRadius: i === 0 ? '0.6vw' : '0',
                      borderBottomRightRadius: i === expectRows.length - 1 ? '0.6vw' : '0',
                    }}
                  >
                    {row[1]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* NOT section */}
          <div style={{ background: '#F8F4F1', borderRadius: '1vw', padding: '2vh 2vw', borderLeft: '0.4vw solid #DDD0CC' }}>
            <p className="font-body font-semibold mb-[1.2vh]" style={{ fontSize: '1.9vw', color: '#9B8A86' }}>
              Бланширование — это НЕ:
            </p>
            {[
              'Подтяжка овала',
              'Удаление второго подбородка',
              'Коррекция брылей',
            ].map((text, i) => (
              <div key={i} className="flex items-center" style={{ marginBottom: '0.8vh', gap: '0.8vw' }}>
                <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#DDD0CC', flexShrink: 0 }} />
                <p className="font-body" style={{ fontSize: '1.85vw', color: '#9B8A86' }}>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Quote */}
        <div style={{ width: '36vw', display: 'flex', alignItems: 'center' }}>
          <div
            style={{
              background: '#EBF2F0',
              borderRadius: '1vw',
              padding: '3.5vh 2.5vw',
              borderLeft: '0.4vw solid #A8BDB8',
            }}
          >
            <p
              className="font-body font-semibold mb-[2vh]"
              style={{ fontSize: '1.7vw', color: '#5A8A84', textTransform: 'uppercase', letterSpacing: '0.1em' }}
            >
              Говорим честно:
            </p>
            <p
              className="font-display"
              style={{ fontSize: '2.2vw', color: '#2D2523', lineHeight: 1.5, fontStyle: 'italic' }}
            >
              «Мы сделаем лучше, но для идеала могут потребоваться другие методы»
            </p>
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
