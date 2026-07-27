const BAR = (
  <div
    className="absolute top-0 left-0 right-0"
    style={{ height: '0.7vh', background: 'linear-gradient(90deg, #D4A078, #C96852)' }}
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

export default function Slide18() {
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

      <div style={{ paddingTop: '3.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.6vh]"
          style={{ fontSize: '1.5vw', color: '#D4A078', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Кольца Венеры
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '3.8vw', color: '#2C1A10' }}
        >
          Временные эффекты и режим
        </h2>
        <div style={{ marginTop: '1vh', width: '5vw', height: '0.25vh', background: '#D4A078', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh', gap: '3vw' }}
      >
        {/* Left: Temporary effects */}
        <div style={{ flex: 1 }}>
          <div
            style={{
              background: '#FBE5D5',
              borderRadius: '1vw',
              padding: '2vh 1.8vw',
              borderLeft: '0.4vw solid #C96852',
              marginBottom: '2vh',
            }}
          >
            <p className="font-body font-semibold mb-[1.2vh]" style={{ fontSize: '1.8vw', color: '#C96852' }}>
              Временные явления (1–2 недели):
            </p>
            {[
              'Лёгкая слабость мышц шеи',
              'Сложность поднять голову с подушки',
              'Сложность пить через трубочку',
            ].map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '1vh', gap: '0.8vw' }}>
                <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#C96852', flexShrink: 0, marginTop: '0.7vh' }} />
                <p className="font-body" style={{ fontSize: '1.85vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
              </div>
            ))}
            <p
              className="font-body font-semibold"
              style={{ fontSize: '1.8vw', color: '#8A5E59', marginTop: '1vh' }}
            >
              Это нормально! Проходит самостоятельно.
            </p>
          </div>

          {/* Additional recommendations */}
          <div
            style={{
              background: '#FBE8DA',
              borderRadius: '1vw',
              padding: '2vh 1.8vw',
              borderLeft: '0.4vw solid #D4A078',
            }}
          >
            <p className="font-body font-semibold mb-[1.2vh]" style={{ fontSize: '1.8vw', color: '#B86040' }}>
              Дополнительные рекомендации:
            </p>
            {[
              'Ежедневное увлажнение шеи',
              'SPF ежедневно',
              'Контроль осанки',
              'Упражнения для шеи',
            ].map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '0.9vh', gap: '0.8vw' }}>
                <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0, marginTop: '0.7vh' }} />
                <p className="font-body" style={{ fontSize: '1.85vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Regimen table */}
        <div style={{ width: '42vw' }}>
          <p className="font-body font-semibold mb-[1.5vh]" style={{ fontSize: '1.8vw', color: '#A07860' }}>
            Режим после процедуры:
          </p>
          <table style={{ width: '100%', borderCollapse: 'separate', borderSpacing: '0' }}>
            <tbody>
              {[
                ['Время', 'Ограничения'],
                ['Первые 4 часа', 'Не наклоняться, не ложиться, без активности'],
                ['Первые 2 недели', 'Сауна, баня, солярий, горячий душ, спорт — исключить'],
              ].map((row, i) => (
                <tr key={i}>
                  <td
                    style={{
                      padding: '1.5vh 1.5vw',
                      fontSize: i === 0 ? '1.75vw' : '1.85vw',
                      fontFamily: 'var(--font-body-family)',
                      fontWeight: i === 0 ? 700 : 600,
                      color: i === 0 ? '#FDF1E8' : '#2C1A10',
                      background: i === 0 ? '#D4A078' : '#FBE8DA',
                      borderBottom: '1px solid #EED0BC',
                      width: '35%',
                      borderTopLeftRadius: i === 0 ? '0.6vw' : '0',
                      borderBottomLeftRadius: i === 2 ? '0.6vw' : '0',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {row[0]}
                  </td>
                  <td
                    style={{
                      padding: '1.5vh 1.5vw',
                      fontSize: i === 0 ? '1.75vw' : '1.8vw',
                      fontFamily: 'var(--font-body-family)',
                      fontWeight: i === 0 ? 700 : 400,
                      color: i === 0 ? '#FDF1E8' : '#2C1A10',
                      background: i === 0 ? '#D4A078' : '#F4F9F8',
                      borderBottom: '1px solid #EED0BC',
                      borderLeft: i === 0 ? '1px solid rgba(255,255,255,0.3)' : '1px solid #EED0BC',
                      borderTopRightRadius: i === 0 ? '0.6vw' : '0',
                      borderBottomRightRadius: i === 2 ? '0.6vw' : '0',
                    }}
                  >
                    {row[1]}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {SIG}
    </div>
  );
}
