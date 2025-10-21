
let promoData = [
    {id: 1, image: '/img/promo-1.png', description: 'Около 500 часов видео'},
    {id: 2, image: '/img/promo-2.png', description: 'Примерно 200 000 песен'},
    {id: 3, image: '/img/promo-3.png', description: 'порядка 3000 000 фото'},
]
 export default function Promo() {
  return (
    <section className="promo">
        <h2>Один терабайт — много любимых развлечений</h2>
        <p>Подарок получают только новые абоненты при подключении услуг Tele2 
с тарифом «Мой онлайн+». Трафик расходуется в течение года. </p>
    <section className="promo-list">
        {promoData.map(item => (

        <article key={item.id}>
            <img src={item.image}/>
            <p>{item.description}</p>
        </article>
        ))}
    </section>
    </section>
  );
}