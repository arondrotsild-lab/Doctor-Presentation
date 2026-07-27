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
          Эффективность и длительность
        </h2>
        <p className="font-body" style={{ fontSize: '1.9vw', color: '#9B8A86', marginTop: '0.5vh' }}>
          Что получает пациент:
        </p>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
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
                      color: i === 0 ? '#FAF6F2' : '#2D2523',
                      background: i === 0 ? '#C4978F' : i % 2 === 0 ? '#FAF6F2' : '#F2EAE7',
                      borderBottom: '1px solid #E8D9D5',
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
                      color: i === 0 ? '#FAF6F2' : '#2D2523',
                      background: i === 0 ? '#A8BDB8' : i % 2 === 0 ? '#FAF6F2' : '#EBF2F0',
                      borderBottom: '1px solid #E8D9D5',
                      borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #E8D9D5',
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
          <p className="font-body font-semibold mb-[1.5vh]" style={{ fontSize: '1.8vw', color: '#9B8A86' }}>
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
                background: i === 2 ? '#F4EBE8' : '#F8F4F1',
                borderLeft: i === 2 ? '0.35vw solid #C4978F' : '0.35vw solid #E8D9D5',
              }}
            >
              <p className="font-body" style={{ fontSize: '1.8vw', color: '#9B8A86' }}>{label}</p>
              <p
                className="font-body font-semibold"
                style={{ fontSize: '1.8vw', color: i === 2 ? '#C4978F' : '#2D2523' }}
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
