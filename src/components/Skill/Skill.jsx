import { useState } from 'react'
import Button from '../../ui/Button/Button'
import style from './Skill.module.css'
import skillBg from '../../assets/bg/skill.jpeg'
import fire  from '../../assets/figures/fire_fruit.webp'
import ModalContent from '../../ui/ModalContent/ModalContent'

export default function Skill() {
    const [skill, setSkill] = useState("")

    const skillList = {
      Frontend: ["React", "Redux", "React Query", "Tailwindcss"],
      Backend: ["Node.js", "MongoDB", "Express"],
      Tools: ["Git", "VScode", "Postman", "GSAP"],
    }

    return (
      <>
        <ModalContent modalBG={skillBg} figure={fire}/>
        <div className={style.skillBody}>
                      <div className={style.skillBtn}>
                       <Button onClick={() => setSkill("Frontend")}>Frontend</Button>
                       <Button onClick={() => setSkill("Backend")}>Backend</Button>
                       <Button onClick={() => setSkill("Tools")}>Tools</Button>
                      </div>

                      { skill &&
                       <div className={style.skillContainer}>
                        <nav>
                          <h2>{skill}</h2>
                          <span onClick={() => setSkill("")} style={{cursor: "pointer"}}>X</span>
                        </nav>
                        <ul>
                          {skillList[skill].map(skill => <li key={skill}>{skill}</li>)}
                        </ul>
                      </div>
                    } 
        </div>
      </>
    )
}