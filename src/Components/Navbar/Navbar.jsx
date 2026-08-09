import React, { useEffect, useState } from 'react'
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
    )
}

export default Navbar;
