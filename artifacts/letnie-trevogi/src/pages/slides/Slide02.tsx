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

export default function Slide02() {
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

      {/* Title area */}
      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '2vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.5vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Почему именно летом
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2C1A10' }}
        >
          Почему «летние тревоги»?
        </h2>
        <div style={{ marginTop: '1.5vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
      </div>

      {/* Content */}
      <div style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1.5vh' }}>
        {[
          'Пациент видит проблему каждый день',
          'Открытая одежда, отпуск, пляж, активная социализация',
          'Мотивация — максимальная',
          'Ограничения по времени на реабилитацию — минимальные',
          'Ботулинотерапия — быстро, безопасно, без реабилитации',
        ].map((text, i) => (
          <div
            key={i}
            className="flex items-start"
            style={{ marginBottom: '2.4vh' }}
          >
            <span
              className="flex-shrink-0 rounded-full flex items-center justify-center font-body font-semibold"
              style={{
                width: '2.4vw', height: '2.4vw', minWidth: '2.4vw',
                background: i === 4 ? '#C96852' : '#F8E4D5',
                color: i === 4 ? '#FDF1E8' : '#C96852',
                fontSize: '1.4vw', marginRight: '1.5vw', marginTop: '0.2vh',
              }}
            >
              {i + 1}
            </span>
            <p
              className="font-body"
              style={{ fontSize: '2.1vw', color: '#2C1A10', lineHeight: 1.4, fontWeight: i === 4 ? 600 : 400 }}
            >
              {text}
            </p>
          </div>
        ))}
      </div>

      {SIG}
    </div>
  );
}
