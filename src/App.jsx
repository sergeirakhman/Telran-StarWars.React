import React from 'react'
import './App.css'
import Header from "./components/header/header.jsx";
import Content from "./components/content/content.jsx";
import Footer from "./components/footer/footer.jsx";
import {navItems} from "./utils/constants.js";
import {StarWarsContext} from "./utils/context.js";

function App() {
    const [page, setPage] = React.useState(navItems[0]);
    return (
        <div className={'mx-2'}>
            <StarWarsContext value={{page, changePage: setPage}}>
                <Header />
                <Content />
                <Footer />
            </StarWarsContext>
        </div>
    )
}

export default App
