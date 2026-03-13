import ModalContent from '../Tooltip/Tooltip'

import './Tabs.scss'

export default function Tabs() {
    return (
        <div className='tabs-container'>
            <div className='tabs-container__button-layout'>
                <button className='tabs-container__button'>Tab 1</button>
                <button className='tabs-container__button'>Tab 2</button>
            </div>

            <ModalContent />
        </div>
    )
}

