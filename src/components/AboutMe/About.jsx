import ModalContent from "../../ui/ModalContent/ModalContent";
import note from "../../assets/bg/note_bg.jpeg"
import luffy from '../../assets/figures/gum_fruit.webp'
import smile from '../../assets/icons/smile.png'
import style from "./About.module.css"
import me from "../../assets/bg/me.jpeg"

export default function About() {
    return (
        <>
        <ModalContent modalBG={note} figure={luffy}/>
        <div className={style.AboutBody}>
            <div className={style.AboutImg}>
                <img src={me} alt="my pic"/>
            </div>
                <img src={smile} className={style.figure} alt="smile icon"/>
                <p>Hi Im Siddharth Eligeti, Along With Coding I'm into to UI/UX design and animation so i implement them in my code, In my free Time I like to Play Video Game and Code, watch Anime and Code, I learn From Spidey To be Techy.</p>
        </div>
        </>
    )
}