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
  const botoxSrc = `${import.meta.env.BASE_URL}botox-procedure.jpg`;

  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex"
      style={{ background: 'linear-gradient(155deg, #FDF1E8 0%, #F7E3D0 55%, #F0D4BC 100%)' }}
    >
      {BAR}

      {/* Decorative orbs */}
      <div className="absolute pointer-events-none" style={{ width: '35vw', height: '35vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.08) 0%, transparent 65%)', top: '-10vw', left: '-8vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '22vw', height: '22vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,160,120,0.10) 0%, transparent 65%)', bottom: '-6vw', left: '30vw' }} />

      {/* LEFT: text content */}
      <div
        className="flex flex-col justify-center"
        style={{ width: '52%', paddingLeft: '6vw', paddingRight: '3vw', paddingTop: '5vh', paddingBottom: '4vh' }}
      >
        <p
          className="font-body uppercase tracking-widest mb-[1vh]"
          style={{ fontSize: '1.4vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Почему именно летом
        </p>
        <h2
          className="font-display font-semibold leading-tight mb-[0.8vh]"
          style={{ fontSize: '3.6vw', color: '#2C1A10' }}
        >
          Почему «летние тревоги»?
        </h2>
        <div style={{ marginBottom: '3vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />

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
            style={{ marginBottom: '2vh' }}
          >
            <span
              className="flex-shrink-0 rounded-full flex items-center justify-center font-body font-semibold"
              style={{
                width: '2.2vw', height: '2.2vw', minWidth: '2.2vw',
                background: i === 4 ? '#C96852' : '#F8E4D5',
                color: i === 4 ? '#FDF1E8' : '#C96852',
                fontSize: '1.3vw', marginRight: '1.3vw', marginTop: '0.2vh',
              }}
            >
              {i + 1}
            </span>
            <p
              className="font-body"
              style={{ fontSize: '1.95vw', color: '#2C1A10', lineHeight: 1.45, fontWeight: i === 4 ? 600 : 400 }}
            >
              {text}
            </p>
          </div>
        ))}
      </div>

      {/* RIGHT: photo */}
      <div
        className="flex items-center justify-center"
        style={{ width: '48%', paddingRight: '4vw', paddingTop: '6vh', paddingBottom: '5vh', position: 'relative' }}
      >
        {/* Decorative background shape */}
        <div
          className="absolute"
          style={{
            right: '2vw',
            top: '8vh',
            bottom: '6vh',
            width: '42vw',
            borderRadius: '2vw',
            background: 'linear-gradient(160deg, rgba(201,104,82,0.12) 0%, rgba(212,160,120,0.18) 100%)',
          }}
        />

        {/* Photo with rounded corners and shadow */}
        <div
          style={{
            position: 'relative',
            zIndex: 2,
            width: '38vw',
            height: '78vh',
            borderRadius: '1.8vw',
            overflow: 'hidden',
            boxShadow: '0 12px 48px rgba(150,70,50,0.22), 0 2px 8px rgba(150,70,50,0.10)',
            border: '0.3vw solid rgba(255,255,255,0.7)',
          }}
        >
          <img
            src={botoxSrc}
            alt="Ботулинотерапия"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center center',
            }}
          />
          {/* Subtle gradient overlay at bottom */}
          <div
            style={{
              position: 'absolute',
              bottom: 0,
              left: 0,
              right: 0,
              height: '25%',
              background: 'linear-gradient(to top, rgba(45,26,16,0.35) 0%, transparent 100%)',
            }}
          />
          {/* Caption on photo */}
          <p
            className="font-body"
            style={{
              position: 'absolute',
              bottom: '2.5vh',
              left: '1.5vw',
              right: '1.5vw',
              textAlign: 'center',
              fontSize: '1.35vw',
              color: 'rgba(255,255,255,0.92)',
              letterSpacing: '0.08em',
              fontWeight: 300,
            }}
          >
            Точный результат без реабилитации
          </p>
        </div>

        {/* Accent dot */}
        <div className="absolute" style={{ width: '1vw', height: '1vw', borderRadius: '50%', background: '#C96852', opacity: 0.6, top: '10vh', right: '3.5vw', zIndex: 3 }} />
        <div className="absolute" style={{ width: '0.6vw', height: '0.6vw', borderRadius: '50%', background: '#D4A078', opacity: 0.7, bottom: '8vh', right: '5vw', zIndex: 3 }} />
      </div>

      {SIG}
    </div>
  );
}
