import type { MouseEventHandler } from "react";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import Link from "next/link";
import LinkLoading from "@/components/loading/LinkLoading";

type TabBtnProps = {
    text: string,
    href: string,
    icon: IconDefinition,
    className: string
}

export default function TabBtn({ text, href, icon, className }: TabBtnProps) {
    return (
        <Link href={href} className={className}>
            <LinkLoading isicon={true} icon={icon} />
            <span>{text}</span>
        </Link>
    )
}