import {navItems} from "../../utils/constants.js";
import NavItem from "./navItem.jsx";

const Menu = () => {
    return (
        <nav className="fixed top-2 left-12 flex gap-3">
            {navItems.map(item => <NavItem itemTitle={item} key={item} />)}
        </nav>
    );
};

export default Menu;