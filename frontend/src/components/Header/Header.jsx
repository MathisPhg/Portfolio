import TabBtn from "../Bouton/TabBtn/TabBtn"

export default function Header({changeTab}) {

    return (
        <header>
            <TabBtn
                text="Accueil"
                event={() => {changeTab("Home")}}
            />
            <TabBtn
                text="Projets"
                event={() => {changeTab("Projects")}}
            />
            <TabBtn
                text="Contact"
                event={() => {changeTab("Contact")}}
            />
        </header>
    )
};