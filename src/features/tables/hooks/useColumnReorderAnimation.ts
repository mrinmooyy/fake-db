import { useLayoutEffect, useRef, type RefObject } from 'react'

export function useColumnReorderAnimation(
    rowRef: RefObject<HTMLUListElement | null>,
    draggedId: number | undefined,
) {
    const previousPositions = useRef(new Map<number, number>())
    const animations = useRef(new WeakMap<Element, Animation>())

    useLayoutEffect(() => {
        const row = rowRef.current
        if (!row) return

        const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
        const nextPositions = new Map<number, number>()

        for (const slot of row.children) {
            const id = Number(slot.getAttribute('data-column-id'))
            const card = slot.firstElementChild
            if (!card) continue

            const left = slot.getBoundingClientRect().left
            const previousLeft = previousPositions.current.get(id)
            nextPositions.set(id, left)

            if (id === draggedId || reduceMotion) {
                animations.current.get(card)?.cancel()
                continue
            }
            if (previousLeft === undefined || previousLeft === left) continue

            const currentOffset = card.getBoundingClientRect().left - left
            animations.current.get(card)?.cancel()
            animations.current.set(card, card.animate(
                [{ transform: `translateX(${previousLeft - left + currentOffset}px)` }, { transform: 'none' }],
                { duration: 160, easing: 'ease-out' },
            ))
        }

        previousPositions.current = nextPositions
    })
}
