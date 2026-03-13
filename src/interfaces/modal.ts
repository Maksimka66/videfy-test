import type { PropsWithChildren, ToggleEventHandler } from 'react'

export interface IModal {
    children: PropsWithChildren
    isOpen: boolean
    ariaHideApp: boolean
    overlayClassName: string
    className: string
    closeTimeoutMS: number
    onRequestClose: ToggleEventHandler
    closeWindow: ToggleEventHandler
}

