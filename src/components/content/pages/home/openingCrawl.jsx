import React, {useEffect} from 'react';
import {baseApiUrl} from "../../../../utils/constants.js";

const OpeningCrawl = () => {
    const [openingCrawl, setOpeningCrawl] = React.useState();

    useEffect(() => {
        const episode = Math.floor(Math.random() * 6 + 1);
        fetch(`${baseApiUrl}/v1/films/${episode}`)
            .then(res => res.json())
            .then(data => setOpeningCrawl(data.opening_crawl))
            .catch(() => setOpeningCrawl("Error loading"));
    }, [])

    if (openingCrawl)
    return (
        <p className={'text-justify text-3xl tracking-widest leading-normal'}>{openingCrawl}</p>
    );
    else return (
        <div className={'spinner spinner-border'}></div>
    );
};

export default OpeningCrawl;