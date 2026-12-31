import logo from  '../../assets/figures/iconzydd.webp'
import sun from '../../assets/figures/sun.png'
import moon from '../../assets/figures/moon.webp'
import style from './Header.module.css'
import { useState } from 'react'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'

gsap.registerPlugin(useGSAP)

export default function Header({theme, handleTheme}) {
   
    const [openMenu, setOpenMenu] = useState(false)


    //useGSAP NavBar grow
    useGSAP(() => {
      // timeline needed cuz there are specific time based animation to navbar
      const tl = gsap.timeline()
      //  👇the navbar is above the viewport than its comes down
       tl.fromTo(`.${style.header} nav`, 
        {width: "5rem", y:-100},
        {width:"5rem", y:0, delay: 1}
        // 👇now the 2nd to take previous state of to and give it 100% width based on the vw
       ).to(`.${style.header} nav`, 
          {width: "100%", duration: 2, ease: "power1.inOut"}
          // after that i display the content
      ).from(`.${style.logo}, .${style.navUl}, .${style.navRight}`, {
           opacity:0,
          //  the animation set transform so clearing that cuz my navUlMobile is position fixed (vw basis) and reseting opacity to 1
      }).set(`.${style.header} nav, .${style.navUlMobile}`, {
         clearProps: "transform",
         opacity: 1
    });;
    })

    return (
        <header className={style.header}>
                <nav>
                  <a href='#Home' className={style.logo} onClick={() => setOpenMenu(false)}>
                    <img src={logo} alt='logo'/>
                    <span>Sid</span>
                  </a>

                 <ul className={`${style.navUlMobile} ${style.navUl}  ${openMenu ? style.open : ""}`} onClick={() => setOpenMenu(false)}>
                  <li><a href='#Home' className={style.navLink}>Home</a></li>
                  <li><a href='#Projects' className={style.navLink}>Projects</a></li>
                  <li><a href='#Contact' className={style.navLink}>Contact</a></li>
                 </ul>

                  <div className={style.navRight}>
                    <div onClick={() => setOpenMenu(open => !open)}>
                     {openMenu ? 
                     <span className='closeMenu'><ion-icon name="close-outline"></ion-icon></span> : 
                     <span className='openMenu'><ion-icon name="grid-outline"></ion-icon></span>}
                    </div> 
                   
                   <img src={theme === "sun" ? sun : moon} alt='theme toggle btn' onClick={handleTheme}/>
                  </div>
                </nav>
              </header>
    )
}