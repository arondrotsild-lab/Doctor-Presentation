import photo from '@assets/2026-07-11_14.16.09_1785143102219.jpg';

export default function Slide01() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex"
      style={{ background: 'linear-gradient(145deg, #FDE8D5 0%, #F5D5BE 45%, #EBBFA0 80%, #E5B090 100%)' }}
    >
      {/* Decorative orbs */}
      <div className="absolute pointer-events-none" style={{ width: '50vw', height: '50vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.13) 0%, transparent 60%)', top: '-18vw', right: '-12vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '35vw', height: '35vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,160,120,0.15) 0%, transparent 60%)', bottom: '-10vw', left: '-5vw' }} />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0" style={{ height: '0.9vh', background: 'linear-gradient(90deg, #C96852, #D4A078)' }} />
      {/* Bottom bar */}
      <div className="absolute bottom-0 left-0 right-0" style={{ height: '0.5vh', background: 'linear-gradient(90deg, #D4A078, #C96852)' }} />

      {/* LEFT: text */}
      <div
        className="flex flex-col justify-center"
        style={{ width: '54%', paddingLeft: '6vw', paddingRight: '3vw', paddingTop: '3vh', paddingBottom: '3vh' }}
      >
        {/* Left accent stripe */}
        <div className="absolute rounded-full" style={{ left: '2.5vw', top: '18vh', bottom: '18vh', width: '0.28vw', background: 'linear-gradient(180deg, #C96852 0%, #D4A078 100%)' }} />

        {/* Year */}
        <p className="font-body uppercase tracking-widest mb-[2.5vh]" style={{ fontSize: '1.4vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.35em' }}>
          2026
        </p>

        {/* Eyebrow */}
        <p className="font-body uppercase tracking-widest mb-[1.5vh]" style={{ fontSize: '1.5vw', color: '#A07860', fontWeight: 300, letterSpacing: '0.25em' }}>
          Летние тревоги
        </p>

        {/* Title */}
        <h1 className="font-display font-semibold leading-tight mb-[2vh]" style={{ fontSize: '4.4vw', color: '#2C1A10', textWrap: 'balance' }}>
          Гипергидроз<br />и кольца Венеры
        </h1>

        {/* Subtitle */}
        <p className="font-body font-light mb-[4vh]" style={{ fontSize: '1.9vw', color: '#8C5840', letterSpacing: '0.05em' }}>
          ботулинотерапия как метод выбора
        </p>

        {/* Divider */}
        <div style={{ width: '6vw', height: '1px', background: 'linear-gradient(90deg, #C96852, #D4A078)', marginBottom: '3.5vh' }} />

        {/* Author */}
        <p className="font-display font-semibold mb-[0.6vh]" style={{ fontSize: '2.4vw', color: '#2C1A10' }}>
          Карнаущенко Жасмин Ильдаровна
        </p>
        <p className="font-body font-light uppercase tracking-widest" style={{ fontSize: '1.3vw', color: '#A07860', letterSpacing: '0.22em' }}>
          Врач-косметолог
        </p>
      </div>

      {/* RIGHT: photo */}
      <div
        className="flex items-center justify-center"
        style={{ width: '46%', position: 'relative' }}
      >
        {/* Outer decorative ring */}
        <div
          className="absolute"
          style={{
            width: '36vw',
            height: '36vw',
            borderRadius: '50%',
            background: 'linear-gradient(135deg, rgba(201,104,82,0.35) 0%, rgba(212,160,120,0.15) 50%, rgba(201,104,82,0.30) 100%)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
        {/* Middle decorative ring */}
        <div
          className="absolute"
          style={{
            width: '32.5vw',
            height: '32.5vw',
            borderRadius: '50%',
            background: 'rgba(255,255,255,0.18)',
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
          }}
        />
        {/* Photo circle */}
        <div
          style={{
            width: '29vw',
            height: '29vw',
            borderRadius: '50%',
            overflow: 'hidden',
            position: 'relative',
            zIndex: 2,
            boxShadow: '0 8px 40px rgba(150,70,50,0.25)',
            border: '0.4vw solid rgba(255,255,255,0.6)',
          }}
        >
          <img
            src={photo}
            alt="Карнаущенко Жасмин Ильдаровна"
            style={{
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: 'center top',
            }}
          />
        </div>

        {/* Small accent dot top-left of photo */}
        <div className="absolute" style={{ width: '1.2vw', height: '1.2vw', borderRadius: '50%', background: '#C96852', opacity: 0.7, top: 'calc(50% - 15vw)', left: 'calc(50% - 15vw)', zIndex: 3 }} />
        {/* Small accent dot bottom-right */}
        <div className="absolute" style={{ width: '0.8vw', height: '0.8vw', borderRadius: '50%', background: '#D4A078', opacity: 0.8, top: 'calc(50% + 13vw)', left: 'calc(50% + 13vw)', zIndex: 3 }} />
      </div>

      {/* Signature */}
      <p className="absolute font-body italic" style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.2vw', color: '#A07860', opacity: 0.5 }}>
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
