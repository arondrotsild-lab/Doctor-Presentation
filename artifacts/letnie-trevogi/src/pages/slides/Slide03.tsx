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

      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '2vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.5vw', color: '#D4A078', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Структура
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2C1A10' }}
        >
          Сегодня мы разберём:
        </h2>
        <div style={{ marginTop: '1.5vh', width: '5vw', height: '0.25vh', background: '#D4A078', borderRadius: '2px' }} />
      </div>

      {/* Two columns */}
      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '2vh', gap: '3vw' }}
      >
        {/* Column 1: Гипергидроз */}
        <div
          className="flex-1 rounded-2xl"
          style={{ background: '#FBE5D5', padding: '3vh 2.5vw', borderTop: '0.5vh solid #C96852' }}
        >
          <p
            className="font-display font-semibold mb-[2.5vh]"
            style={{ fontSize: '2.8vw', color: '#C96852' }}
          >
            1. Гипергидроз
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6vh' }}>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C96852', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10' }}>Что это такое</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C96852', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10' }}>Почему это важно</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C96852', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10' }}>Как работает ботулинотерапия</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C96852', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10' }}>Результаты и рекомендации</p>
            </div>
          </div>
        </div>

        {/* Column 2: Кольца Венеры */}
        <div
          className="flex-1 rounded-2xl"
          style={{ background: '#FBE8DA', padding: '3vh 2.5vw', borderTop: '0.5vh solid #D4A078' }}
        >
          <p
            className="font-display font-semibold mb-[2.5vh]"
            style={{ fontSize: '2.8vw', color: '#C96852' }}
          >
            2. Кольца Венеры
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.6vh' }}>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10' }}>Что это такое</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10' }}>Почему появляются</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10' }}>Что такое бланширование</p>
            </div>
            <div className="flex items-center" style={{ gap: '1vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0 }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10' }}>Результаты и рекомендации</p>
            </div>
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
