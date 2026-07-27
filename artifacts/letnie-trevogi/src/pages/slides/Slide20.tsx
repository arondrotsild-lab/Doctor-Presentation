export default function Slide20() {
  const summaryRows = [
    ['', 'Гипергидроз', 'Кольца Венеры'],
    ['Проблема', 'Избыточное потоотделение', 'Складки на шее'],
    ['Метод', 'Ботулинотерапия', 'Бланширование'],
    ['Механизм', 'Блокировка сигнала к потовой железе', 'Расслабление платизмы'],
    ['Эффект', 'Сухость', 'Сглаживание складок'],
    ['Длительность', '6–9 месяцев', '4–6 месяцев'],
  ];

  const principles = [
    'Дифференциальная диагностика',
    'Честность с пациентом',
    'Калибровка ожиданий',
    'Чёткие рекомендации',
    'Комплексный подход',
  ];

  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #FAF6F2 0%, #F0E8E4 100%)' }}
    >
      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '1vh', background: 'linear-gradient(90deg, #C4978F, #A8BDB8)' }}
      />

      <div style={{ paddingTop: '4vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.6vh]"
          style={{ fontSize: '1.4vw', color: '#C4978F', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Заключение
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '3.8vw', color: '#2D2523' }}
        >
          Летние тревоги — под контролем профессионала
        </h2>
        <div style={{ marginTop: '1vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
      </div>

      {/* Summary table */}
      <div style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '0.5vh' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
          <tbody>
            {summaryRows.map((row, i) => (
              <tr key={i}>
                <td
                  style={{
                    padding: '1.1vh 1.5vw',
                    fontSize: i === 0 ? '1.65vw' : '1.75vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 600,
                    color: i === 0 ? '#FAF6F2' : '#9B8A86',
                    background: i === 0 ? '#C4978F' : i % 2 === 0 ? '#FAF6F2' : '#F8F4F1',
                    borderBottom: '1px solid #E8D9D5',
                    width: '18%',
                    borderTopLeftRadius: i === 0 ? '0.5vw' : '0',
                    borderBottomLeftRadius: i === summaryRows.length - 1 ? '0.5vw' : '0',
                  }}
                >
                  {row[0]}
                </td>
                <td
                  style={{
                    padding: '1.1vh 1.5vw',
                    fontSize: i === 0 ? '1.65vw' : '1.75vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 400,
                    color: i === 0 ? '#FAF6F2' : '#2D2523',
                    background: i === 0 ? '#B88078' : i % 2 === 0 ? '#FAF6F2' : '#F4EBE8',
                    borderBottom: '1px solid #E8D9D5',
                    borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #E8D9D5',
                    width: '41%',
                  }}
                >
                  {row[1]}
                </td>
                <td
                  style={{
                    padding: '1.1vh 1.5vw',
                    fontSize: i === 0 ? '1.65vw' : '1.75vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 400,
                    color: i === 0 ? '#FAF6F2' : '#2D2523',
                    background: i === 0 ? '#8FA8A4' : i % 2 === 0 ? '#FAF6F2' : '#EBF2F0',
                    borderBottom: '1px solid #E8D9D5',
                    borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #E8D9D5',
                    borderTopRightRadius: i === 0 ? '0.5vw' : '0',
                    borderBottomRightRadius: i === summaryRows.length - 1 ? '0.5vw' : '0',
                    width: '41%',
                  }}
                >
                  {row[2]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Key principles */}
      <div style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '2vh' }}>
        <p className="font-body font-semibold mb-[1.2vh]" style={{ fontSize: '1.7vw', color: '#9B8A86' }}>
          Ключевые принципы:
        </p>
        <div style={{ display: 'flex', gap: '1.2vw' }}>
          {principles.map((text, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                background: i % 2 === 0 ? '#F4EBE8' : '#EBF2F0',
                borderRadius: '0.7vw',
                padding: '1.4vh 1.2vw',
                textAlign: 'center',
                borderTop: `0.3vw solid ${i % 2 === 0 ? '#C4978F' : '#A8BDB8'}`,
              }}
            >
              <p
                className="font-body"
                style={{ fontSize: '1.65vw', color: '#2D2523', lineHeight: 1.3, fontWeight: 500 }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Closing author */}
      <div
        style={{
          position: 'absolute',
          bottom: '4.5vh',
          left: '6vw',
        }}
      >
        <p
          className="font-display font-medium"
          style={{ fontSize: '2vw', color: '#2D2523' }}
        >
          Карнаущенко Жасмин Ильдаровна
        </p>
        <p
          className="font-body font-light tracking-widest uppercase"
          style={{ fontSize: '1.4vw', color: '#9B8A86', letterSpacing: '0.2em' }}
        >
          Врач-косметолог
        </p>
      </div>

      {/* Signature */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#9B8A86', opacity: 0.7 }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>

      {/* Bottom bar */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: '0.5vh', background: 'linear-gradient(90deg, #C4978F, #A8BDB8)' }}
      />
    </div>
  );
}
