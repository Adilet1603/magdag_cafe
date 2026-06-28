export const sendWhatsAppOrder = (cart, total, address, phone) => {
  if (!cart.length) {
    alert('Корзина пуста!');
    return;
  }

  const items = cart.map(i => {
    const size = i.selectedSize || '25 см';
    return `${i.name} (${size}) x${i.qty} = ${i.price * i.qty} сом`;
  }).join('\n');
  
  const msg = `🍕 НОВЫЙ ЗАКАЗ MagDag:\n\n${items}\n\n💰 Итого: ${total} сом\n📍 Адрес: ${address}\n📞 Телефон: ${phone}`;

  const url = `https://wa.me/996226300301?text=${encodeURIComponent(msg)}`;
  window.open(url, '_blank');
};