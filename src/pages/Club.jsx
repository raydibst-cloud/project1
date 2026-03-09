import './Css.css'
import img1 from './img/img3.svg'

export default function Club() {
  return (
    <div id='tor'>
      <section id='ikki'>
        <div className="gap">КЛУБ TRUE</div>
        <div className="gap2">Открыть клуб вместе с TRUE</div>
      </section>

      <section id='one'>
        <img src={img1} alt="" />
      </section>

    </div>
  )
}
