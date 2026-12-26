import style from "./Button.module.css"


export default function Button({children, onClick, href}) {


    if(href) {
        return <a className={`${style.btn} ${style.btnLink}`} href={href} target="_blank" rel="noopener noreferrer">{children}</a>
    }

    return (
        <button className={`${style.btn}`} onClick={onClick}>{children}</button>
    )
}