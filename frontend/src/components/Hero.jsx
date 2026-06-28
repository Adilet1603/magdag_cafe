// export default function Hero() {
//   return (
//     <section className="hero">
//       {/* Анимированная пицца на фоне */}
//       <div className="hero-pizza-animation">
//         <div className="pizza-slide">
//           <span>🍕</span>
//           <span>🍕</span>
//           <span>🍕</span>
//           <span>🍕</span>
//           <span>🍕</span>
//         </div>
//       </div>

//       <div className="hero-content">
//         <span className="hero-eyebrow">
//           🍕 Доставка в Жалал-Абаде
//         </span>
//         <h1>
//           <span className="highlight-green">MagDag</span>
//           <br />пицца<br />
//           за <span className="highlight-orange">40 мин</span>
//         </h1>
//         <p>Свежие ингредиенты, только халал мясо. Готовим с любовью и доставляем быстро — прямо к вашей двери.</p>
//         <div className="hero-buttons">
//           <a href="#menu" className="btn-primary">Смотреть меню</a>
//           <a href="tel:+996555123456" className="btn-secondary">📞 Позвонить</a>
//         </div>
//       </div>
//     </section>
//   );
// }

// src/components/Hero.jsx
import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';

export default function Hero() {
  const pizzaRef = useRef(null);

  useEffect(() => {
    const pizza = pizzaRef.current;
    if (!pizza) return;

    let startTime = null;
    let angle = -5;
    let yOffset = 0;
    let direction = 1;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const progress = (timestamp - startTime) / 6000;

      // Плавное движение вверх-вниз и вращение
      yOffset = Math.sin(progress * Math.PI * 2) * 24;
      angle = -5 + Math.sin(progress * Math.PI * 2 + 0.5) * 10;

      pizza.style.transform = `translateY(${yOffset}px) rotate(${angle}deg)`;
      requestAnimationFrame(animate);
    };

    const animId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(animId);
  }, []);

  return (
    <section className="hero">
      <div className="hero-content">
        <span className="hero-eyebrow">🍕 Доставка в Жалал-Абаде</span>
        <h1>
          <span className="logo-green">Mag</span>
          <span className="logo-orange">Dag</span>
          <br />
          пицца
          <br />
          за <em>40 мин</em>
        </h1>
        <p>
          Свежие ингредиенты, только халал мясо. Готовим с любовью и доставляем быстро — прямо к вашей двери.
        </p>
        <div className="hero-actions">
          <a href="#menu" className="btn-primary">Смотреть меню</a>
          <a href="#order" className="btn-ghost">Позвонить</a>
        </div>
      </div>
      <div className="hero-pizza" ref={pizzaRef}>🍕</div>
    </section>
  );
}