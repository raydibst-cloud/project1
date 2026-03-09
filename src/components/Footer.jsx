import './Footer.css'
import img1 from './img/img1.svg'
import img2 from './img/img2.svg'
import img3 from './img/img3.svg'
import img4 from './img/img4.svg'

export default function Footer() {
  return (
    <footer>
      <div className="container">
        <div className="footer">
          <div className="kat">
            <h1>КАТАЛОГ ТОВАРОВ</h1>

            <h2>Кардио тренажеры</h2>
            <h2>Composite Strength</h2>
            <h2>True Stretch</h2>
            <h2>Сайклинг</h2>
            <h2>Групповые тренировки</h2>
            <h2>Силовые тренажеры</h2>
            <h2>Консоли</h2>
            <h3>© TRUE FITNESS</h3>

          </div>

          <div className="kat">
            <h1>ИНФОРМАЦИЯ</h1>

            <a href="/about">О Бренде</a>
            <a href="/advantage">Преимущества</a>
            <a href="/club">открыть клуб</a>
            <a href="/product">продукции</a>
            <a href="/contact">контакты</a>

          </div>

          <div className="kat">
            <h1>КОНТАКТЫ</h1>

            <h2>Политика конфиденциальности</h2>
            <h2>Контакты</h2>
          </div>

          <div className="kat">
            <h1>ПОДПИСАТЬСЯ НА НОВОСТИ И АКЦИИ</h1>

            <div className="box">
              <div className="eml">
                <input placeholder='e - mail' type="text" />
              </div>
              <div className="btb-1"><button><img src={img1} alt="" /></button></div>
            </div>

            <div className="img">
              <img src={img2} alt="" />
              <img src={img3} alt="" />
              <img src={img4} alt="" />
            </div>

          </div>

        </div>
      </div>

    </footer>
  )
}
