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
    });

    if (planets)
    return (
        <div className={'row mb-3'}>
            <div className={'col-sm-6'}>
                <div className="card">
                    <div className="card-body">
                        <form>
                            <div className={'space-y-12'}>
                                <div className={'border-b border-main/10 pb-12'}>
                                    <h2 className={'text-base/7 text-main'}>Contact</h2>
                                </div>
                            </div>
                            <div className={'mt-10 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-6'}>
                                <div className="sm:col-span-4">
                                    <label htmlFor="firstName"
                                           className="block text-sm/6">First Name</label>
                                    <div className="mt-2">
                                        <div
                                            className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
                                            <input type="text"
                                                   className={'block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/'}
                                                   id="firstName"
                                                   placeholder="Your first name..."/>
                                        </div>
                                    </div>
                                </div>
                                <div className="sm:col-span-4">
                                    <label htmlFor="lastName"
                                           className="block text-sm/6">Last Name</label>
                                    <div className="mt-2">
                                        <div
                                            className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
                                            <input type="text"
                                                   className={'block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/'}
                                                   id="lastName"
                                                   placeholder="Your last name..."/>
                                        </div>
                                    </div>
                                </div>
                                <div className="col-span-full">
                                    <label htmlFor="planet"
                                           className="block text-sm/6">Planet</label>
                                    <div className="mt-2">
                                        <div
                                            className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
                                            <select id="planet" name="planet"
                                                    className={'col-start-1 row-start-1 w-full appearance-none rounded-md bg-white py-1.5 pr-8 pl-3 text-base text-gray-900 outline-1 -outline-offset-1 outline-gray-300 focus:outline-2 focus:-outline-offset-2 focus:outline-indigo-600 sm:text-sm/6'}
                                                    defaultValue={"default"}>
                                                <option value={"default"} disabled>Choose planet...</option>
                                                {
                                                    planets.map(item => {
                                                        return <option key={item} value={item}>{item}</option>
                                                    })
                                                }
                                            </select>
                                        </div>
                                    </div>
                                </div>
                                <div className={'col-span-full'}>
                                    <label htmlFor="lastName"
                                           className="block text-sm/6">Subject</label>
                                    <div className="mt-2">
                                        <div
                                            className="flex items-center rounded-md bg-white pl-3 outline-1 -outline-offset-1 outline-gray-300 focus-within:outline-2 focus-within:-outline-offset-2 focus-within:outline-indigo-600">
                                            <textarea
                                                className={'block min-w-0 grow bg-white py-1.5 pr-3 pl-1 text-gray-900 placeholder:text-gray-400 focus:outline-none sm:text-sm/'}
                                                id="subject"
                                                placeholder="Write something..."/>
                                        </div>
                                    </div>
                                </div>
                                <button type="button"
                                        className="rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-xs inset-ring inset-ring-gray-300 hover:bg-gray-50">Submit
                                </button>
                            </div>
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