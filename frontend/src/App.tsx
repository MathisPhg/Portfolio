import { lazy, Suspense, useState } from 'react'
import './App.css'
import Header from './components/Header/Header'

const Home = lazy(() => import('./pages/Home/Home'))
const Contact = lazy(() => import('./pages/Contact/Contact'))
const Projects = lazy(() => import('./pages/Projects/Projects'))

function App() {
  const [tab, changeTab] = useState<'Home' | 'Contact' | 'Projects'>('Home')
  return (
    <>
      <Header changeTab={changeTab} />
      <main>
        <Suspense fallback={<p>Chargement...</p>}>
          {tab === 'Home' && <Home />}
          {tab === 'Contact' && <Contact />}
          {tab === 'Projects' && <Projects />}
        </Suspense>
      </main>
    </>
  )
}

export default App
