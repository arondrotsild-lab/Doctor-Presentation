import photo from '@assets/IMG_6325_1785158204863.jpg';

export default function Slide21() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex"
      style={{ background: 'linear-gradient(145deg, #FDE8D5 0%, #F5D5BE 45%, #EBBFA0 80%, #E5B090 100%)' }}
    >
      {/* Decorative orbs */}
      <div className="absolute pointer-events-none" style={{ width: '55vw', height: '55vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.13) 0%, transparent 60%)', top: '-20vw', right: '-14vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '38vw', height: '38vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,160,120,0.15) 0%, transparent 60%)', bottom: '-12vw', left: '-6vw' }} />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0" style={{ height: '0.9vh', background: 'linear-gradient(90deg, #C96852, #D4A078)' }} />
      {/* Bottom bar */}
      <div className="absolute bottom-0 left-0 right-0" style={{ height: '0.5vh', background: 'linear-gradient(90deg, #D4A078, #C96852)' }} />

      {/* RIGHT: photo (mirrored layout vs Slide01) */}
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

        {/* Accent dots */}
        <div className="absolute" style={{ width: '1.2vw', height: '1.2vw', borderRadius: '50%', background: '#C96852', opacity: 0.7, top: 'calc(50% - 15vw)', left: 'calc(50% + 12vw)', zIndex: 3 }} />
        <div className="absolute" style={{ width: '0.8vw', height: '0.8vw', borderRadius: '50%', background: '#D4A078', opacity: 0.8, top: 'calc(50% + 13vw)', left: 'calc(50% - 14vw)', zIndex: 3 }} />
      </div>

      {/* LEFT: text */}
      <div
        className="flex flex-col justify-center"
        style={{ width: '54%', paddingLeft: '3vw', paddingRight: '6vw', paddingTop: '3vh', paddingBottom: '3vh' }}
      >
        {/* Right accent stripe */}
        <div className="absolute rounded-full" style={{ right: '2.5vw', top: '18vh', bottom: '18vh', width: '0.28vw', background: 'linear-gradient(180deg, #C96852 0%, #D4A078 100%)' }} />

        {/* Eyebrow */}
        <p className="font-body uppercase tracking-widest mb-[2vh]" style={{ fontSize: '1.4vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.35em' }}>
          Летние тревоги
        </p>

        {/* Main message */}
        <h1 className="font-display font-semibold leading-tight mb-[3vh]" style={{ fontSize: '4.2vw', color: '#2C1A10', textWrap: 'balance' }}>
          Благодарю<br />за внимание!
        </h1>

        {/* Divider */}
        <div style={{ width: '6vw', height: '1px', background: 'linear-gradient(90deg, #C96852, #D4A078)', marginBottom: '3vh' }} />

        {/* Subtitle */}
        <p className="font-body font-light mb-[4.5vh]" style={{ fontSize: '2vw', color: '#8C5840', letterSpacing: '0.04em', lineHeight: 1.5 }}>
          Берегите себя<br />и своих близких
        </p>

        {/* Author block */}
        <div
          style={{
            display: 'inline-flex',
            flexDirection: 'column',
            gap: '0.4vh',
            padding: '1.8vh 2vw',
            background: 'rgba(255,255,255,0.45)',
            backdropFilter: 'blur(12px)',
            borderRadius: '0.8vw',
            borderLeft: '0.3vw solid #C96852',
            boxShadow: '0 4px 20px rgba(180,70,30,0.10)',
          }}
        >
          <p className="font-display font-semibold" style={{ fontSize: '2.2vw', color: '#2C1A10' }}>
            Карнаущенко Жасмин Ильдаровна
          </p>
          <p className="font-body font-light uppercase tracking-widest" style={{ fontSize: '1.2vw', color: '#A07860', letterSpacing: '0.22em' }}>
            Врач-косметолог
          </p>
        </div>
      </div>

      {/* Signature */}
      <p className="absolute font-body italic" style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.2vw', color: '#A07860', opacity: 0.5 }}>
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
