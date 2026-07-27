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
      style={{ background: 'linear-gradient(155deg, #FDF1E8 0%, #F7E3D0 55%, #F0D4BC 100%)' }}
    >

      {/* Decorative background orbs */}
      <div className="absolute pointer-events-none" style={{ width: '40vw', height: '40vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.09) 0%, transparent 65%)', top: '-12vw', right: '-8vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '28vw', height: '28vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,160,120,0.11) 0%, transparent 65%)', bottom: '-8vw', left: '-5vw' }} />
      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '1vh', background: 'linear-gradient(90deg, #C96852, #D4A078)' }}
      />

      <div style={{ paddingTop: '4vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.6vh]"
          style={{ fontSize: '1.4vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Заключение
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '3.8vw', color: '#2C1A10' }}
        >
          Летние тревоги — под контролем профессионала
        </h2>
        <div style={{ marginTop: '1vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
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
                    color: i === 0 ? '#FDF1E8' : '#A07860',
                    background: i === 0 ? '#C96852' : i % 2 === 0 ? '#FDF1E8' : '#FDF4EC',
                    borderBottom: '1px solid #EED0BC',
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
                    color: i === 0 ? '#FDF1E8' : '#2C1A10',
                    background: i === 0 ? '#C96852' : i % 2 === 0 ? '#FDF1E8' : '#FBE5D5',
                    borderBottom: '1px solid #EED0BC',
                    borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #EED0BC',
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
                    color: i === 0 ? '#FDF1E8' : '#2C1A10',
                    background: i === 0 ? '#D4A078' : i % 2 === 0 ? '#FDF1E8' : '#FBE8DA',
                    borderBottom: '1px solid #EED0BC',
                    borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #EED0BC',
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
        <p className="font-body font-semibold mb-[1.2vh]" style={{ fontSize: '1.7vw', color: '#A07860' }}>
          Ключевые принципы:
        </p>
        <div style={{ display: 'flex', gap: '1.2vw' }}>
          {principles.map((text, i) => (
            <div
              key={i}
              style={{
                flex: 1,
                background: i % 2 === 0 ? '#FBE5D5' : '#FBE8DA',
                borderRadius: '0.7vw',
                padding: '1.4vh 1.2vw',
                textAlign: 'center',
                borderTop: `0.3vw solid ${i % 2 === 0 ? '#C96852' : '#D4A078'}`,
              }}
            >
              <p
                className="font-body"
                style={{ fontSize: '1.65vw', color: '#2C1A10', lineHeight: 1.3, fontWeight: 500 }}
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
          style={{ fontSize: '2vw', color: '#2C1A10' }}
        >
          Карнаущенко Жасмин Ильдаровна
        </p>
        <p
          className="font-body font-light tracking-widest uppercase"
          style={{ fontSize: '1.4vw', color: '#A07860', letterSpacing: '0.2em' }}
        >
          Врач-косметолог
        </p>
      </div>

      {/* Signature */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#A07860', opacity: 0.7 }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>

      {/* Bottom bar */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: '0.5vh', background: 'linear-gradient(90deg, #C96852, #D4A078)' }}
      />
    </div>
  );
}
