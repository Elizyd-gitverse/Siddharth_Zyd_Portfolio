import style from "./Modal.module.css"
import { motion } from "motion/react"
import { useEffect, useRef, useState } from "react"

export default function Modal({children, onCloseModal, title}) {

  // viewport of devices based, the modal location is set
    const modalRef = useRef(null)

    const [position, setPosition] = useState({x:100, y:100})
    //centering the modal
    useEffect(() => {
      const handleCenter = () => {
        if(modalRef.current) {
          const {offsetWidth, offsetHeight} = modalRef.current
          // centering the modal if x =  400 - 200 / 2 = 100 same with y
          const x = (window.innerWidth - offsetWidth ) / 2
          const y = (window.innerHeight - offsetHeight ) / 2 
          setPosition({x, y})
        }
      }
      handleCenter()
    }, [])


    return (
      <motion.div className={style.modal}
      ref={modalRef}
      drag
      // dragConstraints={{top:0, left:0, right:0}}
      initial={{opacity:0, scale:0.8}}
      animate={{opacity:1, scale:1, x: position.x, y:position.y}}
      >
             <div className={style.modalContainer}>
                <div className={style.modalNav}>
                    <h1>{title}</h1>
                    <span onClick={onCloseModal}>X</span>
                </div>

                <div className={style.modalContent}>
                     {children}
                </div>
            </div>     
          </motion.div>  
    )
}