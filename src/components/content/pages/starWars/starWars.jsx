import React, {useEffect} from 'react';
import {starWarsInfo} from "../../../../utils/constants.js";

const StarWars = () => {
        return (
        <p className={'far-galaxy fs-1 lh-2'}>{starWarsInfo}</p>
    );
};

export default StarWars;