import TabBtn from "../Bouton/TabBtn/TabBtn"

type PageTab = 'Home' | 'Projects' | 'Contact'

export default function Header({ changeTab }: { changeTab: (tab: PageTab) => void }) {
    return (
        <header>
            <TabBtn
                text="Accueil"
                event={() => changeTab('Home')}
            />
            <TabBtn
                text="Projets"
                event={() => changeTab('Projects')}
            />
            <TabBtn
                text="Contact"
                event={() => changeTab('Contact')}
            />
        </header>
    )
}