import './Nav.css'
import img1 from '../../public/img1.svg'
import { NavLink } from 'react-router-dom'

export default function Nav() {
    return (
     <div className="container">
           <header>
            <div className='parent-1'>
                <img src={img1} alt="" />
                <div className="box-1">
                    <div className="num">+998 (90)-606-66-66</div>
                    <br />
                    <div className="btb"><button>оставить заявку</button></div>
                </div>
            </div>

            <nav>

                <NavLink to='/about' className={({ isActive }) => (isActive ? 'active' : 'act')}>о бренде</NavLink>
                <NavLink to='/product' className={({ isActive }) => (isActive ? 'active' : 'act')}>продукциИ</NavLink>
                <NavLink to='/advantage' className={({ isActive }) => (isActive ? 'active' : 'act')}>преимущества</NavLink>
                <NavLink to='/club' className={({ isActive }) => (isActive ? 'active' : 'act')}>открыть клуб</NavLink>
                <NavLink to='/contact' className={({ isActive }) => (isActive ? 'active' : 'act')}>контакты</NavLink>
            </nav>

        </header>
     </div>
    )
}
