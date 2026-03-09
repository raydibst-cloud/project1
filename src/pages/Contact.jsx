import './Css.css'
import img1 from './img/img4.svg'

export default function Contact() {
  return (
    <div id='besh'>
      <section id='ikki'>
        <div className="gap">КОНТАКТЫ</div>
        <div className="gap2">ШОУ РУМ TRUE В ТАШКЕНТЕ </div>
        <div className="gap3">ПОСЕТИТЕ НАШ ВЫСТАВОЧНЫЙ ЗАЛ В  ТАШКЕНТ СИТИ, BOULEVARD</div>
      </section>

      <section id='two'>
        <img src={img1} alt="" />
        <div className="box-right">
          <div className="right-cont">
            <div className="tit1">Официальный Дистрибьютер в Узбекистане - ProWellness </div>
            <div className="tit2">+998 (90)-606-66-66</div>
            <div className="tit3">INFO@PROWELLNESS.UZ</div>
            <div className="tit4">Адрес: Ташкент Сити, Булевард, ул. Фурката 2А</div>
            <div className="tit5">ПН-СБ с 9:00-19:00 <br />ВС НЕ РАБОЧИЙ</div>
          </div>
        </div>
      </section>

    </div>
  )
}
