const BAR = (
  <div
    className="absolute top-0 left-0 right-0"
    style={{ height: '0.7vh', background: 'linear-gradient(90deg, #C96852, #D4A078)' }}
  />
);

const SIG = (
  <p
    className="absolute font-body italic"
    style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#A07860', opacity: 0.7 }}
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
      style={{ background: 'linear-gradient(155deg, #FDF1E8 0%, #F7E3D0 55%, #F0D4BC 100%)' }}
    >
      {BAR}
      {/* Decorative background orbs */}
      <div className="absolute pointer-events-none" style={{ width: '40vw', height: '40vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.09) 0%, transparent 65%)', top: '-12vw', right: '-8vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '28vw', height: '28vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,160,120,0.11) 0%, transparent 65%)', bottom: '-8vw', left: '-5vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '18vw', height: '18vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.06) 0%, transparent 65%)', bottom: '10vw', right: '15vw' }} />

      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1.5vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.5vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Гипергидроз
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2C1A10' }}
        >
          Режим после процедуры
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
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
                    color: i === 0 ? '#FDF1E8' : '#2C1A10',
                    background: i === 0 ? '#C96852' : i % 2 === 0 ? '#FDF1E8' : '#F8E4D5',
                    borderBottom: '1px solid #EED0BC',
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
                    color: i === 0 ? '#FDF1E8' : '#2C1A10',
                    background: i === 0 ? '#A07860' : i % 2 === 0 ? '#FDF1E8' : '#FAF0E8',
                    borderBottom: '1px solid #EED0BC',
                    borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #EED0BC',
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
            background: '#FBE5D5',
            borderRadius: '1vw',
            padding: '2.5vh 2.5vw',
            borderLeft: '0.4vw solid #C96852',
            display: 'flex',
            alignItems: 'flex-start',
            gap: '2vw',
          }}
        >
          <div style={{ flex: 1 }}>
            <p className="font-body font-semibold mb-[1vh]" style={{ fontSize: '1.9vw', color: '#C96852' }}>
              Почему?
            </p>
            <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10', lineHeight: 1.4 }}>
              Тепло ускоряет метаболизм ботулотоксина — эффект короче или слабее
            </p>
          </div>
          <div style={{ flex: 1, borderLeft: '1px solid #EED0BC', paddingLeft: '2vw' }}>
            <p className="font-body font-semibold mb-[1vh]" style={{ fontSize: '1.9vw', color: '#C96852' }}>
              Говорим пациенту:
            </p>
            <p className="font-display" style={{ fontSize: '2.1vw', color: '#2C1A10', lineHeight: 1.4, fontStyle: 'italic' }}>
              «Вы хотите, чтобы процедура подействовала на полгода? Берегите зону»
            </p>
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
