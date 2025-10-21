export default function Header() {
  return (
    <header className="page-header">
        <img src="/img/Logo.png" alt="" />
        <div className='location'>
            <img src="/img/location.png" />
            <p>Санкт-Петербург</p>
             <button onclick="addText()">Добавить</button>
        </div>
    </header>
  );
}