import { useState } from "react"
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome"
import { faBars, faFolder, faGear, faXmark } from "@fortawesome/free-solid-svg-icons"
import TabBtn from "../Bouton/TabBtn/TabBtn"
import Name from "../Name/Name"

const tabs: { text: string; value: string }[] = [
    { text: "Accueil", value: "Home" },
    { text: "Projets", value: "Projects" },
    { text: "Contact", value: "Contact" },
]

type HeaderProps = {
    activeTab: string
    changeTab: (tab: string) => void
    isDashboardOpen: boolean
    openDashboard: () => void
}

export default function Header({
    activeTab,
    changeTab,
    isDashboardOpen,
    openDashboard,
}: HeaderProps) {
    const [mobileOpen, setMobileOpen] = useState(false)

    const selectTab = (tab: string) => {
        changeTab(tab)
        setMobileOpen(false)
    }

    const showDashboard = () => {
        openDashboard()
        setMobileOpen(false)
    }

    return (
        <header className="h-0 border-0 bg-[#e6e9ef] sm:h-25 sm:border-b sm:border-[#b8c0ca]">
            <nav
                className="mx-auto hidden h-full items-end gap-2 px-4 pt-5 sm:flex sm:px-8"
            >
                <Name globalStyle="mr-10 py-5" Title="" subTitle="" event={openDashboard} />
                {tabs.map(({ text, value }) => (
                    <TabBtn
                        key={value}
                        text={text}
                        icon={faFolder}
                        event={() => selectTab(value)}
                        className={`flex h-12 max-w-50 items-center gap-2 rounded-t-xl border px-4 text-left text-lg transition-colors ${
                            activeTab === value
                                ? "relative z-10 border-[#c6ccd5] border-b-white bg-white text-[#242a32]"
                                : "border-[#c6ccd5] bg-[#d6dae1] text-[#626972] hover:bg-[#e1e4e9]"
                        }`}
                    />
                ))}
                <TabBtn
                    text="Dashboard"
                    icon={faGear}
                    event={showDashboard}
                    className={`ml-auto flex h-12 items-center gap-2 rounded-xl border px-4 text-left text-lg transition-colors ${
                        isDashboardOpen
                            ? "border-[#9aa5b4] bg-white text-[#242a32]"
                            : "border-[#c6ccd5] bg-[#d6dae1] text-[#626972] hover:bg-[#e1e4e9]"
                    }`}
                />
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
                    className={`fixed inset-y-0 left-0 z-40 w-[min(80vw,254px)] border-r border-[#c2c8d1] bg-[#e5e8ee] px-4 pt-6 shadow-xl transition-transform duration-300 ease-in-out ${
                        mobileOpen ? "translate-x-0" : "-translate-x-full"
                    }`}
                >
                    <Name globalStyle="mt-5" Title="" subTitle="" event={() => selectTab("Home")} />

                    <div className="mt-12 flex flex-col gap-4">
                        {tabs.map(({ text, value }) => (
                            <TabBtn
                                key={value}
                                text={text}
                                icon={faFolder}
                                event={() => selectTab(value)}
                                className={`relative flex h-14.5 w-full items-center gap-3 rounded-xl border px-4 text-left text-lg transition-colors ${
                                    activeTab === value
                                        ? "border-[#c6ccd5] bg-white text-[#242a32] after:absolute after:-right-4.5  after:border-y-17 after:border-l-18 after:border-y-transparent after:border-l-[#c6ccd5] after:content-['']"
                                        : "border-[#c6ccd5] bg-[#d6dae1] text-[#626972] hover:bg-[#e1e4e9]"
                                }`}
                            />
                        ))}
                        <TabBtn
                            text="Dashboard"
                            icon={faGear}
                            event={showDashboard}
                            className={`flex h-14.5 w-full items-center gap-3 rounded-xl border px-4 text-left text-lg transition-colors ${
                                isDashboardOpen
                                    ? "border-[#9aa5b4] bg-white text-[#242a32]"
                                    : "border-[#c6ccd5] bg-[#d6dae1] text-[#626972] hover:bg-[#e1e4e9]"
                            }`}
                        />
                    </div>
                </nav>
            </div>
        </header>
    )
}
