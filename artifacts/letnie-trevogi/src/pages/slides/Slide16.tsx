import bgPhoto from '/slide16-bg.jpg';

export default function Slide16() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 35%' }}
      />

      {/* ── Lighter overlays — brighter than slide 15 ── */}
      {/* Warm cream gradient from left, more transparent */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(108deg, rgba(253,241,232,0.91) 0%, rgba(247,227,208,0.82) 40%, rgba(240,212,188,0.52) 65%, rgba(220,190,165,0.18) 100%)',
        }}
      />
      {/* Soft vignette — lighter than slide 15 */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 120% 100% at 28% 50%, transparent 40%, rgba(180,120,80,0.28) 100%)',
        }}
      />

      {/* ── Top accent bar ── */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '0.7vh', background: 'linear-gradient(90deg, #D4A078, #C96852, #D4A078)' }}
      />

      {/* ── Content ── */}
      <div
        className="relative flex flex-col h-full"
        style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '3.5vh' }}
      >

        {/* Header */}
        <div style={{ marginBottom: '1.8vh' }}>
          <p
            className="font-body uppercase tracking-widest"
            style={{ fontSize: '1.5vw', color: '#C96852', fontWeight: 700, letterSpacing: '0.22em' }}
          >
            Кольца Венеры
          </p>
          <h2
            className="font-display font-semibold leading-tight"
            style={{
              fontSize: '4vw',
              color: '#2C1A10',
              marginTop: '0.5vh',
              textShadow: '0 1px 18px rgba(255,255,255,0.8)',
            }}
          >
            Результат и длительность
          </h2>
          <p className="font-body" style={{ fontSize: '1.9vw', color: '#A07860', marginTop: '0.4vh' }}>
            Что получает пациент:
          </p>
          <div style={{ marginTop: '1vh', width: '5vw', height: '0.25vh', background: '#D4A078', borderRadius: '2px' }} />
        </div>

        {/* Two columns */}
        <div className="flex" style={{ gap: '3.5vw', flex: 1 }}>

          {/* Left: Benefits */}
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            {[
              'Складки становятся более плоскими',
              'Шея выглядит ровной и гладкой',
              'Естественный результат',
              'Нет эффекта «натянутости»',
            ].map((text, i) => (
              <div
                key={i}
                style={{
                  marginBottom: '1.8vh',
                  padding: '1.4vh 1.5vw',
                  borderRadius: '0.8vw',
                  background: 'rgba(251,232,218,0.75)',
                  backdropFilter: 'blur(10px)',
                  borderLeft: '0.35vw solid #D4A078',
                  boxShadow: '0 2px 16px rgba(180,100,60,0.12)',
                }}
              >
                <p className="font-body" style={{ fontSize: '2.1vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
              </div>
            ))}
          </div>

          {/* Right: Time info */}
          <div style={{ width: '36vw', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
            <p className="font-body font-semibold" style={{ fontSize: '1.8vw', color: '#A07860', marginBottom: '1.4vh' }}>
              Время:
            </p>
            {[
              ['Первые изменения', '3–7 дней', false],
              ['Полный результат', '10–14 дней', false],
              ['Длительность эффекта', '4–6 месяцев', true],
              ['При регулярных процедурах', 'интервал может увеличиваться', false],
            ].map(([label, value, accent], i) => (
              <div
                key={i}
                className="flex items-center justify-between"
                style={{
                  padding: '1.4vh 1.5vw',
                  marginBottom: '1vh',
                  borderRadius: '0.6vw',
                  background: accent
                    ? 'rgba(212,160,120,0.35)'
                    : 'rgba(253,244,236,0.70)',
                  backdropFilter: 'blur(10px)',
                  borderLeft: accent ? '0.35vw solid #C96852' : '0.35vw solid #EED0BC',
                  boxShadow: accent
                    ? '0 3px 18px rgba(201,104,82,0.2)'
                    : '0 1px 10px rgba(180,100,60,0.08)',
                }}
              >
                <p className="font-body" style={{ fontSize: '1.8vw', color: '#7A5040' }}>{label}</p>
                <p
                  className="font-body font-semibold"
                  style={{ fontSize: '1.8vw', color: accent ? '#B86040' : '#2C1A10' }}
                >
                  {value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Signature ── */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.4vw', color: '#A07860', opacity: 0.65 }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
