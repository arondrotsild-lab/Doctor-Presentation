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

const zoneRows = [
  ['Зона', 'Эффективность'],
  ['Подмышки', '80–100% сухости'],
  ['Ладони', 'Высокая, но чуть ниже'],
  ['Стопы', 'Хорошая, индивидуально'],
];

export default function Slide09() {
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
          Эффективность и длительность
        </h2>
        <p className="font-body" style={{ fontSize: '1.9vw', color: '#A07860', marginTop: '0.5vh' }}>
          Что получает пациент:
        </p>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh', gap: '4vw' }}
      >
        {/* Left: Zone table */}
        <div style={{ flex: 1 }}>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
            <tbody>
              {zoneRows.map((row, i) => (
                <tr key={i}>
                  <td
                    style={{
                      padding: '1.6vh 1.8vw',
                      fontSize: i === 0 ? '1.9vw' : '2vw',
                      fontFamily: 'var(--font-body-family)',
                      fontWeight: i === 0 ? 700 : 400,
                      color: i === 0 ? '#FDF1E8' : '#2C1A10',
                      background: i === 0 ? '#C96852' : i % 2 === 0 ? '#FDF1E8' : '#F8E4D5',
                      borderBottom: '1px solid #EED0BC',
                      width: '55%',
                      borderTopLeftRadius: i === 0 ? '0.6vw' : '0',
                      borderBottomLeftRadius: i === zoneRows.length - 1 ? '0.6vw' : '0',
                    }}
                  >
                    {row[0]}
                  </td>
                  <td
                    style={{
                      padding: '1.6vh 1.8vw',
                      fontSize: i === 0 ? '1.9vw' : '2vw',
                      fontFamily: 'var(--font-body-family)',
                      fontWeight: i === 0 ? 700 : 400,
                      color: i === 0 ? '#FDF1E8' : '#2C1A10',
                      background: i === 0 ? '#D4A078' : i % 2 === 0 ? '#FDF1E8' : '#FBE8DA',
                      borderBottom: '1px solid #EED0BC',
                      borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #EED0BC',
                      borderTopRightRadius: i === 0 ? '0.6vw' : '0',
                      borderBottomRightRadius: i === zoneRows.length - 1 ? '0.6vw' : '0',
                    }}
                  >
                    {row[1]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Right: Time info */}
        <div style={{ width: '36vw' }}>
          <p className="font-body font-semibold mb-[1.5vh]" style={{ fontSize: '1.8vw', color: '#A07860' }}>
            Время:
          </p>
          {[
            ['Первые изменения', '3–5 дней'],
            ['Полный результат', '10–14 дней'],
            ['Длительность эффекта', '6–9 месяцев'],
            ['При регулярных процедурах', 'интервал может увеличиваться'],
          ].map(([label, value], i) => (
            <div
              key={i}
              className="flex items-center justify-between"
              style={{
                padding: '1.4vh 1.5vw',
                marginBottom: '1vh',
                borderRadius: '0.6vw',
                background: i === 2 ? '#FBE5D5' : '#FDF4EC',
                borderLeft: i === 2 ? '0.35vw solid #C96852' : '0.35vw solid #EED0BC',
              }}
            >
              <p className="font-body" style={{ fontSize: '1.8vw', color: '#A07860' }}>{label}</p>
              <p
                className="font-body font-semibold"
                style={{ fontSize: '1.8vw', color: i === 2 ? '#C96852' : '#2C1A10' }}
              >
                {value}
              </p>
            </div>
          ))}
        </div>
      </div>

      {SIG}
    </div>
  );
}
