import style from "./Loader.module.css"
import { useEffect } from "react"
import { useGSAP } from "@gsap/react"
import { SplitText } from "gsap/SplitText"
import gsap from "gsap"
import { InfinitySpin } from "react-loader-spinner"

gsap.registerPlugin(useGSAP, SplitText)

export default function Loader({setIsLoading}) {

    useGSAP(() => {
        document.fonts.ready.then(() => {
            gsap.set(`h1`, {visibility: "visible"})
            SplitText.create("h1", {
                type: "chars, lines",
                autoSplit: true,
                onSplit: (self) => {
                    return gsap.from(self.chars, {
                          opacity:0,
                          stagger: 0.1,
                          duration: 0.5
                    })
                }
            })
        }) 
    }, [])

    useEffect(() => {
       const Loading = setTimeout(() => {
           setIsLoading(false)
       }, 3000)

       return () => clearTimeout(Loading)
    }, [])

    return (
        <div className={style.loader}>
            <h1>Webbing into My Portfolio...</h1>
            <InfinitySpin
                width="200"
                color="#020202"/>
        </div>
    )
}