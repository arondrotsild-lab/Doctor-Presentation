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

const rows = [
  ['Первичный', 'Вторичный'],
  ['Идиопатический', 'Симптом заболевания'],
  ['Начинается в подростковом возрасте', 'Может начаться в любом возрасте'],
  ['Локализованный (подмышки, ладони, стопы)', 'Часто генерализованный'],
  ['Генетически обусловленный', 'Связан с другими патологиями'],
  ['Показание для ботулинотерапии', 'Требует обследования у терапевта / эндокринолога'],
];

export default function Slide05() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#FAF6F2' }}
    >
      {BAR}

      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '2vh' }}>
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
          Виды гипергидроза
        </h2>
        <div style={{ marginTop: '1.5vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
      </div>

      {/* Table */}
      <div style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh' }}>
        <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
          <tbody>
            {rows.map((row, i) => (
              <tr key={i}>
                <td
                  style={{
                    padding: '1.3vh 1.8vw',
                    fontSize: i === 0 ? '2vw' : '1.85vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 400,
                    color: i === 0 ? '#FAF6F2' : '#2D2523',
                    background: i === 0 ? '#C4978F' : i % 2 === 0 ? '#FAF6F2' : '#F2EAE7',
                    borderBottom: '1px solid #E8D9D5',
                    width: '50%',
                    borderTopLeftRadius: i === 0 ? '0.6vw' : '0',
                    borderBottomLeftRadius: i === rows.length - 1 ? '0.6vw' : '0',
                  }}
                >
                  {row[0]}
                </td>
                <td
                  style={{
                    padding: '1.3vh 1.8vw',
                    fontSize: i === 0 ? '2vw' : '1.85vw',
                    fontFamily: 'var(--font-body-family)',
                    fontWeight: i === 0 ? 700 : 400,
                    color: i === 0 ? '#FAF6F2' : '#2D2523',
                    background: i === 0 ? '#A8BDB8' : i % 2 === 0 ? '#FAF6F2' : '#EBF2F0',
                    borderBottom: '1px solid #E8D9D5',
                    borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #E8D9D5',
                    borderTopRightRadius: i === 0 ? '0.6vw' : '0',
                    borderBottomRightRadius: i === rows.length - 1 ? '0.6vw' : '0',
                  }}
                >
                  {row[1]}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {SIG}
    </div>
  );
}
