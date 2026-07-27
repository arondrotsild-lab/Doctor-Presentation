export default function Slide13() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex flex-col"
      style={{ background: 'linear-gradient(145deg, #EBF2F0 0%, #D9ECEA 40%, #C8E3E0 100%)' }}
    >
      {/* Top bar */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '1vh', background: 'linear-gradient(90deg, #A8BDB8, #C4978F)' }}
      />

      {/* Section label */}
      <div
        className="flex items-center justify-center flex-1 flex-col"
        style={{ paddingLeft: '10vw', paddingRight: '10vw' }}
      >
        <p
          className="font-body uppercase tracking-widest mb-[3vh]"
          style={{ fontSize: '1.6vw', color: '#5A8A84', fontWeight: 600, letterSpacing: '0.3em' }}
        >
          Часть II
        </p>

        <h1
          className="font-display font-semibold text-center leading-tight mb-[3vh]"
          style={{ fontSize: '5.5vw', color: '#2D2523', textWrap: 'balance' }}
        >
          Кольца Венеры
        </h1>

        <p
          className="font-body text-center mb-[5vh]"
          style={{ fontSize: '2.2vw', color: '#4A7A76', fontWeight: 300 }}
        >
          Горизонтальные поперечные складки на передней поверхности шеи
        </p>

        <div style={{ width: '8vw', height: '0.25vh', background: '#A8BDB8', marginBottom: '4vh' }} />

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
              <p className="font-body" style={{ fontSize: '1.85vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div style={{ marginTop: '3.5vh' }}>
          <p
            className="font-display text-center"
            style={{ fontSize: '2.4vw', color: '#2D2523', fontStyle: 'italic', lineHeight: 1.4 }}
          >
            «Моё лицо — 35 лет, моя шея — 50»
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{ height: '0.5vh', background: 'linear-gradient(90deg, #C4978F, #A8BDB8)' }}
      />

      {/* Signature */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#5A8A84', opacity: 0.7 }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
