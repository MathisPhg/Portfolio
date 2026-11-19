import type { MouseEventHandler } from "react"
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"

type TabBtnProps = {
    text: string
    event: MouseEventHandler<HTMLButtonElement>
    icon: IconDefinition
    className: string
}

export default function TabBtn({ text, event, icon, className }: TabBtnProps) {
    return (
        <button type="button" onClick={event} className={className}>
            <FontAwesomeIcon icon={icon} aria-hidden="true" />
            <span>{text}</span>
        </button>
    )
}