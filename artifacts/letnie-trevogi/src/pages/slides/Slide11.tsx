import bgPhoto from '@assets/slide11-bg.jpg';

const forbidden = [
  'Сауна / баня',
  'Солярий',
  'Горячий душ',
  'Интенсивный спорт',
];

export default function Slide11() {
  return (
    <div className="relative w-screen h-screen overflow-hidden">

      {/* ── Full-bleed photo ── */}
      <img
        src={bgPhoto}
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        style={{ objectPosition: 'center 40%' }}
      />

      {/* ── Deep dark overlay — photo glows through edges ── */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(135deg, rgba(6,2,1,0.93) 0%, rgba(10,3,1,0.88) 45%, rgba(15,4,0,0.72) 70%, rgba(20,6,0,0.50) 100%)',
      }} />
      {/* fiery centre bloom */}
      <div className="absolute inset-0" style={{
        background: 'radial-gradient(ellipse 80% 70% at 72% 60%, rgba(200,60,0,0.22) 0%, transparent 70%)',
      }} />
      {/* top+bottom dark bars */}
      <div className="absolute inset-0" style={{
        background: 'linear-gradient(180deg, rgba(0,0,0,0.55) 0%, transparent 18%, transparent 78%, rgba(0,0,0,0.65) 100%)',
      }} />

      {/* ── Screaming top bar — thick crimson ── */}
      <div className="absolute top-0 left-0 right-0" style={{
        height: '1.1vh',
        background: 'linear-gradient(90deg, #FF1A00, #FF6B00, #FF1A00)',
        boxShadow: '0 0 30px rgba(255,50,0,0.9)',
      }} />

      {/* ── BIG WARNING BADGE (top-centre) ── */}
      <div className="absolute flex items-center justify-center" style={{
        top: '3.5vh', left: '50%', transform: 'translateX(-50%)',
        background: 'linear-gradient(135deg, rgba(200,0,0,0.95), rgba(160,0,0,0.92))',
        border: '0.18vw solid rgba(255,80,0,0.9)',
        borderRadius: '0.5vw',
        padding: '0.7vh 2.4vw',
        boxShadow: '0 0 40px rgba(255,0,0,0.7), 0 0 80px rgba(255,50,0,0.35)',
      }}>
        <p className="font-body font-black uppercase tracking-widest" style={{
          fontSize: '1.4vw', color: '#FFFFFF', letterSpacing: '0.4em',
          textShadow: '0 0 20px rgba(255,150,0,0.9)',
        }}>
          ⚠&nbsp;&nbsp;ВАЖНО: РЕЖИМ ПОСЛЕ ПРОЦЕДУРЫ&nbsp;&nbsp;⚠
        </p>
      </div>

      {/* ── Main layout ── */}
      <div className="relative flex h-full" style={{
        paddingLeft: '5vw', paddingRight: '5vw',
        paddingTop: '10vh', paddingBottom: '4vh',
        gap: '4vw',
      }}>

        {/* LEFT — heading + table */}
        <div className="flex flex-col justify-start" style={{ width: '52%' }}>

          {/* Category label */}
          <p className="font-body uppercase" style={{
            fontSize: '1.2vw', color: '#FF6030', fontWeight: 700,
            letterSpacing: '0.35em',
            textShadow: '0 0 18px rgba(255,80,0,0.8)',
            marginBottom: '0.6vh',
          }}>
            Гипергидроз
          </p>

          {/* Main title */}
          <h2 className="font-display font-black leading-none" style={{
            fontSize: '5vw', color: '#FFFFFF',
            textShadow: '0 0 40px rgba(255,60,0,0.7), 0 4px 20px rgba(0,0,0,0.9)',
            marginBottom: '0.4vh',
          }}>
            Режим после
          </h2>
          <h2 className="font-display font-black leading-none" style={{
            fontSize: '5vw',
            background: 'linear-gradient(90deg, #FF4500, #FF8C00)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            filter: 'drop-shadow(0 0 20px rgba(255,80,0,0.9))',
            marginBottom: '2.5vh',
          }}>
            процедуры
          </h2>

          {/* Time restriction rows */}
          {[
            { time: '4 часа', rule: 'Не наклоняться, не ложиться, без нагрузок', hot: false },
            { time: '2 недели', rule: 'Сауна · баня · солярий · горячий душ · спорт', hot: true },
          ].map(({ time, rule, hot }, i) => (
            <div key={i} style={{
              display: 'flex', alignItems: 'stretch',
              marginBottom: '1.2vh', borderRadius: '0.7vw', overflow: 'hidden',
              boxShadow: hot
                ? '0 0 30px rgba(255,50,0,0.55), 0 4px 20px rgba(0,0,0,0.5)'
                : '0 4px 18px rgba(0,0,0,0.5)',
              border: hot ? '0.15vw solid rgba(255,80,0,0.7)' : '0.15vw solid rgba(255,200,100,0.2)',
            }}>
              {/* Time cell */}
              <div style={{
                width: '28%', padding: '1.6vh 1.4vw',
                background: hot
                  ? 'linear-gradient(135deg, rgba(200,30,0,0.95), rgba(160,20,0,0.92))'
                  : 'rgba(180,100,30,0.55)',
                backdropFilter: 'blur(4px)',
                display: 'flex', flexDirection: 'column', justifyContent: 'center',
              }}>
                <p className="font-body font-black" style={{
                  fontSize: '2.3vw', color: '#FFFFFF', lineHeight: 1.1,
                  textShadow: hot ? '0 0 20px rgba(255,150,0,0.9)' : '0 2px 8px rgba(0,0,0,0.6)',
                }}>{time}</p>
              </div>
              {/* Rule cell */}
              <div style={{
                flex: 1, padding: '1.6vh 1.6vw',
                background: hot
                  ? 'rgba(30,8,0,0.82)'
                  : 'rgba(20,8,2,0.65)',
                backdropFilter: 'blur(6px)',
                display: 'flex', alignItems: 'center',
                borderLeft: hot ? '0.15vw solid rgba(255,80,0,0.4)' : '0.15vw solid rgba(255,200,100,0.15)',
              }}>
                <p className="font-body" style={{
                  fontSize: hot ? '1.95vw' : '1.85vw',
                  fontWeight: hot ? 700 : 400,
                  color: hot ? '#FFD0A0' : '#FFF0E0',
                  lineHeight: 1.35,
                  textShadow: '0 1px 10px rgba(0,0,0,0.7)',
                }}>{rule}</p>
              </div>
            </div>
          ))}
        </div>

        {/* RIGHT — forbidden icons + quote */}
        <div className="flex flex-col justify-between" style={{ width: '48%' }}>

          {/* Forbidden grid */}
          <div>
            <p className="font-body font-black uppercase" style={{
              fontSize: '1.2vw', color: '#FF4500', letterSpacing: '0.3em',
              textShadow: '0 0 16px rgba(255,60,0,0.7)',
              marginBottom: '1.2vh',
            }}>
              🚫 &nbsp;Запрещено в первые 2 недели:
            </p>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.9vh 1.2vw' }}>
              {forbidden.map((item, i) => (
                <div key={i} style={{
                  padding: '1.4vh 1.4vw',
                  background: 'rgba(255,30,0,0.12)',
                  backdropFilter: 'blur(8px)',
                  borderRadius: '0.6vw',
                  border: '0.15vw solid rgba(255,80,0,0.45)',
                  boxShadow: '0 0 16px rgba(255,30,0,0.25)',
                  display: 'flex', alignItems: 'center', gap: '0.7vw',
                }}>
                  <span style={{
                    fontSize: '1.8vw',
                    filter: 'drop-shadow(0 0 6px rgba(255,50,0,0.8))',
                  }}>🔥</span>
                  <p className="font-body font-bold" style={{
                    fontSize: '1.75vw', color: '#FFFFFF',
                    textShadow: '0 0 16px rgba(255,80,0,0.6), 0 2px 8px rgba(0,0,0,0.8)',
                  }}>{item}</p>
                </div>
              ))}
            </div>
          </div>

          {/* WHY block */}
          <div style={{
            background: 'rgba(180,50,0,0.18)',
            backdropFilter: 'blur(10px)',
            borderRadius: '0.8vw',
            padding: '2vh 2vw',
            border: '0.15vw solid rgba(255,100,0,0.35)',
            boxShadow: '0 0 30px rgba(255,50,0,0.2)',
            marginTop: '1.5vh',
          }}>
            <p className="font-body font-bold" style={{
              fontSize: '1.6vw', color: '#FF8040',
              textShadow: '0 0 14px rgba(255,80,0,0.6)',
              marginBottom: '0.8vh',
            }}>
              Почему?
            </p>
            <p className="font-body" style={{
              fontSize: '1.7vw', color: '#FFE0C0', lineHeight: 1.4,
              textShadow: '0 1px 10px rgba(0,0,0,0.7)',
              marginBottom: '1.6vh',
            }}>
              Тепло ускоряет метаболизм ботулотоксина — эффект короче или слабее
            </p>
            <div style={{ width: '100%', height: '0.1vh', background: 'rgba(255,120,40,0.3)', marginBottom: '1.6vh' }} />
            <p className="font-body font-bold" style={{
              fontSize: '1.6vw', color: '#FF8040',
              textShadow: '0 0 14px rgba(255,80,0,0.6)',
              marginBottom: '0.6vh',
            }}>Говорим пациенту:</p>
            <p className="font-display" style={{
              fontSize: '1.9vw', color: '#FFFFFF', lineHeight: 1.45,
              fontStyle: 'italic',
              textShadow: '0 0 24px rgba(255,80,0,0.5), 0 2px 12px rgba(0,0,0,0.8)',
            }}>
              «Вы хотите, чтобы процедура<br />подействовала на полгода?<br />
              <span style={{ color: '#FFBE6A', fontWeight: 700 }}>Берегите зону.»</span>
            </p>
          </div>
        </div>
      </div>

      {/* ── Bottom crimson bar ── */}
      <div className="absolute bottom-0 left-0 right-0" style={{
        height: '0.6vh',
        background: 'linear-gradient(90deg, #FF1A00, #FF6B00, #FF1A00)',
        boxShadow: '0 0 20px rgba(255,50,0,0.7)',
      }} />

      {/* ── Signature ── */}
      <p className="absolute font-body italic" style={{
        bottom: '1.8vh', right: '3vw',
        fontSize: '1.3vw', color: 'rgba(255,180,120,0.4)',
      }}>
        Карнаущенко Жасмин Ильдаровна
      </p>
    </div>
  );
}
