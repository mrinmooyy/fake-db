import { useRef, useState, type PointerEvent } from 'react'

interface DragPosition {
    id: number
    left: number
    top: number
    width: number
    height: number
}

export function useColumnDrag(moveColumn: (id: number, to: number) => void) {
    const rowRef = useRef<HTMLUListElement>(null)
    const active = useRef<{
        pointerId: number
        offsetX: number
        card: DragPosition
    } | null>(null)
    const [draggedCard, setDraggedCard] = useState<DragPosition | null>(null)

    function startDrag(event: PointerEvent<HTMLButtonElement>, id: number) {
        const row = rowRef.current
        const rect = event.currentTarget.closest('li')?.getBoundingClientRect()
        if (!row || !rect || !event.isPrimary || event.button !== 0 || active.current) return

        const { left, top, width, height } = rect
        const card = { id, left, top, width, height }
        active.current = {
            pointerId: event.pointerId,
            offsetX: event.clientX - left,
            card,
        }
        row.setPointerCapture(event.pointerId)
        setDraggedCard(card)
    }

    function updateDrag(event: PointerEvent<HTMLUListElement>) {
        const drag = active.current
        if (!drag || event.pointerId !== drag.pointerId) return

        const left = event.clientX - drag.offsetX
        setDraggedCard({ ...drag.card, left })

        const center = left + drag.card.width / 2
        let nearestIndex = 0
        let nearestDistance = Infinity
        Array.from(event.currentTarget.children).forEach((slot, index) => {
            const rect = slot.getBoundingClientRect()
            const distance = Math.abs(center - (rect.left + rect.width / 2))
            if (distance < nearestDistance) {
                nearestDistance = distance
                nearestIndex = index
            }
        })
        moveColumn(drag.card.id, nearestIndex)
    }

    function endDrag(event: PointerEvent<HTMLUListElement>) {
        if (event.pointerId !== active.current?.pointerId) return
        active.current = null
        setDraggedCard(null)
    }

    return { rowRef, draggedCard, startDrag, updateDrag, endDrag }
}
