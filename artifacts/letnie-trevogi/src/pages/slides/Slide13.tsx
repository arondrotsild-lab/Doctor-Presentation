import womanPhoto from '@assets/Изображение_JPEG-449F-BAE9-88-0_1785162669368.jpeg';

export default function Slide13() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden flex"
      style={{ background: 'linear-gradient(145deg, #F5D5C0 0%, #EBBFA5 40%, #E0A888 70%, #D4946E 100%)' }}
    >
      {/* Decorative orbs */}
      <div className="absolute pointer-events-none" style={{ width: '55vw', height: '55vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.15) 0%, transparent 60%)', top: '-20vw', right: '-15vw' }} />
      <div className="absolute pointer-events-none" style={{ width: '35vw', height: '35vw', borderRadius: '50%', background: 'radial-gradient(circle, rgba(255,255,255,0.12) 0%, transparent 60%)', bottom: '-12vw', left: '-8vw' }} />

      {/* Top bar */}
      <div className="absolute top-0 left-0 right-0" style={{ height: '1vh', background: 'linear-gradient(90deg, #D4A078, #C96852)' }} />

      {/* ── LEFT: text content ── */}
      <div
        className="flex flex-col justify-center"
        style={{ width: '54%', paddingLeft: '6vw', paddingRight: '2vw', paddingTop: '3vh', paddingBottom: '3vh' }}
      >
        <p
          className="font-body uppercase tracking-widest"
          style={{ fontSize: '1.6vw', color: '#C96852', fontWeight: 600, letterSpacing: '0.3em', marginBottom: '1.8vh' }}
        >
          Часть II
        </p>

        <h1
          className="font-display font-semibold leading-tight"
          style={{ fontSize: '5.8vw', color: '#2C1A10', marginBottom: '2vh' }}
        >
          Кольца<br />Венеры
        </h1>

        <p
          className="font-body"
          style={{ fontSize: '2vw', color: '#8C4A30', fontWeight: 300, lineHeight: 1.45, marginBottom: '3vh' }}
        >
          Горизонтальные поперечные складки<br />на передней поверхности шеи
        </p>

        <div style={{ width: '6vw', height: '0.25vh', background: '#D4A078', marginBottom: '3vh' }} />

        {/* Bullets */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.4vh', marginBottom: '3.5vh' }}>
          {[
            'Визуально прибавляют возраст',
            'Влияют на самооценку',
            'Появляются даже у молодых пациентов',
          ].map((text, i) => (
            <div key={i} className="flex items-start" style={{ gap: '0.9vw' }}>
              <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#C96852', flexShrink: 0, marginTop: '0.7vh' }} />
              <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
            </div>
          ))}
        </div>

        {/* Quote */}
        <div style={{
          background: 'rgba(255,255,255,0.45)',
          borderRadius: '0.8vw',
          padding: '1.6vh 1.8vw',
          borderLeft: '0.35vw solid #C96852',
        }}>
          <p className="font-display" style={{ fontSize: '2.2vw', color: '#2C1A10', fontStyle: 'italic', lineHeight: 1.4 }}>
            «Моё лицо — 35 лет,<br />моя шея — 50»
          </p>
        </div>
      </div>

      {/* ── RIGHT: photo ── */}
      <div
        className="flex items-center justify-center"
        style={{
          width: '46%',
          paddingTop: '4vh',
          paddingBottom: '4vh',
          paddingRight: '4vw',
          position: 'relative',
        }}
      >
        {/* The photo is softly masked into the warm background, with no card edge. */}
        <div
          style={{
            position: 'relative',
            width: '100%',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'visible',
          }}
        >
          <img
            src={womanPhoto}
            alt="Сравнение возраста и внешнего вида женщин"
            style={{
              width: 'auto',
              height: '100%',
              maxWidth: '100%',
              objectFit: 'contain',
              objectPosition: 'center',
              display: 'block',
              filter: 'saturate(0.9) contrast(0.98)',
              WebkitMaskImage:
                'radial-gradient(ellipse 72% 72% at 50% 50%, #000 58%, rgba(0,0,0,0.96) 72%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 72% 72% at 50% 50%, #000 58%, rgba(0,0,0,0.96) 72%, transparent 100%)',
            }}
          />
          {/* A warm veil ties the image into the surrounding palette. */}
          <div
            style={{
              position: 'absolute',
              inset: '7% 0',
              background:
                'linear-gradient(90deg, rgba(235,191,165,0.42) 0%, transparent 19%, transparent 82%, rgba(212,160,120,0.2) 100%)',
              mixBlendMode: 'soft-light',
              pointerEvents: 'none',
              WebkitMaskImage:
                'radial-gradient(ellipse 70% 72% at 50% 50%, #000 54%, transparent 100%)',
              maskImage:
                'radial-gradient(ellipse 70% 72% at 50% 50%, #000 54%, transparent 100%)',
            }}
          />
        </div>
      </div>

      {/* Bottom bar */}
      <div className="absolute bottom-0 left-0 right-0" style={{ height: '0.5vh', background: 'linear-gradient(90deg, #C96852, #D4A078)' }} />

      {/* Signature */}
      <p className="absolute font-body italic" style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#C96852', opacity: 0.7 }}>
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
