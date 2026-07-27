export default function Slide01() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(145deg, #FDE8D5 0%, #F5D5BE 45%, #EBBFA0 80%, #E5B090 100%)' }}
    >

      {/* Decorative orbs */}
      <div className="absolute pointer-events-none" style={{ width: '50vw', height: '50vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.13) 0%, transparent 60%)', top: '-18vw', right: '-12vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '35vw', height: '35vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,160,120,0.15) 0%, transparent 60%)', bottom: '-10vw', left: '-8vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '22vw', height: '22vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.08) 0%, transparent 60%)', top: '20vh', left: '20vw' }} />
      {/* Top gradient bar */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '1vh', background: 'linear-gradient(90deg, #C96852, #D4A078)' }}
      />

      {/* Left accent stripe */}
      <div
        className="absolute rounded-full"
        style={{
          left: '5vw', top: '15vh', bottom: '15vh', width: '0.3vw',
          background: 'linear-gradient(180deg, #C96852 0%, #D4A078 100%)',
        }}
      />
      {/* Right accent stripe */}
      <div
        className="absolute rounded-full"
        style={{
          right: '5vw', top: '15vh', bottom: '15vh', width: '0.3vw',
          background: 'linear-gradient(180deg, #D4A078 0%, #C96852 100%)',
        }}
      />

      {/* Year badge */}
      <div
        className="font-body tracking-widest uppercase mb-[4vh]"
        style={{ fontSize: '1.6vw', color: '#D4A078', fontWeight: 300, letterSpacing: '0.35em' }}
      >
        2026
      </div>

      {/* Content */}
      <div className="text-center" style={{ paddingLeft: '12vw', paddingRight: '12vw' }}>
        <p
          className="font-body uppercase tracking-widest mb-[2vh]"
          style={{ fontSize: '1.8vw', color: '#A07860', fontWeight: 300, letterSpacing: '0.28em', textWrap: 'balance' }}
        >
          Летние тревоги
        </p>

        <h1
          className="font-display font-semibold leading-tight mb-[2.5vh]"
          style={{ fontSize: '5.2vw', color: '#2C1A10', textWrap: 'balance' }}
        >
          Гипергидроз и кольца Венеры
        </h1>

        <p
          className="font-body font-light mb-[6vh]"
          style={{ fontSize: '2.2vw', color: '#C08870', letterSpacing: '0.05em' }}
        >
          ботулинотерапия как метод выбора
        </p>

        {/* Divider */}
        <div
          className="mx-auto mb-[4vh]"
          style={{ width: '8vw', height: '1px', background: '#E8C8B5' }}
        />

        {/* Author block */}
        <p
          className="font-display font-medium mb-[1vh]"
          style={{ fontSize: '2.6vw', color: '#2C1A10' }}
        >
          Карнаущенко Жасмин Ильдаровна
        </p>
        <p
          className="font-body font-light tracking-widest uppercase"
          style={{ fontSize: '1.5vw', color: '#A07860', letterSpacing: '0.25em' }}
        >
          Врач-косметолог
        </p>
      </div>

      {/* Bottom bar */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: '0.5vh', background: 'linear-gradient(90deg, #D4A078, #C96852)' }}
      />

      {/* Signature */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.3vw', color: '#A07860', opacity: 0.55 }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
