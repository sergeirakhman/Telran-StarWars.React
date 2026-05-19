import React, { useState } from 'react'
import 'bootstrap/dist/css/bootstrap.min.css'
import './App.css'
import Header from "./components/header/header.jsx";
import Content from "./components/content/content.jsx";
import Footer from "./components/footer/footer.jsx";
import {navItems} from "./utils/constants.js";

function App() {
    const [currentPage, setCurrentPage] = React.useState(navItems[0]);
    return (
        <div className={'container-fluid'}>
            <Header changePage={setCurrentPage} />
            <Content page={currentPage} />
            <Footer />
        </div>
    )
}

export default App
