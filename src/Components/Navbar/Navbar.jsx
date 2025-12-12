import React, { useEffect, useState } from 'react'
import { FiMenu, FiX } from 'react-icons/fi';
import { FaGithub, FaLinkedin } from 'react-icons/fa';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState("");

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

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
        <nav className={`fixed top-0 w-full z-50 transition duration-300 px-[7vw] md:px-[7vw] lg:px-[20vw] ${isScrolled ? "bg-[#363636]   shadow-md" : "bg-transparent"
            }`}>
            <div className='text-white py-5 flex justify-between items-center'>
                <div className='text-lg font-semibold cursor-pointer'>
                    <span className='text-[#8245ec]'>&lt;</span>
                    <span className='text-white'>Kishan</span>
                    <span className='text-[#8245ec]'>/</span>
                    <span className='text-white'>Koundinya</span>
                    <span className='text-[#8245ec]'>&gt;</span>
                </div>
                <ul className='hidden md:flex space-x-8 text-gray-300'>
                    {menuItems.map((item) => (
                        <li key={item.id} className={`cursor-pointer hover:text-[#8245ec] ${activeSection === item.id ? "text-[#8245ec]" : ""
                            }`}>
                            <button onClick={() => handleMenuItemClick(item.id)}>{item.label}</button>
                        </li>
                    ))}
                </ul>
                <div className='hidden md:flex space-x-4'>
                    <a href="https://github.com/Kishankoundinya"
                        target='_blank '
                        rel='noopener noreferrer'
                        className='text-gray-300 hover:text-[#8245ec]'
                    >
                        <FaGithub size={24} />
                    </a>
                    <a href="https://www.linkedin.com/in/kishan-koundinya?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                        target='_blank '
                        rel='noopener noreferrer'
                        className='text-gray-300 hover:text-[#8245ec]'
                    >
                        <FaLinkedin size={24} />
                    </a>
                </div>
                <div className='md:hidden'>
                    {
                        isOpen ? (
                            <FiX className='text-3xl text-[#8245ec] cursor-pointer '
                                onClick={() => setIsOpen(false)} />
                        ) : (
                            <FiMenu className='text-3xl text-[#8245ec] cursor-pointer '
                                onClick={() => setIsOpen(true)} />
                        )
                    }
                </div>
            </div>
            {
                isOpen && (
                    <div className='absolute top-16 left-1/2 transform -translate-x-1/2 w-4/5 bg-[#08071171] bg-opacity-500 backdrop-filter backdrop-blur-lg z-50 rounded-lg shadow-lg'>
                        <ul className='flex flex-col items-center space-y-4 py-4 text-gray-300'>
                            {menuItems.map((item) => (
                                <li key={item.id} className={`cursor-pointer hover:text-[#8245ec] ${activeSection === item.id ? "text-[#8245ec]" : ""
                                    }`}>
                                    <button onClick={() => handleMenuItemClick(item.id)}>{item.label}</button>
                                </li>
                            ))}
                            <div className='flex space-x-4'>
                                <a href="https://github.com/Kishankoundinya"
                                    target='_blank '
                                    rel='noopener noreferrer'
                                    className='text-gray-300 hover:text-white'
                                >
                                    <FaGithub size={24} />
                                </a>
                                <a href="https://www.linkedin.com/in/kishan-koundinya?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app"
                                    target='_blank '
                                    rel='noopener noreferrer'
                                    className='text-gray-300 hover:text-white'
                                >
                                    <FaLinkedin size={24} />
                                </a>
                            </div>
                        </ul>
                    </div>
                )
            }
        </nav>
    )
}

export default Navbar;