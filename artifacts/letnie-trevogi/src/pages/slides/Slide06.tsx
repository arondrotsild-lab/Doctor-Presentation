import sweatGlandDiagram from '@assets/generated_images/sweat-gland-nobg.png';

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

const bullets = [
  'Внезапное появление гипергидроза',
  'Появление в зрелом возрасте',
  'Генерализованный характер',
];

const symptoms = [
  'Похудение',
  'Тахикардия',
  'Слабость, утомляемость',
  'Ночная потливость',
  'Нарушения менструального цикла',
];

export default function Slide06() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: 'linear-gradient(145deg, #FDF1E8 0%, #F5DFD0 50%, #EDD0BC 100%)' }}
    >
      {BAR}

      {/* Background orbs */}
      <div className="absolute pointer-events-none" style={{ width: '45vw', height: '45vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(201,104,82,0.08) 0%, transparent 65%)', top: '-14vw', right: '-10vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '30vw', height: '30vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(212,160,120,0.10) 0%, transparent 65%)', bottom: '-10vw', left: '-6vw' }} />

      {/* Diagram — large, background-free, right side decorative */}
      <div
        className="absolute pointer-events-none"
        style={{ right: '-2vw', bottom: '-4vh', width: '38vw', opacity: 0.92 }}
      >
        <img
          src={sweatGlandDiagram}
          alt="Строение потовой железы"
          style={{ width: '100%', display: 'block' }}
        />
      </div>

      {/* Soft gradient fade over diagram on the left edge so it blends */}
      <div
        className="absolute pointer-events-none"
        style={{
          right: 0, bottom: 0, width: '42vw', height: '100%',
          background: 'linear-gradient(to right, #F5DFD0 0%, rgba(245,223,208,0) 38%)',
        }}
      />

      {/* Header */}
      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '45vw', paddingBottom: '1.5vh', position: 'relative' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.5vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Гипергидроз
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '3.8vw', color: '#2C1A10' }}
        >
          Дифференциальная<br />диагностика
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
      </div>

      {/* Content — left column only, diagram sits on right */}
      <div style={{ paddingLeft: '6vw', paddingRight: '44vw', paddingTop: '1.5vh', position: 'relative' }}>

        <p className="font-body font-semibold" style={{ fontSize: '1.7vw', color: '#A07860', marginBottom: '1.6vh' }}>
          На что обратить внимание:
        </p>

        {/* Main bullets */}
        {bullets.map((text, i) => (
          <div key={i} className="flex items-start" style={{ marginBottom: '1.4vh', gap: '1vw' }}>
            <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#C96852', flexShrink: 0, marginTop: '0.75vh' }} />
            <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
          </div>
        ))}

        {/* Сопутствующие симптомы block */}
        <div
          style={{
            marginTop: '1.8vh',
            padding: '1.6vh 1.8vw',
            borderRadius: '0.8vw',
            background: 'rgba(201,104,82,0.08)',
            borderLeft: '0.35vw solid #C96852',
          }}
        >
          <p className="font-body font-semibold" style={{ fontSize: '1.9vw', color: '#2C1A10', marginBottom: '1vh' }}>
            Сопутствующие симптомы:
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6vh 2vw' }}>
            {symptoms.map((s, i) => (
              <p key={i} className="font-body" style={{ fontSize: '1.65vw', color: '#7A4A38' }}>
                — {s}
              </p>
            ))}
          </div>
        </div>

        {/* Action pill */}
        <div
          style={{
            marginTop: '2vh',
            padding: '1.4vh 2vw',
            borderRadius: '0.8vw',
            background: 'linear-gradient(135deg, #C96852 0%, #D4906A 100%)',
            display: 'inline-flex',
            alignItems: 'center',
            gap: '1vw',
            boxShadow: '0 0.4vw 1.2vw rgba(201,104,82,0.30)',
          }}
        >
          <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: 'rgba(255,255,255,0.7)', flexShrink: 0 }} />
          <p className="font-body font-semibold" style={{ fontSize: '1.7vw', color: '#FDF1E8', lineHeight: 1.3 }}>
            Направляем к терапевту / эндокринологу для исключения вторичного гипергидроза
          </p>
        </div>
      </div>

      {SIG}
    </div>
  );
}
