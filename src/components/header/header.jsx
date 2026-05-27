import Menu from "./menu.jsx";

const Header = () => {
    return (
        <header className={'rounded-t-3xl bg-gray-700/60'}>
            <Menu />
            <h1 className={'text-center text-4xl py-6'}>Luke Skywalker</h1>
        </header>
    );
};

export default Header;