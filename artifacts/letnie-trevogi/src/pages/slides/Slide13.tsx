export default function Slide13() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col"
      style={{ background: 'linear-gradient(145deg, #F5D5C0 0%, #EBBFA5 40%, #E0A888 70%, #D4946E 100%)' }}
    >

      {/* Decorative orbs */}
      <div className="absolute pointer-events-none" style={{ width: '55vw', height: '55vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 60%)', top: '-20vw', right: '-15vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '35vw', height: '35vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 60%)', bottom: '-12vw', left: '-8vw' }} />
      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '1vh', background: 'linear-gradient(90deg, #D4A078, #C96852)' }}
      />

      {/* Section label */}
      <div
        className="flex items-center justify-center flex-1 flex-col"
        style={{ paddingLeft: '10vw', paddingRight: '10vw' }}
      >
        <p
          className="font-body uppercase tracking-widest mb-[3vh]"
          style={{ fontSize: '1.6vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.3em' }}
        >
          Часть II
        </p>

        <h1
          className="font-display font-semibold text-center leading-tight mb-[3vh]"
          style={{ fontSize: '5.5vw', color: '#2C1A10', textWrap: 'balance' }}
        >
          Кольца Венеры
        </h1>

        <p
          className="font-body text-center mb-[5vh]"
          style={{ fontSize: '2.2vw', color: '#8C4A30', fontWeight: 300 }}
        >
          Горизонтальные поперечные складки на передней поверхности шеи
        </p>

        <div style={{ width: '8vw', height: '0.25vh', background: '#D4A078', marginBottom: '4vh' }} />

        {/* Bullets */}
        <div style={{ display: 'flex', gap: '4vw', justifyContent: 'center' }}>
          {[
            'Визуально прибавляют возраст',
            'Влияют на самооценку',
            'Появляются даже у молодых пациентов',
          ].map((text, i) => (
            <div
              key={i}
              style={{
                background: 'rgba(255,255,255,0.55)',
                borderRadius: '0.8vw',
                padding: '1.5vh 1.5vw',
                textAlign: 'center',
                maxWidth: '20vw',
              }}
            >
              <p className="font-body" style={{ fontSize: '1.85vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div style={{ marginTop: '3.5vh' }}>
          <p
            className="font-display text-center"
            style={{ fontSize: '2.4vw', color: '#2C1A10', fontStyle: 'italic', lineHeight: 1.4 }}
          >
            «Моё лицо — 35 лет, моя шея — 50»
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: '0.5vh', background: 'linear-gradient(90deg, #C96852, #D4A078)' }}
      />

      {/* Signature */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#C96852', opacity: 0.7 }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
