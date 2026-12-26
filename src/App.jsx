
import { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import Hero from './Page/Hero/Hero'
import Loader from './ui/Loader/Loader'
import Projects from './Page/Projects/Projects'
import Contact from './Page/Contact/Contact'

export default function App() {

  const [isLoading, setIsLoading] = useState(true)

  const [theme, setTheme] = useState(() => {
    const theme = JSON.parse(localStorage.getItem("theme"))
    return theme || "sun"
  })
 

  useEffect(() => {
     localStorage.setItem("theme", JSON.stringify(theme)) 
     document.body.setAttribute("data-theme", theme)
  }, [theme])

  function handleTheme() {
    setTheme(theme => theme === "sun" ? "moon" : "sun")
  }

  
  return (
    <div className="app">
      {isLoading && <Loader setIsLoading={setIsLoading}/>}
      {!isLoading && 
      <>
      <Header theme={theme} handleTheme={handleTheme}/>

      <main>
        <Hero theme={theme}/>
        <Projects />
      </main>

      <Contact />
      
       </> 
       }
    </div>
  )
}