import style from "./Projects.module.css"
import Project from "./Project"
import ProjectsList from "../../data/project"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"
import { ScrollTrigger } from "gsap/ScrollTrigger"
gsap.registerPlugin(useGSAP, ScrollTrigger)

export default function Projects() {

      // Each Projet Reveal as scroll To It Used Array
       useGSAP(() => {
        //1. FOR SCREEN LESS THAN 48EM (MOBILE)
        gsap.matchMedia().add("(max-width:48em)", () => {
           gsap.utils.toArray(`.${style.box}`).forEach(box => {
          gsap.from(box,{
            opacity:0,
            scale: 0.4,
            duration: 1,
            ease: "elastic.out",
            scrollTrigger: {
              trigger: box,
              start: "clamp(top 80%)",
            }
          })
        })
        })

        //2. FOR DESKTOP SCREEN
       gsap.matchMedia().add("(min-width:48.01em)", () => {
         gsap.from(`.${style.box}`, {
           scale: 0.4,
           opacity:0,
           duration: 2,
           stagger: 0.5,
           ease: "elastic.out",
           scrollTrigger: {
             trigger: `.${style.ProjectContainer}`,
             start: "clamp(top center)"
            }
          }) 
        })
        

        gsap.from('.head', { 
          y: 100,
          opacity:0,
          duration: 1,
          scrollTrigger: {
            trigger: '.container',
            start: "clamp(top bottom)",
          }
         })
       }, [])



    return (
     <section id='Projects' className={style.project}>
        <div className="container">
          <h2 className="head">PROJECTS</h2>

          <div className={style.ProjectContent}>
            {/* Project */}
             <div className={style.ProjectContainer}>
              {ProjectsList.map(projObj => <Project key={projObj.title} projImg={projObj.img} title={projObj.title} href={projObj.href} techlist={projObj.techlist} icon={projObj.icon}/>)}
                        
             </div>
          </div>

        </div>
      </section>
    )
}