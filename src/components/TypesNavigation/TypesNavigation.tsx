import { NavLink } from 'react-router-dom'
import StarsIcon from '../icons/StarsIcon/StarsIcon'

import './TypesNavigation.scss'

export default function TypesNavigation() {
    return (
        <nav className='types-nav'>
            <ul className='types-nav__list'>
                <li>
                    <NavLink to='' className='types-nav__link'>
                        <StarsIcon className='types-nav__stars' />
                        <span>Type 1</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to='' className='types-nav__link'>
                        <StarsIcon className='types-nav__stars' />
                        <span>Type 2</span>
                    </NavLink>
                </li>
                <li>
                    <NavLink to='' className='types-nav__link'>
                        <StarsIcon className='types-nav__stars' />
                        <span>Type 3</span>
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

