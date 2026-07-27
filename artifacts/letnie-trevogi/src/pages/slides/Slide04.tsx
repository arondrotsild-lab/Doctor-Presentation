import hyperhidrosisPhoto from '@assets/generated_images/hyperhidrosis-clinical-photo.jpg';
import palmsPhoto from '@assets/generated_images/hyperhidrosis-palms.jpg';
import sweatStainPhoto from '@assets/generated_images/hyperhidrosis-sweat-stain.jpg';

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

export default function Slide04() {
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
          style={{ fontSize: '1.5vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Гипергидроз
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2C1A10' }}
        >
          Гипергидроз — это...
        </h2>
        <div style={{ marginTop: '1.5vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
      </div>

      <div style={{ paddingLeft: '6vw', paddingTop: '1vh', width: '70vw' }}>
        {[
          { text: 'Патологическое усиленное потоотделение', highlight: false },
          { text: 'Не связано с физической нагрузкой, температурой или эмоциями', highlight: false },
          { text: 'Значительно снижает качество жизни', highlight: false },
          { text: 'Ограничивает выбор одежды, социализацию, профессиональную деятельность', highlight: false },
          { text: 'Особенно актуален летом', highlight: true },
        ].map((item, i) => (
          <div
            key={i}
            className="flex items-start"
            style={{
              marginBottom: '2.2vh',
              padding: '1.5vh 1.5vw',
              borderRadius: '0.8vw',
              background: item.highlight ? '#FBE5D5' : 'transparent',
              borderLeft: item.highlight ? '0.35vw solid #C96852' : '0.35vw solid #EED0BC',
            }}
          >
            <p
              className="font-body"
              style={{
                fontSize: '2.1vw',
                color: item.highlight ? '#2C1A10' : '#2C1A10',
                lineHeight: 1.4,
                fontWeight: item.highlight ? 600 : 400,
              }}
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>

      {/* Two small thematic photos */}
      <div className="absolute flex flex-col gap-[1.5vh]" style={{ top: '28vh', right: '5vw' }}>
        <div
          className="overflow-hidden rounded-xl"
          style={{
            width: '16vw',
            height: '20vh',
            border: '0.3vw solid rgba(255,255,255,0.8)',
            boxShadow: '0 0.8vw 2vw rgba(121,73,49,0.18)',
          }}
        >
          <img
            src={palmsPhoto}
            alt="Гипергидроз ладоней"
            className="h-full w-full object-cover"
            style={{ objectPosition: 'center center' }}
          />
        </div>
        <div
          className="overflow-hidden rounded-xl"
          style={{
            width: '16vw',
            height: '20vh',
            border: '0.3vw solid rgba(255,255,255,0.8)',
            boxShadow: '0 0.8vw 2vw rgba(121,73,49,0.18)',
          }}
        >
          <img
            src={sweatStainPhoto}
            alt="Гипергидроз подмышек"
            className="h-full w-full object-cover"
            style={{ objectPosition: 'center center' }}
          />
        </div>
      </div>

      {SIG}
    </div>
  );
}
