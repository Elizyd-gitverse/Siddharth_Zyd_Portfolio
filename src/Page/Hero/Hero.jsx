import morning from '../../assets/bg/bg.jpeg'
import night from '../../assets/bg/night.jpeg'
import Me from "../../assets/figures/Me.webp"
import remote from "../../assets/figures/remote.webp"
import resume from "../../assets/figures/resume.webp"

import style from './Hero.module.css'
import styleHeader from "../../components/Header/Header.module.css"
import Modal from '../../components/Modal/Modal'
import Skill from '../../components/Skill/Skill'
import { useState } from 'react'
import About from "../../components/AboutMe/About"
import useSoundHook from '../../Hooks/useSoundHook'
import FigureButton from '../../ui/FigureButton/FigureButton'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(useGSAP)


export default function Hero({theme}) {

     const {playClick} = useSoundHook()
     const [openModal, setOpenModal] = useState([])

     function handleOpenModal(activeModal) {
      playClick()
      // Unqiue Set of OpenModal = ["Skill", "Skill", "Me"] = ["Skill", "Me"]
      setOpenModal(openModal => openModal.includes(activeModal) ? openModal : [...openModal, activeModal] )
     }

     function handleCloseModal(activeModal) {
      setOpenModal(openModal => openModal.filter(prevModal => prevModal !== activeModal))
     }

    //  USEGSAP
     useGSAP(() => {
      //1. timeline used cuz multiple things animating one after another 
       const tl = gsap.timeline()
      
       //2.Making img grow from center to vw
      tl.from(`.${style.hero} img`, {
         clipPath: "inset(50% 50% 50% 50%)",
         ease: "power2.inOut",
         duration: 1
        })
        .addLabel("hero")
        .from(`.${style.btnFlex} > div`, { y: 30, opacity:0, stagger: 0.5, duration:2, ease: "back.out"}, "hero+=2")
         
      //3.Font Style
      document.fonts.ready.then(() => {
        //4. setting  visibility visibile cuz before initial render for a flash sec they are visible (so set invisible in css than reset visible here)
        gsap.set(`.${style.hero} h1, .${style.hero} p`, {
           visibility: "visible"
        }, "hero")

        //5. HEADER
       SplitText.create(`.${style.heroContent} h1`, {
          type: "words chars",
          autoSplit: true,
          onSplit:(self) => {
            const tween = gsap.from(self.chars, {
              opacity: 0,
              stagger:0.1,
              ease: "power2.out",
              onComplete: () => self.revert() 
            })
            //5.1 adding it to tl same with para + "hero" after it will animate
            tl.add(tween, "hero") 
            return tween
          }
        })

        //6. PARA
        SplitText.create(`.${style.heroContent} p`, {
          type: "words",
          mask: "words",
          autoSplit: true,
          onSplit:(self) => {
            const tween =  gsap.from(self.words, {
              opacity: 0,
              y:50,
              stagger:0.1,
              duration: 0.3,
              ease: "back.out",
              // onComplete: () => self.revert()
            })
             //6.1 adding it to tl same with para + "hero" after it will animate
            tl.add(tween, "hero+=1")
            return tween
          }
        })
      })

      //4. nav Bar sticky
      gsap.timeline({
        scrollTrigger: {
          trigger: `.${style.hero}`,
          start: "bottom 10%",
          end: "bottom 10%",
          scrub: 1 
        }
      }).to(`.${styleHeader.header}`, {
         marginTop: 0,
         padding: 0,
         ease: "power1.out"
      }).to(`.${styleHeader.header} nav`, {
         borderRadius: 0,
         border: "2px solid transparent",
         boxShadow: "0 0.5rem 2rem 0 #000",
         ease: "power3.in"
      },"<")
     }, [])

    return (
        <section className={style.hero} id='Home'>
         <img src={theme === "sun" ? morning : night } alt="background"/>

         {/* Hero Container */}
         <div className={style.heroContent}>
           <h1>Hi,I'm Siddharth</h1>
           <p>A MCA student and aspiring frontend developer who
              builds responsive, component-driven React applications.
              Hands-on with Redux, React Query, Context API, and
              TailwindCSS for state management and styling, plus a
              full-stack project built with Node.js and MongoDB.
            </p>
            <div className={style.btnFlex}>
              <FigureButton figure={remote} onClick={() => handleOpenModal("Skill")} text="Skill"/>
              <FigureButton figure={Me} onClick={() => handleOpenModal("Me")} text="Me"/>
              <FigureButton figure={resume} onClick={() => handleOpenModal("Resume")} text="Resume" href={'/resume/Siddharth_Resume.pdf'}/>
            </div>
         </div>

         {/* MODAL */}
         {openModal.includes("Skill") && 
         <Modal onCloseModal={() => handleCloseModal("Skill")} title={"Skill"}>
          <Skill />
         </Modal>
        }

        {openModal.includes("Me") && 
         <Modal onCloseModal={() => handleCloseModal("Me")} title={"About Me"}>
          <About />
         </Modal>
        }
      </section>
    )
}