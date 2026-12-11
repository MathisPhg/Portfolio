'use client'

import { useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBars, faFolder, faGear, faXmark } from "@fortawesome/free-solid-svg-icons"
import TabBtn from "../button/TabBtn/TabBtn"
import Name from "../Name/Name"
import { usePathname } from 'next/navigation';
import clsx from 'clsx';

const tabs: { text: string; href: string }[] = [
    { text: "Accueil", href: "/dashboard/home" },
    { text: "Projets", href: "/dashboard/projects" },
    { text: "Contact", href: "/dashboard/contact" },
]


export default function DashboardHeader() {
    const [mobileOpen, setMobileOpen] = useState(false)
    const pathname = usePathname();

    

    return (
        <header className="h-0 border-0 bg-[#e6e9ef] sm:h-25 sm:border-b sm:border-[#b8c0ca]">
            <nav
                className="mx-auto hidden h-full items-end gap-2 px-4 pt-5 sm:flex sm:px-8"
            >
                <Name globalStyle="mr-10 py-5" Title="" subTitle="" href="/dashboard" />
                {tabs.map(({ text, href }) => (
                    <TabBtn
                        key={href}
                        text={text}
                        icon={faFolder}
                        href={href}

                        className={clsx(
                            "flex h-12 max-w-50 items-center gap-2 rounded-t-xl border px-4 text-left text-lg transition-colors border-[#c6ccd5] bg-[#d6dae1] text-[#626972] hover:bg-[#e1e4e9]",
                            {
                                "relative z-10 border-[#c6ccd5] border-b-white bg-white text-[#242a32]": pathname === href,
                            },
                        )}
                    />
                ))}
            </nav>

            <div className="sm:hidden">
                <button
                    type="button"
                    className={`fixed left-0 top-10 z-50 flex h-12 w-11 items-center justify-center rounded-r-xl border border-l-0 border-[#c6ccd5] bg-[#f7f8fa] text-[#252b33] shadow-md transition-transform duration-300 ease-in-out ${
                        mobileOpen ? "translate-x-[min(80vw,254px)]" : "translate-x-0"
                    }`}
                    onClick={() => setMobileOpen((open) => !open)}
                    aria-label={mobileOpen ? "Fermer le menu" : "Ouvrir le menu"}
                    aria-expanded={mobileOpen}
                    aria-controls="mobile-navigation"
                >
                    <FontAwesomeIcon icon={mobileOpen ? faXmark : faBars} className="text-xl" />
                </button>

                <nav
                    id="mobile-navigation"
                    inert={!mobileOpen}
                    onClick={(event) => {
                        if (event.target instanceof Element && event.target.closest("a")) {
                            setMobileOpen(false)
                        }
                    }}
                    className={`fixed inset-y-0 left-0 z-40 w-[min(80vw,254px)] border-r border-[#c2c8d1] bg-[#e5e8ee] px-4 pt-6 shadow-xl transition-transform duration-300 ease-in-out ${
                        mobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
                >
                    <Name globalStyle="mt-5" Title="" subTitle="" href="/dashboard" />

                    <div className="mt-12 flex flex-col gap-4">
                        {tabs.map(({ text, href }) => (
                            <TabBtn
                                key={href}
                                text={text}
                                icon={faFolder}
                                href={href}

                                className={clsx(
                                    "relative flex h-14.5 w-full items-center gap-3 rounded-xl border px-4 text-left text-lg transition-colors border-[#c6ccd5] bg-[#d6dae1] text-[#626972] hover:bg-[#e1e4e9]",
                                    {
                                        "border-[#c6ccd5] bg-white text-black after:absolute after:-right-4.5  after:border-y-17 after:border-l-18 after:border-y-transparent after:border-l-[#c6ccd5] after:content-['']": pathname === href,
                                    },
                                )}



                            />
                        ))}
                    </div>
                </nav>
            </div>
        </header>
    )
}
