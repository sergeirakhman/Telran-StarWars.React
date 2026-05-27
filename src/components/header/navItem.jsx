import {useContext} from 'react';
import {StarWarsContext} from "../../utils/context.js";

const NavItem = ({itemTitle}) => {

    const {changePage} = useContext(StarWarsContext);

    return (
        <div onClick={() => changePage(itemTitle)} className="bg-danger rounded-md px-3 cursor-pointer text-center hover:bg-red-500 hover:text-white">
            {itemTitle}
        </div>
    );
};

export default NavItem;