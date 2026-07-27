import bgPhoto from '@assets/slide11-bg.jpg';

const forbidden = ['Сауна / баня', 'Солярий', 'Горячий душ', 'Интенсивный спорт'];

const rules = [
  {
    time: '4 часа',
    text: 'Не наклоняться, не ложиться, без физических нагрузок',
  },
  {
    time: '2 недели',
    text: 'Без сауны, бани, солярия, горячего душа и спорта',
  },
];

export default function Slide11() {
  return (
    <div className="relative h-screen w-screen overflow-hidden" style={{ background: '#EDE3D3' }}>
      {/* The realistic sauna photograph remains visible as a quiet, warm backdrop. */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: 'center 42%', filter: 'saturate(0.72) sepia(0.12)' }}
      />

      {/* A high-key editorial wash keeps the copy readable without hiding the photo. */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(105deg, rgba(247,241,231,0.98) 0%, rgba(246,239,226,0.96) 35%, rgba(241,230,213,0.86) 57%, rgba(225,207,183,0.48) 78%, rgba(104,75,50,0.12) 100%)',
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(180deg, rgba(255,252,246,0.34) 0%, transparent 25%, transparent 82%, rgba(71,47,29,0.18) 100%)',
        }}
      />

      {/* Slim champagne rule instead of a warning bar. */}
      <div
        className="absolute left-0 right-0 top-0"
        style={{
          height: '0.55vh',
          background: 'linear-gradient(90deg, #A98055, #D7B992 48%, #A98055)',
        }}
      />

      <div
        className="relative flex h-full"
        style={{
          gap: '4vw',
          padding: '6vh 5vw 4vh',
        }}
      >
        {/* Main copy column */}
        <div className="flex flex-col" style={{ width: '56%' }}>
          <div style={{ marginBottom: '2.4vh' }}>
            <p
              className="font-body uppercase"
              style={{
                color: '#957453',
                fontSize: '1.1vw',
                fontWeight: 700,
                letterSpacing: '0.34em',
                marginBottom: '0.8vh',
              }}
            >
              Гипергидроз · забота о результате
            </p>
            <h2
              className="font-display font-bold leading-none"
              style={{
                color: '#3D3025',
                fontSize: '5.05vw',
                letterSpacing: '-0.02em',
                margin: 0,
              }}
            >
              Режим после
            </h2>
            <h2
              className="font-display font-bold leading-none"
              style={{
                color: '#9A7650',
                fontSize: '5.05vw',
                fontStyle: 'italic',
                letterSpacing: '-0.02em',
                margin: '0.15vh 0 1.7vh',
              }}
            >
              процедуры
            </h2>
            <div
              style={{
                background: 'linear-gradient(90deg, #A98055, rgba(169,128,85,0))',
                height: '0.2vh',
                width: '7vw',
              }}
            />
          </div>

          <div className="flex flex-col" style={{ gap: '1.25vh' }}>
            {rules.map(({ time, text }, index) => (
              <div
                key={time}
                className="flex items-stretch"
                style={{
                  background: index === 1 ? 'rgba(235,220,199,0.86)' : 'rgba(255,252,246,0.78)',
                  border: `1px solid ${index === 1 ? 'rgba(154,118,80,0.48)' : 'rgba(154,118,80,0.25)'}`,
                  borderRadius: '0.65vw',
                  boxShadow: '0 9px 28px rgba(86,59,35,0.09)',
                  minHeight: '9vh',
                  overflow: 'hidden',
                }}
              >
                <div
                  className="flex flex-col justify-center"
                  style={{
                    background: index === 1 ? '#9A7650' : '#C4A47D',
                    color: '#FFFDF8',
                    padding: '1.4vh 1.35vw',
                    width: '26%',
                  }}
                >
                  <span
                    className="font-display font-bold"
                    style={{ fontSize: '2.35vw', lineHeight: 1 }}
                  >
                    {time}
                  </span>
                  <span
                    className="font-body uppercase"
                    style={{ fontSize: '0.78vw', letterSpacing: '0.16em', marginTop: '0.7vh', opacity: 0.82 }}
                  >
                    режим
                  </span>
                </div>
                <div
                  className="flex items-center"
                  style={{
                    color: '#45372A',
                    flex: 1,
                    fontSize: '1.72vw',
                    lineHeight: 1.3,
                    padding: '1.4vh 1.5vw',
                  }}
                >
                  <p className="font-body" style={{ margin: 0 }}>
                    {text}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <p
            className="font-body"
            style={{
              color: '#80654A',
              fontSize: '1.3vw',
              lineHeight: 1.45,
              margin: '2.3vh 0 0',
              maxWidth: '91%',
            }}
          >
            Спокойный режим помогает процедуре раскрыть эффект полностью.
          </p>
        </div>

        {/* Photo-side information card */}
        <div className="flex flex-col justify-between" style={{ width: '40%', paddingTop: '7vh', paddingBottom: '1.3vh' }}>
          <div
            style={{
              background: 'rgba(250,246,239,0.91)',
              border: '1px solid rgba(255,255,255,0.72)',
              borderRadius: '0.85vw',
              boxShadow: '0 14px 38px rgba(57,39,24,0.16)',
              padding: '2.15vh 1.8vw 2.4vh',
            }}
          >
            <p
              className="font-body uppercase"
              style={{
                color: '#9A7650',
                fontSize: '1.02vw',
                fontWeight: 700,
                letterSpacing: '0.2em',
                margin: '0 0 1.4vh',
              }}
            >
              В первые 2 недели
            </p>
            <p
              className="font-display font-bold"
              style={{ color: '#3D3025', fontSize: '2.55vw', lineHeight: 1.05, margin: '0 0 1.7vh' }}
            >
              Что лучше<br />
              отложить
            </p>
            <div style={{ borderTop: '1px solid rgba(154,118,80,0.25)' }}>
              {forbidden.map((item) => (
                <div
                  key={item}
                  className="flex items-center"
                  style={{
                    borderBottom: '1px solid rgba(154,118,80,0.18)',
                    color: '#564333',
                    gap: '0.65vw',
                    padding: '1.05vh 0',
                  }}
                >
                  <span
                    aria-hidden="true"
                    style={{
                      background: '#B18A61',
                      borderRadius: '50%',
                      height: '0.42vw',
                      width: '0.42vw',
                    }}
                  />
                  <span className="font-body" style={{ fontSize: '1.5vw' }}>
                    {item}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div
            style={{
              background: 'rgba(61,48,37,0.86)',
              borderRadius: '0.7vw',
              boxShadow: '0 10px 28px rgba(57,39,24,0.18)',
              color: '#F8F0E3',
              padding: '1.8vh 1.8vw',
            }}
          >
            <p
              className="font-body uppercase"
              style={{ color: '#D9B98F', fontSize: '0.98vw', fontWeight: 700, letterSpacing: '0.18em', margin: '0 0 0.8vh' }}
            >
              Почему это важно
            </p>
            <p className="font-display" style={{ fontSize: '1.8vw', fontStyle: 'italic', lineHeight: 1.25, margin: 0 }}>
              «Берегите зону — так эффект процедуры сохранится дольше».
            </p>
          </div>
        </div>
      </div>

      <p
        className="absolute font-body italic"
        style={{ bottom: '1.7vh', color: 'rgba(91,68,45,0.58)', fontSize: '1.1vw', right: '3vw' }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}