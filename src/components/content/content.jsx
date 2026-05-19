import React from 'react';
import DreamTeam from "./pages/home/dreamTeam.jsx";
import StarWars from "./pages/starWars/starWars.jsx";
import Hero from "./pages/home/hero.jsx";
import AboutMe from "./pages/aboutMe/aboutMe.jsx";
import {navItems} from "../../utils/constants.js";
import Home from "./pages/home/home.jsx";
import Contact from "./pages/contact/contact.jsx";

const Content = ({page}) => {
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