import bgPhoto from '/slide15-bg.jpg';

export default function Slide15() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 30%' }}
      />

      {/* ── Layered overlays for depth + readability ── */}
      {/* Strong gradient from left where all text lives */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(108deg, rgba(18,9,5,0.93) 0%, rgba(25,12,6,0.85) 40%, rgba(22,10,5,0.58) 62%, rgba(14,6,2,0.25) 100%)',
        }}
      />
      {/* Warm cinematic vignette */}
      <div
        className="absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 120% 100% at 28% 50%, transparent 35%, rgba(5,2,1,0.70) 100%)',
        }}
      />
      {/* Warm tint */}
      <div className="absolute inset-0" style={{ background: 'rgba(160,70,30,0.07)' }} />

      {/* ── Top accent bar ── */}
      <div
        className="absolute top-0 left-0 right-0"
        style={{ height: '0.7vh', background: 'linear-gradient(90deg, #D4A078, #C96852, #D4A078)', opacity: 0.95 }}
      />

      {/* ── Content ── */}
      <div
        className="relative flex flex-col h-full"
        style={{ paddingTop: '4vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '3.5vh' }}
      >

        {/* Header */}
        <div style={{ marginBottom: '2.2vh' }}>
          <p
            className="font-body uppercase tracking-widest"
            style={{ fontSize: '1.4vw', color: '#D4A078', fontWeight: 700, letterSpacing: '0.25em', textShadow: '0 0 20px rgba(212,160,120,0.7)' }}
          >
            Кольца Венеры
          </p>
          <h2
            className="font-display font-bold leading-tight"
            style={{
              fontSize: '4vw',
              color: '#FFFFFF',
              marginTop: '0.6vh',
              textShadow: '0 2px 30px rgba(0,0,0,0.9), 0 0 60px rgba(212,140,80,0.3)',
            }}
          >
            Бланширование — суть метода
          </h2>
          <p
            className="font-body italic"
            style={{ fontSize: '1.7vw', color: '#D4A078', marginTop: '0.5vh', textShadow: '0 1px 12px rgba(0,0,0,0.8)', opacity: 0.9 }}
          >
            от фр. blanchir — осветлять, сглаживать
          </p>
          <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.22vh', background: 'linear-gradient(90deg, #D4A078, transparent)', borderRadius: '2px' }} />
        </div>

        {/* Two columns */}
        <div className="flex" style={{ gap: '2.5vw', flex: 1 }}>

          {/* Left: What we DO */}
          <div
            style={{
              flex: 1,
              background: 'rgba(201,104,82,0.18)',
              backdropFilter: 'blur(12px)',
              borderRadius: '1vw',
              padding: '2.2vh 2vw',
              border: '1px solid rgba(212,160,120,0.35)',
              boxShadow: '0 4px 32px rgba(0,0,0,0.45), inset 0 1px 0 rgba(212,160,120,0.2)',
            }}
          >
            <p className="font-display font-semibold" style={{ fontSize: '2.2vw', color: '#FFCFAA', marginBottom: '1.8vh', textShadow: '0 1px 16px rgba(0,0,0,0.7)' }}>
              Что мы делаем:
            </p>
            {[
              'Вводим ботулотоксин в платизму',
              'Мышца расслабляется',
              'Перестаёт стягивать кожу',
              'Складка сглаживается или исчезает',
            ].map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '1.5vh', gap: '0.9vw' }}>
                <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0, marginTop: '0.7vh', boxShadow: '0 0 8px rgba(212,160,120,0.6)' }} />
                <p className="font-body" style={{ fontSize: '1.85vw', color: '#FFF0E6', lineHeight: 1.4, textShadow: '0 1px 10px rgba(0,0,0,0.7)' }}>{text}</p>
              </div>
            ))}
          </div>

          {/* Right: What we do NOT */}
          <div
            style={{
              flex: 1,
              background: 'rgba(255,255,255,0.06)',
              backdropFilter: 'blur(12px)',
              borderRadius: '1vw',
              padding: '2.2vh 2vw',
              border: '1px solid rgba(212,160,120,0.18)',
              boxShadow: '0 4px 32px rgba(0,0,0,0.35)',
            }}
          >
            <p className="font-display font-semibold" style={{ fontSize: '2.2vw', color: '#D4A078', marginBottom: '1.8vh', textShadow: '0 1px 16px rgba(0,0,0,0.7)' }}>
              Что мы НЕ делаем:
            </p>
            {[
              'Не заполняем складку филлером',
              'Не подтягиваем кожу',
              'Не удаляем избыток кожи',
            ].map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '1.5vh', gap: '0.9vw' }}>
                <div style={{ width: '0.5vw', height: '0.5vw', borderRadius: '50%', background: 'rgba(212,160,120,0.5)', flexShrink: 0, marginTop: '0.7vh' }} />
                <p className="font-body" style={{ fontSize: '1.85vw', color: '#E8C8A8', lineHeight: 1.4, textShadow: '0 1px 10px rgba(0,0,0,0.7)' }}>{text}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom statement */}
        <div
          style={{
            marginTop: '2.2vh',
            padding: '1.6vh 2.5vw',
            borderRadius: '0.8vw',
            background: 'linear-gradient(90deg, rgba(201,104,82,0.75), rgba(180,80,50,0.65))',
            backdropFilter: 'blur(12px)',
            border: '1px solid rgba(212,160,120,0.4)',
            boxShadow: '0 4px 28px rgba(180,70,30,0.4), inset 0 1px 0 rgba(255,200,150,0.15)',
            textAlign: 'center',
          }}
        >
          <p className="font-display font-semibold" style={{ fontSize: '2.3vw', color: '#FFFFFF', textShadow: '0 1px 16px rgba(0,0,0,0.6)' }}>
            Работает с причиной — не маскирует, а устраняет
          </p>
        </div>
      </div>

      {/* ── Signature ── */}
      <p
        className="absolute font-body italic"
        style={{ bottom: '1.8vh', right: '3vw', fontSize: '1.3vw', color: 'rgba(212,160,120,0.45)', textShadow: '0 1px 8px rgba(0,0,0,0.5)' }}
      >
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
