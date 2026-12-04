import { lazy, Suspense, useState } from "react"
import "./App.css"
import Header from "./components/Header/Header"

const Home = lazy(() => import("./pages/Home/Home"))
const Contact = lazy(() => import("./pages/Contact/Contact"))
const Projects = lazy(() => import("./pages/Projects/Projects"))
const Dashboard = lazy(() => import("./pages/Dashboard/Dashboard"))

function App() {
  const [tab, changeTab] = useState("Home")
  const [isDashboardOpen, setIsDashboardOpen] = useState(false)

  return (
    <>
      <Header
        activeTab={tab}
        changeTab={changeTab}
        isDashboardOpen={isDashboardOpen}
        openDashboard={() => setIsDashboardOpen(true)}
      />
      <main>
        <Suspense fallback={<p>Chargement...</p>}>
          {isDashboardOpen && <Dashboard onClose={() => setIsDashboardOpen(false)} />}
          {tab === "Home" && <Home />}
          {tab === "Contact" && <Contact />}
          {tab === "Projects" && <Projects />}
        </Suspense>
      </main>
    </>
  )
}

export default App
