import {useContext} from 'react';
import StarWars from "./pages/starWars/starWars.jsx";
import AboutMe from "./pages/aboutMe/aboutMe.jsx";
import {navItems} from "../../utils/constants.js";
import Home from "./pages/home/home.jsx";
import Contact from "./pages/contact/contact.jsx";
import {StarWarsContext} from "../../utils/context.js";

const Content = () => {
    const {page} = useContext(StarWarsContext);
    switch (page) {
        case navItems[1]:
            return (<AboutMe />);
        case navItems[2]:
            return (<StarWars />);
        case navItems[3]:
            return (<Contact />);
        default:
            return (<Home />);
    }
};

export default Content;