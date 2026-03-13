import InfoIcon from '../icons/InfoIcon/InfoIcon'
import PromtIcon from '../icons/PromtIcon/PromtIcon'
import TypesNavigation from '../TypesNavigation/TypesNavigation'

import './FirstListContent.scss'

export default function FirstListContent() {
    return (
        <div className='first-list'>
            <TypesNavigation />
            <p className='first-list__text'>
                <span className='first-list__num'>
                    Text 1 <InfoIcon />
                </span>
                <br />
                Bruno and Luma stand nose to nose, each appearing stubborn and unyielding.
                <br />
                The scene takes place in old man's garden with a variety of flowers and a wooden
                fence in the distance elements behind the subjects.
                <br /> It is afternoon, and the atmosphere feels light breeze.
                <br /> In the a few flower bushes near the camera, elements add cinematic depth.
                <PromtIcon />
            </p>
            <p className='first-list__text'>
                <span className='first-list__num'>
                    Text 2 <InfoIcon />
                </span>
                <PromtIcon />
            </p>
            <button className='first-list__create-button'>Create</button>
        </div>
    )
}

