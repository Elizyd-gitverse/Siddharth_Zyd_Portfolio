// Project Page Image
import pizza from "../assets/Project/fastPizza.png"
import movie from "../assets/Project/MovieSearch.png"
import food from "../assets/Project/omnifood.png"
import quiz from "../assets/Project/ReactQuiz.png"
import trip from "../assets/Project/Trip.png"
import tour from "../assets/Project/worldTour.png"

//Iocns Image from flaticon
import pizzaIcon from "../assets/icons/pizza.png" 
import mapIcon  from "../assets/icons/treasure-map.png" 
import quizIcon  from "../assets/icons/quiz.png" 
import cinemaIcon  from "../assets/icons/cinema.png" 
import travelIcon  from "../assets/icons/travel.png" 
import dishIcon  from "../assets/icons/dish.png" 

 const Projects = [
    {
      img: pizza,
      title: "Fast Pizza",
      techlist: "React, Redux, React Router",
      href: "https://fast-pizza-zyd.netlify.app/" ,
      icon: pizzaIcon
    },

    {
      img: tour,
      title: "World Tour",
      techlist: "React, Context API, Node.js, MongoDB, JWT, bcrypt",
      href: "https://worldtour-zyd.netlify.app/" ,
      icon: mapIcon
    },

    {
      img: quiz,
      title: "React Quiz",
      techlist: "React, useReducer, Hooks",
      href: "https://reactquiz-zyd.netlify.app/" ,
      icon: quizIcon
    },

    {
      img: movie,
      title: "Movie Search",
      techlist: "React, Custom Hooks, useEffect",
      href: "https://moviesearch-zyd.netlify.app/",
      icon: cinemaIcon 
    },

    {
      img: trip,
      title: "Far Away",
      techlist: "React, useState, Hooks",
      href: "https://topacklist-zyd.netlify.app/",
      icon: travelIcon 
    },

    {
      img: food,
      title: "OmniFood",
      techlist: ["JS, Html, Css"],
      href: "https://omnifood-v2-zyd.netlify.app/" ,
      icon: dishIcon
    }
]


export default Projects