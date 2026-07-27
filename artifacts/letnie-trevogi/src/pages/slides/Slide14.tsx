import bgPhoto from '@assets/slide14-bg.jpg';

export default function Slide14() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 25%' }}
      />

      {/* ── Overlays ── */}
      {/* left panel darkening for text */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(105deg, rgba(18,8,3,0.88) 0%, rgba(22,10,4,0.80) 36%, rgba(20,9,3,0.52) 56%, rgba(15,6,2,0.18) 100%)',
      }} />
      {/* warm vignette bottom */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, transparent 60%, rgba(80,30,10,0.35) 100%)',
      }} />
      {/* warm amber bloom where photo neck is */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 55% 70% at 72% 55%, rgba(210,130,70,0.12) 0%, transparent 70%)',
      }} />

      {/* ── Top bar ── */}
      <div className="absolute top-0 left-0 right-0" style={{
        height: '0.65vh',
        background: 'linear-gradient(90deg, #D4A078, #C96852, #D4A078)',
      }} />

      {/* ── Content ── */}
      <div className="relative flex h-full" style={{
        paddingLeft: '5vw', paddingRight: '5vw',
        paddingTop: '4.5vh', paddingBottom: '3.5vh',
        gap: '3vw',
      }}>

        {/* LEFT column */}
        <div className="flex flex-col" style={{ width: '52%' }}>

          {/* Header */}
          <div style={{ marginBottom: '2.2vh' }}>
            <p className="font-body uppercase tracking-widest" style={{
              fontSize: '1.3vw', color: '#D4A078', fontWeight: 700,
              letterSpacing: '0.28em',
              textShadow: '0 0 16px rgba(200,140,60,0.6)',
            }}>
              Кольца Венеры
            </p>
            <h2 className="font-display font-bold leading-tight" style={{
              fontSize: '3.9vw', color: '#FFFFFF', marginTop: '0.5vh',
              textShadow: '0 2px 30px rgba(0,0,0,0.8), 0 0 50px rgba(200,120,50,0.2)',
            }}>
              Почему появляются<br />
              <span style={{ color: '#F0C090' }}>кольца Венеры?</span>
            </h2>
            <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.2vh', background: 'linear-gradient(90deg,#D4A078,transparent)', borderRadius: '2px' }} />
          </div>

          {/* Anatomy card */}
          <div style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(10px)',
            borderRadius: '0.8vw',
            padding: '2vh 1.8vw',
            border: '1px solid rgba(212,160,120,0.25)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
            marginBottom: '1.4vh',
          }}>
            <p className="font-display font-semibold" style={{
              fontSize: '1.9vw', color: '#F0C090', marginBottom: '1.2vh',
              textShadow: '0 0 18px rgba(210,130,60,0.5)',
            }}>
              Анатомия
            </p>
            {[
              'Кожа шеи тонкая, без сальных желёз',
              'Нет подкожно-жировой клетчатки',
              'Платизма — поверхностная мышца шеи',
              'Не имеет костного крепления снизу',
            ].map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '0.9vh', gap: '0.8vw' }}>
                <div style={{
                  width: '0.45vw', height: '0.45vw', borderRadius: '50%',
                  background: '#D4A078', flexShrink: 0, marginTop: '0.65vh',
                }} />
                <p className="font-body" style={{
                  fontSize: '1.75vw', color: '#FFE8CC', lineHeight: 1.4,
                  textShadow: '0 1px 8px rgba(0,0,0,0.7)',
                }}>{text}</p>
              </div>
            ))}
          </div>

          {/* Bottom statement */}
          <div style={{
            background: 'linear-gradient(90deg, rgba(201,104,82,0.55), rgba(180,80,50,0.45))',
            backdropFilter: 'blur(8px)',
            borderRadius: '0.7vw',
            padding: '1.5vh 1.8vw',
            border: '1px solid rgba(220,130,80,0.4)',
            boxShadow: '0 0 20px rgba(200,90,40,0.25)',
          }}>
            <p className="font-body font-bold" style={{
              fontSize: '1.75vw', color: '#FFFFFF', lineHeight: 1.4,
              textShadow: '0 1px 12px rgba(0,0,0,0.7)',
            }}>
              Платизма в гипертонусе → стягивает кожу → формируются складки
            </p>
          </div>
        </div>

        {/* RIGHT column */}
        <div className="flex flex-col justify-center" style={{ width: '48%' }}>
          <div style={{
            background: 'rgba(255,255,255,0.06)',
            backdropFilter: 'blur(10px)',
            borderRadius: '0.8vw',
            padding: '2.2vh 1.8vw',
            border: '1px solid rgba(201,104,82,0.25)',
            boxShadow: '0 4px 24px rgba(0,0,0,0.4)',
          }}>
            <p className="font-display font-semibold" style={{
              fontSize: '1.9vw', color: '#F0A080', marginBottom: '1.4vh',
              textShadow: '0 0 18px rgba(200,90,40,0.5)',
            }}>
              Причины
            </p>
            {[
              'Генетическая предрасположенность',
              'Постуральные привычки («текстовая шея»)',
              'Недостаток увлажнения',
              'Возрастные изменения',
            ].map((text, i) => (
              <div key={i} className="flex items-center" style={{ marginBottom: '1.3vh', gap: '1.1vw' }}>
                <span className="flex-shrink-0 flex items-center justify-center font-body font-black" style={{
                  width: '2.1vw', height: '2.1vw', minWidth: '2.1vw',
                  borderRadius: '50%',
                  background: 'linear-gradient(135deg, rgba(201,104,82,0.9), rgba(180,70,40,0.85))',
                  color: '#FFFFFF',
                  fontSize: '1.3vw',
                  boxShadow: '0 0 12px rgba(200,80,40,0.4)',
                }}>
                  {i + 1}
                </span>
                <p className="font-body" style={{
                  fontSize: '1.8vw', color: '#FFE8CC', lineHeight: 1.4,
                  textShadow: '0 1px 8px rgba(0,0,0,0.7)',
                }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ── Bottom bar ── */}
      <div className="absolute bottom-0 left-0 right-0" style={{
        height: '0.5vh',
        background: 'linear-gradient(90deg, #C96852, #D4A078)',
      }} />

      {/* ── Signature ── */}
      <p className="absolute font-body italic" style={{
        bottom: '1.8vh', right: '3vw',
        fontSize: '1.3vw', color: 'rgba(212,160,120,0.5)',
      }}>
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
