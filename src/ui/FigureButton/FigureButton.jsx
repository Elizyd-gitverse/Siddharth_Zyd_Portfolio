import Button from "../Button/Button";
import style from "./FigureButton.module.css"
import { useGSAP } from "@gsap/react"
import gsap from "gsap"

gsap.registerPlugin(useGSAP)

export default function FigureButton({figure, onClick, text, href}) {
    return (
        <div className={style.flex}>
         <img src={figure}/>  
         {href ? <Button href={href} onClick={onClick}>{text}</Button> : <Button onClick={onClick}>{text}</Button>}
       </div>
    )
}