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

export default function Slide10() {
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

      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1.5vh' }}>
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
          Компенсаторный гипергидроз
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C96852', borderRadius: '2px' }} />
      </div>

      <div
        className="flex"
        style={{ paddingLeft: '6vw', paddingRight: '6vw', paddingTop: '1vh', gap: '3vw' }}
      >
        {/* Left: Main bullets */}
        <div style={{ flex: 1 }}>
          {[
            'Встречается в 5–10% случаев',
            'Усиление потоотделения на других участках (спина, грудь, живот)',
            'Это не осложнение, не ошибка врача',
            'Вариант физиологической реакции организма',
            'Не опасен, обратим',
            'Важно предупредить пациента ДО процедуры',
          ].map((text, i) => (
            <div key={i} className="flex items-start" style={{ marginBottom: '1.6vh', gap: '1vw' }}>
              <div
                style={{
                  width: '0.5vw', height: '0.5vw', borderRadius: '50%',
                  background: i === 5 ? '#C96852' : '#E8C8B5',
                  flexShrink: 0, marginTop: '0.8vh',
                }}
              />
              <p
                className="font-body"
                style={{
                  fontSize: '2vw', color: '#2C1A10', lineHeight: 1.4,
                  fontWeight: i === 5 ? 600 : 400,
                }}
              >
                {text}
              </p>
            </div>
          ))}
        </div>

        {/* Right: Why box */}
        <div style={{ width: '34vw' }}>
          <div
            style={{
              background: '#FBE8DA',
              borderRadius: '1vw',
              padding: '2.5vh 2vw',
              borderLeft: '0.4vw solid #D4A078',
            }}
          >
            <p
              className="font-display font-semibold mb-[2vh]"
              style={{ fontSize: '2.2vw', color: '#B86040' }}
            >
              Почему предупреждаем?
            </p>
            {[
              'Чтобы пациент не испугался',
              'Чтобы сохранить доверие',
              'Чтобы пациент был готов',
            ].map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '1.5vh', gap: '0.8vw' }}>
                <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#D4A078', flexShrink: 0, marginTop: '0.8vh' }} />
                <p className="font-body" style={{ fontSize: '1.9vw', color: '#2C1A10', lineHeight: 1.4 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
