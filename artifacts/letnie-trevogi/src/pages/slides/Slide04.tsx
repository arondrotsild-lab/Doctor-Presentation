const BAR = (
  <div
    className="absolute top-0 left-0 right-0"
    style={{ height: '0.7vh', background: 'linear-gradient(90deg, #C4978F, #A8BDB8)' }}
  />
);

const SIG = (
  <p
    className="absolute font-body italic"
    style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#9B8A86', opacity: 0.7 }}
  >
    Карнаущенко Жасмин Ильдаровна
  </p>
);

export default function Slide04() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#FAF6F2' }}
    >
      {BAR}

      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '2vh' }}>
        <p
          className="font-body uppercase tracking-widest mb-[0.8vh]"
          style={{ fontSize: '1.5vw', color: '#C4978F', fontWeight: 600, letterSpacing: '0.2em' }}
        >
          Гипергидроз
        </p>
        <h2
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '4vw', color: '#2D2523' }}
        >
          Гипергидроз — это...
        </h2>
        <div style={{ marginTop: '1.5vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
      </div>

      <div style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh' }}>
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
              background: item.highlight ? '#F4EBE8' : 'transparent',
              borderLeft: item.highlight ? '0.35vw solid #C4978F' : '0.35vw solid #E8D9D5',
            }}
          >
            <p
              className="font-body"
              style={{
                fontSize: '2.1vw',
                color: item.highlight ? '#2D2523' : '#2D2523',
                lineHeight: 1.4,
                fontWeight: item.highlight ? 600 : 400,
              }}
            >
              {item.text}
            </p>
          </div>
        ))}
      </div>

      {SIG}
    </div>
  );
}
