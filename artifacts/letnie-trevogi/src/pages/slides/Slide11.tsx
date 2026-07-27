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

const regimenRows = [
  ['Время', 'Ограничения'],
  ['Первые 4 часа', 'Не наклоняться, не ложиться, без физической активности'],
  ['Первые 2 недели', 'Сауна, баня, солярий, горячий душ, интенсивный спорт — исключить'],
];

export default function Slide11() {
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
          Режим после процедуры
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
      </div>

      <div style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh' }}>
        {/* Table */}
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0', marginBottom: '2.5vh' }}>
          <tbody>
            {regimenRows.map((row, i) => (
              <tr key={i}>
                <td
                  style={{
                    padding: '1.8vh 2vw',
                    fontSize: i === 0 ? '2vw' : '2.1vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 600,
                    color: i === 0 ? '#FAF6F2' : '#2D2523',
                    background: i === 0 ? '#C4978F' : i % 2 === 0 ? '#FAF6F2' : '#F2EAE7',
                    borderBottom: '1px solid #E8D9D5',
                    width: '28%',
                    borderTopLeftRadius: i === 0 ? '0.6vw' : '0',
                    borderBottomLeftRadius: i === regimenRows.length - 1 ? '0.6vw' : '0',
                    whiteSpace: 'nowrap',
                  }}
                >
                  {row[0]}
                </td>
                <td
                  style={{
                    padding: '1.8vh 2vw',
                    fontSize: i === 0 ? '2vw' : '2vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 400,
                    color: i === 0 ? '#FAF6F2' : '#2D2523',
                    background: i === 0 ? '#9B8A86' : i % 2 === 0 ? '#FAF6F2' : '#F4F0EE',
                    borderBottom: '1px solid #E8D9D5',
                    borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #E8D9D5',
                    borderTopRightRadius: i === 0 ? '0.6vw' : '0',
                    borderBottomRightRadius: i === regimenRows.length - 1 ? '0.6vw' : '0',
                  }}
                >
                  {row[1]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        {/* Why section */}
        <div
          style={{
            background: '#F4EBE8',
            borderRadius: '1vw',
            padding: '2.5vh 2.5vw',
            borderLeft: '0.4vw solid #C4978F',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '2vw',
          }}
        >
          <div style={{ flex: 1 }}>
            <p className="font-body font-semibold mb-[1vh]" style={{ fontSize: '1.9vw', color: '#C4978F' }}>
              Почему?
            </p>
            <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523', lineHeight: 1.4 }}>
              Тепло ускоряет метаболизм ботулотоксина — эффект короче или слабее
            </p>
          </div>
          <div style={{ flex: 1, borderLeft: '1px solid #E8D9D5', paddingLeft: '2vw' }}>
            <p className="font-body font-semibold mb-[1vh]" style={{ fontSize: '1.9vw', color: '#C4978F' }}>
              Говорим пациенту:
            </p>
            <p className="font-display" style={{ fontSize: '2.1vw', color: '#2D2523', lineHeight: 1.4, fontStyle: 'italic' }}>
              «Вы хотите, чтобы процедура подействовала на полгода? Берегите зону»
            </p>
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
