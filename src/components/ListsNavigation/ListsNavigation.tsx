import { NavLink } from 'react-router-dom'
import ListIcon from '../icons/ListIcon/ListIcon'
import PinIcon from '../icons/PinIcon/PinIcon'
import SearchIcon from '../icons/SearchIcon/SearchIcon'
import UploadIcon from '../icons/UploadIcon/UploadIcon'

import './ListsNavigation.scss'

export default function ListsNavigation() {
    return (
        <nav className='nav'>
            <ul className='nav__list'>
                <li className='nav__item'>
                    <NavLink to='/first' className='nav__item__link'>
                        <ListIcon className='nav__item__icon' />
                        <span>List 1</span>
                    </NavLink>
                </li>
                <li className='nav__item'>
                    <NavLink to='/second' className='nav__item__link'>
                        <SearchIcon className='nav__item__icon' />
                        <span>List 2</span>
                    </NavLink>
                </li>
                <li className='nav__item'>
                    <NavLink to='/third' className='nav__item__link'>
                        <UploadIcon className='nav__item__icon' />
                        <span>List 3</span>
                    </NavLink>
                </li>
                <li className='nav__item'>
                    <NavLink to='/fourth' className='nav__item__link'>
                        <PinIcon className='nav__item__icon' />
                        <span className='link__text'>List 4</span>
                    </NavLink>
                </li>
            </ul>
        </nav>
    )
}

