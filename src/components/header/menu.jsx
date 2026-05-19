import React from 'react';
import {navItems} from "../../utils/constants.js";
import NavItem from "./navItem.jsx";

const Menu = ({changePage}) => {
    return (
        <nav className="fixed-top mt-3 ms-4">
            <ul className="nav">
                {navItems.map(item => <NavItem itemTitle={item} changePage={changePage} key={item} />)}
            </ul>
        </nav>
    );
};

export default Menu;