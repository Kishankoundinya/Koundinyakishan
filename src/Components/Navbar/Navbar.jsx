import React, { useEffect, useState } from 'react'
<<<<<<< HEAD
import { NavLink, Link } from 'react-router-dom'
import { FiHome, FiUser, FiCode, FiFolder, FiBookOpen, FiMail } from 'react-icons/fi';
import dragonIcon from '../../assets/icon.svg';

const menuItems = [
    { to: "/", label: "Home", Icon: FiHome },
    { to: "/about", label: "About", Icon: FiUser },
    { to: "/skills", label: "Skills", Icon: FiCode },
    { to: "/projects", label: "Projects", Icon: FiFolder },
    { to: "/education", label: "Education", Icon: FiBookOpen },
    { to: "/contact", label: "Contact", Icon: FiMail }
];

const TabIcon = () => (
    <span
        aria-hidden='true'
        className='inline-block w-6 h-6 shrink-0 bg-current drop-shadow-[0_0_6px_rgba(91,192,215,0.55)]'
        style={{
            WebkitMaskImage: `url("${dragonIcon}")`,
            maskImage: `url("${dragonIcon}")`,
            WebkitMaskSize: 'contain',
            maskSize: 'contain',
            WebkitMaskRepeat: 'no-repeat',
            maskRepeat: 'no-repeat',
            WebkitMaskPosition: 'center',
            maskPosition: 'center',
        }}
    />
);

const Navbar = () => {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 30);
        };
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <>
            {/* Top bar (logo on left, desktop nav links on right) */}
            <nav className={`fixed top-0 left-0 right-0 w-full z-50 transition duration-300 px-5 sm:px-8 lg:px-16 xl:px-24 ${isScrolled ? "bg-nav backdrop-blur-md shadow-md border-b border-line/40" : "bg-transparent"}`}>
                <div className='max-w-7xl mx-auto text-primary py-5 flex justify-between items-center'>
                    <Link
                        to="/"
                        className='text-lg sm:text-xl font-semibold cursor-pointer whitespace-nowrap'
                    >
                        <span className='text-accent'>&lt;</span>
                        <span className='text-primary'>Kishan</span>
                        <span className='text-accent'>/</span>
                        <span className='text-primary'>Koundinya</span>
                        <span className='text-accent'>&gt;</span>
                    </Link>

                    <ul className='hidden md:flex items-center space-x-7 text-secondary'>
                        {menuItems.map((item) => (
                            <li key={item.to}>
                                <NavLink
                                    to={item.to}
                                    end={item.to === '/'}
                                    className={({ isActive }) =>
                                        `inline-flex items-center gap-1.5 transition-colors hover:text-accent ${isActive ? "text-accent font-semibold" : "text-secondary"}`
                                    }
                                >
                                    {({ isActive }) => (
                                        <>
                                            {isActive && <TabIcon />}
                                            <span>{item.label}</span>
                                        </>
                                    )}
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            </nav>

            {/* Mobile bottom app-style dock */}
            <nav
                aria-label='Mobile navigation'
                className='md:hidden fixed bottom-3 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-1.25rem)] max-w-md glass-card border rounded-2xl px-1.5 py-2 shadow-[0_8px_32px_rgba(0,0,0,0.65)]'
            >
                <ul className='grid grid-cols-6 items-center gap-0.5'>
                    {menuItems.map(({ to, label, Icon }) => (
                        <li key={to} className='flex justify-center'>
                            <NavLink
                                to={to}
                                end={to === '/'}
                                aria-label={label}
                                className={({ isActive }) =>
                                    `flex flex-col items-center justify-center w-full py-1.5 px-1 rounded-xl transition-all duration-200 ${
                                        isActive
                                            ? 'text-accent bg-accent/15 ring-1 ring-accent/40 shadow-[0_0_12px_rgba(91,192,215,0.35)]'
                                            : 'text-secondary hover:text-accent'
                                    }`
                                }
                            >
                                <Icon size={18} />
                                <span className='mt-0.5 text-[10px] leading-none font-medium tracking-wide'>
                                    {label}
                                </span>
                            </NavLink>
                        </li>
                    ))}
                </ul>
            </nav>
        </>
=======
import { FiMenu, FiX, FiSun, FiMoon } from 'react-icons/fi';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");
    const [theme, setTheme] = useState(() => {
        if (typeof window !== 'undefined') {
            return localStorage.getItem('theme') || 'dark';
        }
        return 'dark';
    });

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        document.documentElement.classList.toggle('light', theme === 'light');
        localStorage.setItem('theme', theme);
    }, [theme]);

    const toggleTheme = () => {
        setTheme(theme === 'light' ? 'dark' : 'light');
    };

    const handleMenuItemClick = (sectionId) => {
        setActiveSection(sectionId);
        setIsOpen(false);
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ 
                behavior: 'smooth',
                block: 'start'
            });
        }
    };

    const menuItems = [
        { id: "about", label: "About" },
        { id: "skill", label: "Skills" },
        { id: "Project", label: "Projects" },
        { id: "Education", label: "Education" },
        { id: "Contact", label: "Contact" }
    ];

    return (
        <nav className={`fixed top-0 w-full z-50 transition duration-300 px-[6vw] md:px-[7vw] lg:px-[20vw] ${isScrolled ? "bg-nav backdrop-blur-md shadow-md" : "bg-transparent"
            }`}>
            <div className='text-primary py-5 flex justify-between items-center'>
                <div className='text-lg font-semibold cursor-pointer'>
                    <span className='text-accent'>&lt;</span>
                    <span className='text-primary'>Kishan</span>
                    <span className='text-accent'>/</span>
                    <span className='text-primary'>Koundinya</span>
                    <span className='text-accent'>&gt;</span>
                </div>
                <ul className='hidden md:flex space-x-8 text-secondary'>
                    {menuItems.map((item) => (
                        <li key={item.id} className={`cursor-pointer hover:text-accent ${activeSection === item.id ? "text-accent" : ""
                            }`}>
                            <button onClick={() => handleMenuItemClick(item.id)}>{item.label}</button>
                        </li>
                    ))}
                </ul>
                <div className='hidden md:flex space-x-4 items-center'>
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className='text-secondary hover:text-accent transition-colors cursor-pointer'
                    >
                        {theme === 'light' ? <FiMoon size={22} /> : <FiSun size={22} />}
                    </button>
                </div>
                <div className='md:hidden flex items-center space-x-3'>
                    <button
                        onClick={toggleTheme}
                        aria-label="Toggle theme"
                        className='text-accent cursor-pointer'
                    >
                        {theme === 'light' ? <FiMoon size={24} /> : <FiSun size={24} />}
                    </button>
                    {
                        isOpen ? (
                            <FiX className='text-3xl text-accent cursor-pointer '
                                onClick={() => setIsOpen(false)} />
                        ) : (
                            <FiMenu className='text-3xl text-accent cursor-pointer '
                                onClick={() => setIsOpen(true)} />
                        )
                    }
                </div>
            </div>
            {
                isOpen && (
                    <div className='absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-base/80 backdrop-filter backdrop-blur-lg z-50 rounded-lg shadow-lg border border-line'>
                        <ul className='flex flex-col items-center space-y-4 py-4 text-secondary'>
                            {menuItems.map((item) => (
                                <li key={item.id} className={`cursor-pointer hover:text-accent ${activeSection === item.id ? "text-accent" : ""
                                    }`}>
                                    <button onClick={() => handleMenuItemClick(item.id)}>{item.label}</button>
                                </li>
                            ))}
                            <div className='flex space-x-4'>
                                <button
                                    onClick={toggleTheme}
                                    aria-label="Toggle theme"
                                    className='text-secondary hover:text-accent transition-colors cursor-pointer'
                                >
                                    {theme === 'light' ? <FiMoon size={24} /> : <FiSun size={24} />}
                                </button>
                            </div>
                        </ul>
                    </div>
                )
            }
        </nav>
>>>>>>> origin/main
    )
}

export default Navbar;
