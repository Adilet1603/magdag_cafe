export default function HowItWorks() {
  const steps = [
    { icon: '📞', title: 'Позвоните', desc: 'Звоните или пишите в WhatsApp. Скажите адрес и что хотите.' },
    { icon: '👨‍🍳', title: 'Готовим', desc: 'Свежая пицца готовится прямо после вашего заказа.' },
    { icon: '🛵', title: 'Доставляем', desc: 'Курьер привезёт горячую пиццу за 40 минут.' },
    { icon: '😋', title: 'Наслаждайтесь', desc: 'Горячая пицца у вас дома. Приятного аппетита!' },
  ];

  return (
    <section className="how" id="how">
      <div className="section-head">
        <div className="section-eyebrow">Как заказать</div>
        <h2>Просто и быстро</h2>
      </div>
      <div className="steps">
        {steps.map((s, i) => (
          <div className="step" key={i}>
            <span className="step-icon">{s.icon}</span>
            <h3>{s.title}</h3>
            <p>{s.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}