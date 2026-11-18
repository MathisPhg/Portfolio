import { lazy, Suspense, useState } from 'react'
import './App.css'
import Header from "./components/Header/Header.jsx"

const Home = lazy(() => import('./pages/Home/Home.jsx'))
const Contact = lazy(() => import('./pages/Contact/Contact.jsx'))
const Projects = lazy(() => import('./pages/Projects/Projects.jsx'))

function App() {
  const [tab, changeTab ] = useState("Home")
  return (
    <>
    <Header changeTab={changeTab}></Header>
    <main>
      <Suspense fallback={<p>Chargement...</p>}>
        {tab === "Home" && (<Home></Home>)} 
        {tab === "Contact" && (<Contact></Contact>)} 
        {tab === "Projects" && (<Projects></Projects>)} 
      </Suspense>
    </main>
    </>
  )
}

export default App
