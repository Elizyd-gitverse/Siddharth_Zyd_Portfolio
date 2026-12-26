
import { useEffect, useState } from 'react'
import Header from './components/Header/Header'
import Hero from './Page/Hero/Hero'
import Loader from './ui/Loader/Loader'
import Projects from './Page/Projects/Projects'
import Contact from './Page/Contact/Contact'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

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


  useGSAP(() => {
    // on loading === true this gsap wont execute
    if(isLoading) return

    gsap.from(".progressBar", {
      width: "0%",
      ease: "none",
      scrollTrigger: {
        trigger: ".app",
        start: "top top",
        end: "bottom bottom",
        scrub: 1,
      }
    })
    //  dependancy = isLoading need cuz state changes based on this isLoadig state the gsap execute
  }, [isLoading])

  
  return (
    <div className="app">
      {isLoading && <Loader setIsLoading={setIsLoading}/>}
      {!isLoading && 
      <>
      <Header theme={theme} handleTheme={handleTheme}/>

      <main>
        <div className='progressBar'></div>
        <Hero theme={theme}/>
        <Projects />
        <Contact />
      </main>

       </> 
       }
    </div>
  )
}