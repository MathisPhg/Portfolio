import { lazy, Suspense, useState } from "react"
import "./App.css"
import Header from "./components/Header/Header"

const Home = lazy(() => import("./pages/Home/Home"))
const Contact = lazy(() => import("./pages/Contact/Contact"))
const Projects = lazy(() => import("./pages/Projects/Projects"))
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"))

function App() {
  const [tab, changeTab] = useState("Home")

  // const pages = {
  //   Home: Home,
  //   Projects: Projects,
  //   Contact: Contact
  // };

  // const CurrentPage = pages[tab];

  return (
    <>
      <Header activeTab={tab} changeTab={changeTab} />
      <main>
        <Suspense fallback={<p>Chargement...</p>}>
          {tab === "Dashboard" && <Dashboard />}
          {tab === "Home" && <Home />}
          {tab === "Contact" && <Contact />}
          {tab === "Projects" && <Projects />}
        </Suspense>
      </main>
    </>
  )
}

export default App
