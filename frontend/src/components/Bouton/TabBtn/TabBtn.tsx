import type { MouseEventHandler } from 'react'

type TabBtnProps = {
    text: string
    event: MouseEventHandler<HTMLButtonElement>
}

export default function TabBtn({ text, event }: TabBtnProps) {
    return (
        <button onClick={event}>
            {text}
        </button>
    )
}