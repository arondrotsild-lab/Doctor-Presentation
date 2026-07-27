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

export default function Slide03() {
  const hyperSrc = `${import.meta.env.BASE_URL}hyperhidrosis.jpg`;
  const venusSrc = `${import.meta.env.BASE_URL}venus-rings.jpg`;

  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: 'linear-gradient(155deg, #FDF1E8 0%, #F7E3D0 55%, #F0D4BC 100%)' }}
    >
      {BAR}
      {/* Decorative background orbs */}
      <div className="absolute pointer-events-none" style={{ width: '40vw', height: '40vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.09) 0%, transparent 65%)', top: '-12vw', right: '-8vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '28vw', height: '28vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,160,120,0.11) 0%, transparent 65%)', bottom: '-8vw', left: '-5vw' }} />

      {/* Title */}
      <div style={{ paddingTop: '4vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1.5vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.4vw', color: '#D4A078', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Структура
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '3.8vw', color: '#2C1A10' }}
        >
          Сегодня мы разберём:
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#D4A078', borderRadius: '2px' }} />
      </div>

      {/* Two columns */}
      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1.5vh', gap: '3vw', height: '68vh' }}
      >
        {/* Column 1: Гипергидроз */}
        <div
          className="flex-1 rounded-2xl overflow-hidden"
          style={{ background: '#FBE5D5', borderTop: '0.5vh solid #C96852', display: 'flex', flexDirection: 'column' }}
        >
          {/* Photo */}
          <div style={{ height: '34vh', overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
            <img
              src={hyperSrc}
              alt="Гипергидроз"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' }}
            />
            {/* Gradient overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, transparent 50%, rgba(251,229,213,0.95) 100%)',
            }} />
            {/* Badge */}
            <div style={{
              position: 'absolute', top: '1.5vh', left: '1.5vw',
              background: '#C96852', borderRadius: '0.5vw',
              padding: '0.4vh 1vw',
            }}>
              <p className="font-body" style={{ fontSize: '1.2vw', color: '#fff', fontWeight: 600, letterSpacing: '0.08em' }}>ГИПЕРГИДРОЗ</p>
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: '1.8vh 2.5vw 2vh', flex: 1 }}>
            <p
              className="font-display font-semibold mb-[1.5vh]"
              style={{ fontSize: '2.4vw', color: '#C96852' }}
            >
              1. Гипергидроз
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1vh' }}>
              {['Что это такое', 'Почему это важно', 'Как работает ботулинотерапия', 'Результаты и рекомендации'].map((text, i) => (
                <div key={i} className="flex items-center" style={{ gap: '0.9vw' }}>
                  <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#C96852', flexShrink: 0 }} />
                  <p className="font-body" style={{ fontSize: '1.75vw', color: '#2C1A10' }}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Column 2: Кольца Венеры */}
        <div
          className="flex-1 rounded-2xl overflow-hidden"
          style={{ background: '#FBE8DA', borderTop: '0.5vh solid #D4A078', display: 'flex', flexDirection: 'column' }}
        >
          {/* Photo */}
          <div style={{ height: '34vh', overflow: 'hidden', position: 'relative', flexShrink: 0 }}>
            <img
              src={venusSrc}
              alt="Кольца Венеры"
              style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center center' }}
            />
            {/* Gradient overlay */}
            <div style={{
              position: 'absolute', inset: 0,
              background: 'linear-gradient(to bottom, transparent 50%, rgba(251,232,218,0.95) 100%)',
            }} />
            {/* Badge */}
            <div style={{
              position: 'absolute', top: '1.5vh', left: '1.5vw',
              background: '#D4A078', borderRadius: '0.5vw',
              padding: '0.4vh 1vw',
            }}>
              <p className="font-body" style={{ fontSize: '1.2vw', color: '#fff', fontWeight: 600, letterSpacing: '0.08em' }}>КОЛЬЦА ВЕНЕРЫ</p>
            </div>
          </div>

          {/* Content */}
          <div style={{ padding: '1.8vh 2.5vw 2vh', flex: 1 }}>
            <p
              className="font-display font-semibold mb-[1.5vh]"
              style={{ fontSize: '2.4vw', color: '#D4A078' }}
            >
              2. Кольца Венеры
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.1vh' }}>
              {['Что это такое', 'Почему появляются', 'Что такое бланширование', 'Результаты и рекомендации'].map((text, i) => (
                <div key={i} className="flex items-center" style={{ gap: '0.9vw' }}>
                  <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0 }} />
                  <p className="font-body" style={{ fontSize: '1.75vw', color: '#2C1A10' }}>{text}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
