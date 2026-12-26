import style from "./ModalContent.module.css"
export default function ModalContent({modalBG, figure}) {
    return (
        <div className={style.modalImg}>
                             <div className={style.modalBackImg}>
                                 <img src={modalBG} alt='background image'/>
                             </div>
        
                             <img src={figure} alt='fire' className={style.fire}/>
                           </div>
    )
}