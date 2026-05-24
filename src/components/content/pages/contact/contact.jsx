import React, {useEffect} from 'react';
import {baseApiUrl, daysLimit} from "../../../../utils/constants.js";

const Contact = () => {
    const [planets, setPlanets] = React.useState(() => {
        const storage = JSON.parse(localStorage.getItem("planets"));

        if (storage && Date.now() - storage.dateStamp < daysLimit)
            return storage.payload;
    });

    useEffect(() => {
        const fetchData = async () => {

            if (!planets) {
                const response = await fetch(`${baseApiUrl}/v1/planets`);
                const data = await response.json();
                const planetNames = data.map(item => item.name);

                setPlanets(planetNames);
                localStorage.setItem("planets", JSON.stringify({
                    payload: planetNames,
                    dateStamp: Date.now()
                }));
            }
        };

        if (!planets) fetchData()
    },  []);

    if (planets)
    return (
        <div className={'row mb-3'}>
            <div className={'col-sm-6'}>
                <div className="card">
                    <div className="card-body">
                        <form>
                            <div className="mb-3">
                                <label htmlFor="firstName" className="form-label">First Name</label>
                                <input type="text" className="form-control" id="firstName"
                                       placeholder="Your first name..." />
                            </div>
                            <div className="mb-3">
                                <label htmlFor="lastName" className="form-label">Last Name</label>
                                <input type="text" className="form-control" id="lastName"
                                       placeholder="Your last name..."/>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="planet" className="form-label">Planet</label>
                                <select id="planet" name="planet" className={'form-select'} defaultValue={"default"}>
                                    <option value={"default"} disabled>Choose planet...</option>
                                    {
                                        planets.map(item => {
                                            return <option key={item} value={item}>{item}</option>
                                        })
                                    }
                                </select>
                            </div>
                            <div className="mb-3">
                                <label htmlFor="subject" className="form-label">Subject</label>
                                <textarea className={"form-control"} id="subject" placeholder="Write something.."/>
                            </div>
                            <button type="submit" className="btn btn-primary">Submit</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
    else return (
        <div className={'spinner spinner-border'}></div>
    );
};

export default Contact;