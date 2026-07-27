export default function Slide01() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col items-center justify-center"
      style={{ background: 'linear-gradient(145deg, #FAF6F2 0%, #F4EBE7 55%, #EDE3DE 100%)' }}
    >
      {/* Top gradient bar */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '1vh', background: 'linear-gradient(90deg, #C4978F, #A8BDB8)' }}
      />

      {/* Left accent stripe */}
      <div
        className="absolute rounded-full"
        style={{
          left: '5vw', top: '15vh', bottom: '15vh', width: '0.3vw',
          background: 'linear-gradient(180deg, #C4978F 0%, #A8BDB8 100%)',
        }}
      />
      {/* Right accent stripe */}
      <div
        className="absolute rounded-full"
        style={{
          right: '5vw', top: '15vh', bottom: '15vh', width: '0.3vw',
          background: 'linear-gradient(180deg, #A8BDB8 0%, #C4978F 100%)',
        }}
      />

      {/* Year badge */}
      <div
        className="font-body tracking-widest uppercase mb-[4vh]"
        style={{ fontSize: '1.6vw', color: '#A8BDB8', fontWeight: 300, letterSpacing: '0.35em' }}
      >
        2026
      </div>

      {/* Content */}
      <div className="text-center" style={{ paddingLeft: '12vw', paddingRight: '12vw' }}>
        <p
          className="font-body uppercase tracking-widest mb-[2vh]"
          style={{ fontSize: '1.8vw', color: '#9B8A86', fontWeight: 300, letterSpacing: '0.28em', textWrap: 'balance' }}
        >
          Летние тревоги
        </p>

        <h1
          className="font-display font-semibold leading-tight mb-[2.5vh]"
          style={{ fontSize: '5.2vw', color: '#2D2523', textWrap: 'balance' }}
        >
          Гипергидроз и кольца Венеры
        </h1>

        <p
          className="font-body font-light mb-[6vh]"
          style={{ fontSize: '2.2vw', color: '#8A9E9A', letterSpacing: '0.05em' }}
        >
          ботулинотерапия как метод выбора
        </p>

        {/* Divider */}
        <div
          className="mx-auto mb-[4vh]"
          style={{ width: '8vw', height: '1px', background: '#DDD0CC' }}
        />

        {/* Author block */}
        <p
          className="font-display font-medium mb-[1vh]"
          style={{ fontSize: '2.6vw', color: '#2D2523' }}
        >
          Карнаущенко Жасмин Ильдаровна
        </p>
        <p
          className="font-body font-light tracking-widest uppercase"
          style={{ fontSize: '1.5vw', color: '#9B8A86', letterSpacing: '0.25em' }}
        >
          Врач-косметолог
        </p>
      </div>

      {/* Bottom bar */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: '0.5vh', background: 'linear-gradient(90deg, #A8BDB8, #C4978F)' }}
      />

      {/* Signature */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.3vw', color: '#9B8A86', opacity: 0.55 }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
