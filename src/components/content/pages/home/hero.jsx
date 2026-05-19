import React from 'react';
import Luk from "../../../../assets/images/main.jpg";

const Hero = () => {
    return (
        <section className="float-start w-25 me-2">
            <img src={Luk} alt="Luke Skywalker" className={'w-100'}/>
        </section>
    );
};

export default Hero;