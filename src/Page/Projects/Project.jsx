import style from "./Projects.module.css"

export default function Project({projImg, title, techlist, href, icon}) {

    return (
        <div className={style.box}>
                                   <div className={style.projectTitle}>
                                    <h2>{title}</h2>
                                    <img src={icon}/>
                                   </div>
                                    <p>{techlist}</p>
                                     <div className={style.ImgBox}>
                                      <a href={href} target="_blank" rel="noopener noreferrer"><img src={projImg}/></a>
                                    </div>
                        </div>
    )
}