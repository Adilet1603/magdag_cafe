// export default function Stats() {
//   const stats = [
//     { num: '40 мин', label: 'Доставка' },
//     { num: '100%', label: 'Халал' },
//     { num: '10+', label: 'Видов пиццы' },
//     { num: 'Ежедневно', label: '10:00 – 23:00' },
//   ];

//   return (
//     <div className="stats">
//       {stats.map((s, i) => (
//         <div className="stat" key={i}>
//           <div className="stat-num">{s.num}</div>
//           <div className="stat-label" style={{ fontSize: '0.75rem', fontWeight: 500, color: 'rgba(255,255,255,0.8)' }}>{s.label}</div>
//         </div>
//       ))}
//     </div>
//   );
// }

// src/components/Stats.jsx
export default function Stats() {
  const stats = [
    { number: '40 мин', label: 'Доставка' },
    { number: '100%', label: 'Халал' },
    { number: '10+', label: 'Видов пиццы' },
    { number: 'Ежедневно', label: '10:00 – 23:00' },
  ];

  return (
    <div className="stats">
      {stats.map((stat, index) => (
        <div key={index} className="stat">
          <div className="stat-num">{stat.number}</div>
          <div className="stat-label">{stat.label}</div>
        </div>
      ))}
    </div>
  );
}