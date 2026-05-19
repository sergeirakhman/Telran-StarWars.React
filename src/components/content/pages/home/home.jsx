import React from 'react';
import Hero from "./hero.jsx";
import DreamTeam from "./dreamTeam.jsx";
import OpeningCrawl from "./openingCrawl.jsx";

const Home = () => {
    return (
        <main className={'clearfix'}>
            <Hero></Hero>
            <DreamTeam></DreamTeam>
            <OpeningCrawl></OpeningCrawl>
        </main>
    );
};

export default Home;