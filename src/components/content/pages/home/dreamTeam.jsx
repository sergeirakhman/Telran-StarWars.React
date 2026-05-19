import React from 'react';
import {friendsImages} from "../../../../utils/images.js";

const DreamTeam = () => {
    return (
        <section className={'float-end w-50 row border border-warning rounded-bottom-5 ms-1 me-0'}>
            <h2 className="text-center">Dream team</h2>
            {
                friendsImages.map((img, index) =>
                    index !== 6 && index !== 8
                        ? <img  key={index} src={img} alt="img" className={'col-sm-4 p-1'}/>
                        : index === 6
                            ? <img  key={index} src={img} alt="img" className={'col-sm-4 p-1 rounded-bottom-left'}/>
                            : <img  key={index} src={img} alt="img" className={'col-sm-4 p-1 rounded-bottom-right'}/>
                )
            }

        </section>
    );
};

export default DreamTeam;