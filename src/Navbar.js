import {Link} from 'react-router-dom';
import {useLocation} from 'react-router-dom';
const style = {
    button: 'px-4 py-2 mx-0.5 bg-indigo-400 text-white rounded-full hover:bg-amber-400 shadow-md transition-colors',
    color: 'white',};

function Navbar() {
      const location = useLocation();

  const isAbout = location.pathname === "/about";
    return ( 
        <nav className={`fixed top-0 w-full transition-all duration-300 ${isAbout ? "bg-indigo/30 hover:bg-indigo-900/80" : "bg-indigo-900 "}  flex items-center justify-between py-4 px-4`}>
            <h1 className={isAbout ? "" : "text-2xl font-bold text-white"}>{isAbout ? "" : "multipage web or whatever"}</h1>
            <ul className='flex gap-4'>
                <li><Link to="/" className={style.button}>Home</Link></li>
                <li><Link to="/about" className={style.button}>About</Link></li>
                <li><Link to="/contact" className={style.button}>Contact</Link></li>
            </ul>
        </nav>
    );
}
export default Navbar;
