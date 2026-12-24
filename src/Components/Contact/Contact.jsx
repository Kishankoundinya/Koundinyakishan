import React, { useRef } from 'react';
import emailjs from '@emailjs/browser';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import Reveal from '../Reveal/Reveal';

const Contact = () => {
    const form = useRef();

    const sendEmail = (e) => {
        e.preventDefault();
             console.log("Form submitted!");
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
                    form.current.reset();
                    
                    toast.success("Message sent successfully!", {
                        position: "top-right",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        theme: "dark",
                    });
                    
                    submitBtn.textContent = originalText;
                    submitBtn.disabled = false;
                },
                (error) => {
                    console.error("Error sending message:", error);
                    
                    toast.error("Failed to send message. Please try again.", {
                        position: "top-right",
                        autoClose: 3000,
                        hideProgressBar: false,
                        closeOnClick: true,
                        pauseOnHover: true,
                        draggable: true,
                        theme: "dark",
                    });
                    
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
            className='flex-1 min-h-screen flex flex-col items-center justify-center pt-28 pb-28 md:pb-16 px-5 sm:px-8'
        >
            <ToastContainer />
            <Reveal className="text-center mb-8">
                <h2 className="text-3xl sm:text-4xl font-bold text-primary">CONTACT</h2>
                <div className="w-22 sm:w-32 h-1 bg-accent mx-auto mt-3"></div>
            </Reveal>
            <Reveal delay={150} className='w-full max-w-md glass-card p-6 rounded-xl shadow-2xl border'>
                <h3 className='text-xl font-semibold text-primary text-center'>Connect with me</h3>
                <form ref={form} onSubmit={sendEmail} className="mt-4 flex flex-col space-y-4">
                    <input
                        type="email"
                        name="user_email"
                        placeholder="Your Email"
                        required
                        className="w-full p-3 rounded-md bg-input/60 backdrop-blur-sm text-primary border border-line/80 focus:outline-none focus:border-accent"
                    />
                    <input
                        type="text"
                        name="user_name"
                        placeholder="Your Name"
                        required
                        className="w-full p-3 rounded-md bg-input/60 backdrop-blur-sm text-primary border border-line/80 focus:outline-none focus:border-accent"
                    />
                    <input
                        type="text"
                        name="subject"
                        placeholder="Subject"
                        required
                        className="w-full p-3 rounded-md bg-input/60 backdrop-blur-sm text-primary border border-line/80 focus:outline-none focus:border-accent"
                    />
                    <textarea
                        name="message"
                        placeholder="Message"
                        rows="4"
                        required
                        className="w-full p-3 rounded-md bg-input/60 backdrop-blur-sm text-primary border border-line/80 focus:outline-none focus:border-accent"
                    />

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-accent to-accent2 py-3 text-white font-semibold rounded-md hover:opacity-90 transition disabled:opacity-50"
                    >
                        Send
                    </button>
                </form>
            </Reveal>
        </section>
    )
}

export default Contact;
