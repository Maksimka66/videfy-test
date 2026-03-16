import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { useDragLayer } from 'react-dnd'
import './CustomDragLayer.scss'

export default function CustomDragLayer() {
    type DragItem = { src: string; description: string }
    type Offset = { x: number; y: number }

    const { item, isDragging, currentOffset, initialOffset, clientOffset } = useDragLayer((monitor) => ({
        item: monitor.getItem() as DragItem | null,
        currentOffset: monitor.getSourceClientOffset(),
        initialOffset: monitor.getInitialSourceClientOffset(),
        clientOffset: monitor.getClientOffset(),
        isDragging: monitor.isDragging()
    }))

    type Phase = 'idle' | 'dragging' | 'returning' | 'fading'

    const [phase, setPhase] = useState<Phase>('idle')
    const [renderedItem, setRenderedItem] = useState<DragItem | null>(null)
    const [pos, setPos] = useState<Offset | null>(null)
    const [visible, setVisible] = useState(false)
    const rafId = useRef<number | null>(null)

    const last = useRef<{
        item: DragItem | null
        currentOffset: Offset | null
        initialOffset: Offset | null
        clientOffset: Offset | null
        isDragging: boolean
    }>({
        item: null,
        currentOffset: null,
        initialOffset: null,
        clientOffset: null,
        isDragging: false
    })

    const bestOffset = useMemo(() => {
        return (currentOffset ?? initialOffset) as Offset | null
    }, [currentOffset, initialOffset])

    useEffect(() => {
        const prev = last.current
        const wasDragging = prev.isDragging
        last.current = {
            item,
            currentOffset: (currentOffset ?? null) as Offset | null,
            initialOffset: (initialOffset ?? null) as Offset | null,
            clientOffset: (clientOffset ?? null) as Offset | null,
            isDragging
        }

        if (rafId.current) cancelAnimationFrame(rafId.current)

        if (isDragging) {
            rafId.current = requestAnimationFrame(() => {
                if (item) setRenderedItem(item)
                if (bestOffset) setPos(bestOffset)
                if (phase !== 'dragging') {
                    setPhase('dragging')
                    setVisible(false)
                    requestAnimationFrame(() => setVisible(true))
                }
            })
            return () => {
                if (rafId.current) cancelAnimationFrame(rafId.current)
            }
        }

        if (wasDragging) {
            const dragItem = prev.item ?? item
            const from = (prev.currentOffset ?? prev.initialOffset ?? bestOffset) as Offset | null
            const to = (prev.initialOffset ?? initialOffset ?? null) as Offset | null
            const endClient = (prev.clientOffset ?? null) as Offset | null

            const endedInPhotoArea =
                endClient &&
                document
                    .elementFromPoint(endClient.x, endClient.y)
                    ?.closest?.('.photo-area')

            if (!dragItem || !from) {
                rafId.current = requestAnimationFrame(() => {
                    setPhase('idle')
                    setRenderedItem(null)
                    setPos(null)
                    setVisible(false)
                })
                return
            }

            rafId.current = requestAnimationFrame(() => {
                setRenderedItem(dragItem)
                setPos(from)

                if (!endedInPhotoArea && to) {
                    setPhase('returning')
                    setVisible(true)
                    requestAnimationFrame(() => {
                        setPos(to)
                        window.setTimeout(() => setVisible(false), 120)
                    })
                } else {
                    setPhase('fading')
                    setVisible(true)
                    requestAnimationFrame(() => setVisible(false))
                }
            })
        }
    }, [bestOffset, clientOffset, currentOffset, initialOffset, isDragging, item, phase])

    if (!renderedItem || !pos || phase === 'idle') return null

    return (
        <div className='custom-drag-layer'>
            <div
                className={[
                    'drag-preview',
                    visible ? 'drag-preview--visible' : '',
                    phase === 'dragging' ? 'drag-preview--dragging' : '',
                    phase === 'returning' ? 'drag-preview--returning' : ''
                ]
                    .filter(Boolean)
                    .join(' ')}
                style={
                    ({
                        '--x': `${pos.x}px`,
                        '--y': `${pos.y}px`
                    } as CSSProperties)
                }
                onTransitionEnd={(e) => {
                    if (phase === 'returning') {
                        if (e.propertyName !== 'transform') return
                    } else if (phase === 'fading') {
                        if (e.propertyName !== 'opacity') return
                    } else {
                        return
                    }

                    setPhase('idle')
                    setRenderedItem(null)
                    setPos(null)
                    setVisible(false)
                }}
            >
                <img src={renderedItem.src} alt={renderedItem.description} />
            </div>
        </div>
    )
}

