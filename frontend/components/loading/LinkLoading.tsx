"use client";

import { useLinkStatus } from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import type { IconDefinition } from "@fortawesome/fontawesome-svg-core";

interface LinkLoadingProps {
    isicon?: boolean;
    icon?: IconDefinition | null;
}

export default function LinkLoading({isicon = false, icon = null}: LinkLoadingProps) {
    const { pending } = useLinkStatus();

    if (!pending && isicon && icon) return <FontAwesomeIcon icon={icon} aria-hidden="true" />;
    
    if (!pending) return null;

    return (
        <span className="ml-2 inline-block h-3 w-3 animate-spin rounded-full border-2 border-current border-t-transparent" />
    );
}