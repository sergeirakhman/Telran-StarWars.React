import React, {useEffect} from 'react';
import {baseApiUrl} from "../../../../utils/constants.js";

const AboutMe = () => {
    const [aboutMeInfo, setAboutMeInfo] = React.useState();

    useEffect(() => {
        const fetchAboutMe = async () => {
            const response = await fetch(`${baseApiUrl}/v1/peoples/1`);
            const data = await response.json();
            setAboutMeInfo(data);
        }

        fetchAboutMe()
    })
    if (aboutMeInfo)
    return (
        <div>
            <p>Gender: {aboutMeInfo.gender}</p>
            <p>Skin color: {aboutMeInfo.skin_color}</p>
            <p>Hair color: {aboutMeInfo.hair_color}</p>
            <p>Height: {aboutMeInfo.height}</p>
            <p>Eye color: {aboutMeInfo.eye_color}</p>
            <p>Mass: {aboutMeInfo.mass}</p>
            <p>Birth year: {aboutMeInfo.birth_year},</p>
        </div>
    );
    else return (
        <div className={'spinner spinner-border'}></div>
    );
};

export default AboutMe;