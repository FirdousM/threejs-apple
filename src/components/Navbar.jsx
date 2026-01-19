import { navLinks } from "../constants";


const Navbar = () => {
    return (
        <header>
            <nav>
                <img src="/logo.svg" alt="Apple Logo" />
                <ul>
                    {navLinks.map((item, index) => (
                        <li key={index}>
                            <a className="text-white" href={`/${item.label.toLowerCase()}`}>{item.label}</a>
                        </li>
                    ))}
                </ul>
                <div className="flex-center gap-3">
                    <button >
                        <img src="/search.svg" alt="Search" />
                    </button>
                    <button>
                        <img src="/cart.svg" alt="Cart" />
                    </button>
                </div>
            </nav>
        </header>
    );
};

export default Navbar;
