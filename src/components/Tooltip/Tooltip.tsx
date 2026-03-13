import EffectIcon from '../icons/EffectIcon/EffectIcon'
import QuestionIcon from '../icons/QuestionIcon/QuestionIcon'

import './Tooltip.scss'

export default function ModalContent() {
    return (
        <div className='tooltip-layout'>
            <div className='tooltip-layout__content'>
                <EffectIcon />
                <h2 className='tooltip-layout__title'>Lorem ipsum nisi natoque lobortis</h2>
                <p className='tooltip-layout__text'>
                    Lorem ipsum nulla amet eu lorem eu eros nisi urna accumsan justo feugiat.
                </p>
            </div>
            <button className='tooltip-layout__btn'>
                <QuestionIcon />
            </button>
        </div>
    )
}
