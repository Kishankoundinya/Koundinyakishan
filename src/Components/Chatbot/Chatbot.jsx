import React, { useEffect, useRef, useState } from 'react'
import { FiMessageSquare, FiX, FiSend } from 'react-icons/fi'
import { projects, SkillsInfo, EducationInfo } from '../../constants'

const getResponse = (message) => {
    const text = message.toLowerCase();

    if (/^(hi|hello|hey|namaste|hola|hii+|yo|good (morning|afternoon|evening))\b/.test(text)) {
        return "Hello! I'm Kishan's virtual assistant. Ask me about his skills, projects, education, or how to contact him.";
    }

    if (/(how are you|how r u|hows it going|how's it going)/.test(text)) {
        return "I'm just a bot, but I'm doing great! Thanks for asking. 😊 What would you like to know about Kishan?";
    }

    if (/(thank|thanks|thx|appreciate)/.test(text)) {
        return "You're welcome! Feel free to ask me anything else about Kishan.";
    }

    if (/(bye|goodbye|see you|talk to you later)/.test(text)) {
        return "Goodbye! It was nice chatting with you. Feel free to come back anytime.";
    }

    if (/(who are you|your name|about you|introduce|tell me about (yourself|you))/.test(text)) {
        return "I'm Kishan Koundinya, a full-stack developer and ML engineer focused on building fast, scalable, and intelligent digital experiences. I enjoy building web applications, designing backend systems, and creating ML solutions that solve real problems.";
    }

    if (/(what can you do|how (do )?you work|help me|what do you (know|do))/.test(text)) {
        return "I can answer questions about Kishan's skills, projects, education, and how to reach him. Try asking things like \"What are your skills?\" or \"Tell me about your projects\".";
    }

<<<<<<< HEAD
    if (/(skill|technology|tech stack|stack|language|tools|frontend|backend|database|programming|\bai\b|\bml\b|machine learning|langchain|langgraph|rag|chromadb|transformers|gemini|opencv)/.test(text)) {
=======
    if (/(skill|technology|tech stack|stack|language|tools|frontend|backend|database|programming)/.test(text)) {
>>>>>>> origin/main
        const grouped = SkillsInfo.map((cat) => `${cat.title}: ${cat.skills.map((s) => s.name).join(", ")}`).join("\n");
        return `Here are Kishan's skills:\n${grouped}`;
    }

    if (/(project|built|build|portfolio work|what.*make|what.*develop)/.test(text)) {
        return projects
            .map((p) => `• ${p.title} (${p.tags.slice(0, 4).join(", ")})`)
            .join("\n") + "\n\nYou can see the details in the Projects section above.";
    }

    if (/(education|study|college|university|school|degree|qualification)/.test(text)) {
        return EducationInfo
            .map((e) => `• ${e.degree} — ${e.school} (${e.date}, ${e.grade})`)
            .join("\n");
    }

    if (/(cv|resume|curriculum)/.test(text)) {
        return "You can download Kishan's CV here: https://drive.google.com/file/d/19xkLvLNvIAJcdIrJLivmyIhSAGxZlqUh/view";
    }

    if (/(github|git hub|code source|repository)/.test(text)) {
        return "Kishan's GitHub: https://github.com/Kishankoundinya — you'll find all his project code there.";
    }

    if (/(linkedin|linked in)/.test(text)) {
        return "Kishan's LinkedIn: https://www.linkedin.com/in/kishan-koundinya";
    }

    if (/(contact|email|reach|message|connect|get in touch)/.test(text)) {
        return "You can reach out using the Contact form at the bottom of the page — Kishan usually replies quickly!";
    }

    if (/(location|where.*(from|live)|city|based)/.test(text)) {
        return "Kishan is based in Kanpur, India, and is currently pursuing his B.Tech in Computer Science at CSJM University.";
    }

    return "I don't have much info on this topic. Please contact us for more information.";
};

const Chatbot = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, from: "bot", text: "Hi there! 👋 I'm Kishan's assistant. Ask me anything about him — skills, projects, education, or contact info." },
    ]);
    const [input, setInput] = useState("");
    const [isTyping, setIsTyping] = useState(false);
    const messagesEndRef = useRef(null);
    const idRef = useRef(2);

    useEffect(() => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, [messages, isTyping]);

    const handleSend = (e) => {
        e.preventDefault();
        const trimmed = input.trim();
        if (!trimmed) return;

        const userMessage = { id: idRef.current++, from: "user", text: trimmed };
        setMessages((prev) => [...prev, userMessage]);
        setInput("");
        setIsTyping(true);

        setTimeout(() => {
            const botMessage = { id: idRef.current++, from: "bot", text: getResponse(trimmed) };
            setMessages((prev) => [...prev, botMessage]);
            setIsTyping(false);
        }, 800);
    };

    const handleSuggestion = (text) => {
        const userMessage = { id: idRef.current++, from: "user", text };
        setMessages((prev) => [...prev, userMessage]);
        setIsTyping(true);

        setTimeout(() => {
            const botMessage = { id: idRef.current++, from: "bot", text: getResponse(text) };
            setMessages((prev) => [...prev, botMessage]);
            setIsTyping(false);
        }, 800);
    };

    const suggestions = ["What are your skills?", "Your projects", "Education", "Contact me"];

    return (
        <>
<<<<<<< HEAD
            {/* Chat Window (below button on mobile, above button on desktop) */}
            {isOpen && (
                <div className="fixed top-16 right-3.5 md:top-auto md:bottom-24 md:right-6 z-[70] w-[calc(100vw-1.75rem)] max-w-sm bg-card border border-line rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[68vh] md:h-[70vh] max-h-[560px]">
=======
            {/* Chat Window */}
            {isOpen && (
                <div className="fixed bottom-24 right-4 sm:right-6 z-[70] w-[calc(100vw-2rem)] max-w-sm bg-card border border-line rounded-2xl shadow-2xl overflow-hidden flex flex-col h-[70vh] max-h-[560px]">
>>>>>>> origin/main
                    {/* Header */}
                    <div className="flex items-center gap-3 px-4 py-3 bg-gradient-to-r from-accent to-accent2 text-white">
                        <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center text-xl font-bold">
                            K
                        </div>
                        <div className="flex-1">
                            <p className="font-bold leading-tight">Kishan Assistant</p>
                            <p className="text-xs text-white/80 flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-green-400 inline-block"></span>
                                Online
                            </p>
                        </div>
                        <button
                            onClick={() => setIsOpen(false)}
                            aria-label="Close chat"
                            className="text-white hover:text-black/70 transition-colors cursor-pointer"
                        >
                            <FiX size={22} />
                        </button>
                    </div>

                    {/* Messages */}
<<<<<<< HEAD
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-page/40">
=======
                    <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-base/40">
>>>>>>> origin/main
                        {messages.map((msg) => (
                            <div
                                key={msg.id}
                                className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm leading-relaxed whitespace-pre-line ${
                                    msg.from === "user"
                                        ? "ml-auto bg-accent text-white rounded-br-sm"
                                        : "mr-auto bg-soft text-primary border border-line rounded-bl-sm"
                                }`}
                            >
                                {msg.text}
                            </div>
                        ))}
                        {isTyping && (
                            <div className="mr-auto bg-soft text-primary border border-line rounded-2xl rounded-bl-sm px-4 py-3 w-fit">
                                <div className="flex gap-1.5">
                                    <span className="w-2 h-2 rounded-full bg-accent animate-bounce"></span>
                                    <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:150ms]"></span>
                                    <span className="w-2 h-2 rounded-full bg-accent animate-bounce [animation-delay:300ms]"></span>
                                </div>
                            </div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    {/* Suggestions */}
                    <div className="px-4 pb-2 pt-1 flex gap-2 overflow-x-auto">
                        {suggestions.map((s) => (
                            <button
                                key={s}
                                onClick={() => handleSuggestion(s)}
                                className="shrink-0 text-xs px-3 py-1.5 rounded-full bg-tag text-accent hover:bg-accent hover:text-white transition-colors cursor-pointer"
                            >
                                {s}
                            </button>
                        ))}
                    </div>

                    {/* Input */}
                    <form onSubmit={handleSend} className="flex items-center gap-2 p-3 border-t border-line">
                        <input
                            type="text"
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder="Type your question..."
                            className="flex-1 bg-input text-primary border border-line rounded-full px-4 py-2.5 text-sm focus:outline-none focus:border-accent"
                        />
                        <button
                            type="submit"
                            aria-label="Send message"
                            className="w-10 h-10 shrink-0 bg-accent hover:opacity-90 text-white rounded-full flex items-center justify-center transition-opacity cursor-pointer"
                        >
                            <FiSend size={18} />
                        </button>
                    </form>
                </div>
            )}

<<<<<<< HEAD
            {/* Floating Button (top-right on mobile, bottom-right on desktop) */}
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Toggle chat"
                className="fixed top-3.5 right-3.5 md:top-auto md:bottom-6 md:right-6 z-[70] w-10 h-10 md:w-14 md:h-14 rounded-full bg-gradient-to-r from-accent to-accent2 text-white flex items-center justify-center shadow-[0_0_18px_rgba(29,158,196,0.55)] hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
                {isOpen ? <FiX size={22} /> : <FiMessageSquare size={22} />}
=======
            {/* Floating Button */}
            <button
                onClick={() => setIsOpen((prev) => !prev)}
                aria-label="Toggle chat"
                className="fixed bottom-6 right-6 z-[70] w-14 h-14 rounded-full bg-gradient-to-r from-accent to-accent2 text-white flex items-center justify-center shadow-[0_0_20px_rgba(130,69,236,0.6)] hover:scale-110 transition-transform duration-300 cursor-pointer"
            >
                {isOpen ? <FiX size={26} /> : <FiMessageSquare size={26} />}
>>>>>>> origin/main
            </button>
        </>
    )
}

export default Chatbot
