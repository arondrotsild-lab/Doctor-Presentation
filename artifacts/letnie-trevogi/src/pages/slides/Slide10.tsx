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

export default function Slide10() {
  return (
    <div
      className="relative w-screen h-screen overflow-hidden"
      style={{ background: '#FAF6F2' }}
    >
      {BAR}

      <div style={{ paddingTop: '4.5vh', paddingLeft: '6vw', paddingRight: '6vw', paddingBottom: '1.5vh' }}>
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
          Компенсаторный гипергидроз
        </h2>
        <div style={{ marginTop: '1.2vh', width: '5vw', height: '0.25vh', background: '#C4978F', borderRadius: '2px' }} />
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
                  background: i === 5 ? '#C4978F' : '#DDD0CC',
                  flexShrink: 0, marginTop: '0.8vh',
                }}
              />
              <p
                className="font-body"
                style={{
                  fontSize: '2vw', color: '#2D2523', lineHeight: 1.4,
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
              background: '#EBF2F0',
              borderRadius: '1vw',
              padding: '2.5vh 2vw',
              borderLeft: '0.4vw solid #A8BDB8',
            }}
          >
            <p
              className="font-display font-semibold mb-[2vh]"
              style={{ fontSize: '2.2vw', color: '#5A8A84' }}
            >
              Почему предупреждаем?
            </p>
            {[
              'Чтобы пациент не испугался',
              'Чтобы сохранить доверие',
              'Чтобы пациент был готов',
            ].map((text, i) => (
              <div key={i} className="flex items-start" style={{ marginBottom: '1.5vh', gap: '0.8vw' }}>
                <div style={{ width: '0.45vw', height: '0.45vw', borderRadius: '50%', background: '#A8BDB8', flexShrink: 0, marginTop: '0.8vh' }} />
                <p className="font-body" style={{ fontSize: '1.9vw', color: '#2D2523', lineHeight: 1.4 }}>{text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {SIG}
    </div>
  );
}
