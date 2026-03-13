import LogoIcon from '../icons/LogoIcon/LogoIcon'

import './Header.scss'

export default function Header() {
    return (
        <header className='header'>
            <div className='header__layout'>
                <LogoIcon />
                <span className='header__logoText'>Coco</span>
            </div>
            <div className='header__layout'>
                <button className='header__button'>Upgrade</button>
                <img className='header__photo' src='../../../photos/girl.png' alt='' />
            </div>
        </header>
    )
}

