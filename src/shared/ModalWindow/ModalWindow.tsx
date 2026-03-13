import type { IModal } from '../../interfaces/modal'

export default function ModalWindow({ children, isOpen, closeWindow }: IModal) {
    return (
        <ModalWindow
            isOpen={isOpen}
            overlayClassName='modal-overlay'
            className='modal-content'
            closeTimeoutMS={300}
            ariaHideApp={false}
            onRequestClose={closeWindow}
        >
            {children}
        </ModalWindow>
    )
}

