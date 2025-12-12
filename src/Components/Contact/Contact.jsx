import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css'; // Don't forget this import!

const Contact = () => {
    const form = useRef();
    const [isSent, setIsSent] = useState(false); // Add state if needed

    const sendEmail = (e) => {
        e.preventDefault();
             console.log("Form submitted!");
        // Optional: Add loading state or disable button
        const submitBtn = e.target.querySelector('button[type="submit"]');
        const originalText = submitBtn.textContent;
        submitBtn.textContent = "Sending...";
        submitBtn.disabled = true;

        emailjs
            .sendForm(
                "service_ioxk07k",
                "template_9vbexh9",
                form.current,
                "SKNHv386PnFUvRaQH"
            )
            .then(
                () => {
                    setIsSent(true);
                    form.current.reset();
                    
                    // Use the imported toast function
                    toast.success("Message sent successfully!", {
                        position: "top-right",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        theme: "dark",
                    });
                    
                    // Reset button state
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                },
                (error) => {
                    console.error("Error sending message:", error);
                    
                    // Use the imported toast function
                    toast.error("Failed to send message. Please try again.", {
                        position: "top-right",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        theme: "dark",
                    });
                    
                    // Reset button state on error
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                }
            )
            .catch((error) => {
                console.error("Unexpected error:", error);
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            });
    };

    return (
        <section
            id='Contact'
            className='flex flex-col items-center justify-center py-24 px-[24vw] md:px-[7vw] lg:px-[20vw]'
        >
            <ToastContainer />
            <div className="text-center mb-16">
                <h2 className="text-3xl sm:text-4xl font-bold text-white">CONTACT</h2>
                <div className="w-22 sm:w-32 h-1 bg-purple-500 mx-auto mt-4"></div>
                <p className="text-gray-400 mt-4 text-lg font-semibold"></p>
            </div>
            <div className='mt-8 w-full max-w-md bg-[#0d081f] p-6 rounded-lg shadow-lg border border-gray-700'>
                <h3 className='text-xl font-semibold text-white text-center'>Connect with me</h3>
                <form ref={form} onSubmit={sendEmail} className="mt-4 flex flex-col space-y-4">
                    <input
                        type="email"
                        name="user_email"
                        placeholder="Your Email"
                        required
                        className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
                    />
                    <input
                        type="text"
                        name="user_name"
                        placeholder="Your Name"
                        required
                        className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
                    />
                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        required
                        className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
                    />
                    <textarea
                        name="message"
                        placeholder="Message"
                        rows="4"
                        required
                        className="w-full p-3 rounded-md bg-[#131025] text-white border border-gray-600 focus:outline-none focus:border-purple-500"
                    />

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-600 to-pink-500 py-3 text-white font-semibold rounded-md hover:opacity-90 transition disabled:opacity-50"
                    >
                        Send
                    </button>
                </form>
            </div>
        </section>
    )
}

export default Contact;