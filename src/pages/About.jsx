import './Css.css'

import img2 from './img/img2.svg'

export default function About() {
  return (
    <div id='about'>

      <div className="bg-img">
        <div className="container">
          <div className="center">
            <div className="play"><img src={img2} alt="" /></div>
            <br />
            <div className="text-1">TRUE FITNESS - ПРЕМИУМ ТРЕНАЖЕРЫ ИЗ США</div>
          </div>
        </div>
      </div>

      <section id='bir'>
        <div className="container">
          <div className="text-2">
            TRUE - ведущий мировой <br />производитель премиального фитнес <br /> оборудования
          </div>
        </div>
      </section>

    </div>
  )
}
