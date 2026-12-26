
import style from "./Contact.module.css"
import mail from "../../assets/figures/mail.webp"
import call from "../../assets/figures/call.webp"
import git from "../../assets/figures/git.webp"
import FigureButton from "../../ui/FigureButton/FigureButton"


export default function Contact() {
    return (
    <section id='Contact' className={style.contact}>
        <div className='container'>
            <div>
            <h2>Reach The End!!</h2>
            <div className={style.box}>
            <h1>Let's Connect</h1>
                <div className={style.contactFlex}>
                    <FigureButton figure={call} text="Call" href="tel:93724826354662634072"/>
                    <FigureButton figure={mail} text="Mail" href="mailto:siddhartheligeti123@gmail.com"/>
                    <FigureButton figure={git} text="Git" href="https://github.com/Elizyd-gitverse"/>
                </div> 
                
            </div> 
               
            </div>
        </div>
    </section>
    )
}