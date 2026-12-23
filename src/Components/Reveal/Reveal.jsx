import React, { useEffect, useRef, useState } from 'react'

const Reveal = ({ children, delay = 0, direction = 'up', className = '' }) => {
    const ref = useRef(null);
    const [visible, setVisible] = useState(() => typeof window === 'undefined' || !('IntersectionObserver' in window));

    useEffect(() => {
        const el = ref.current;
        if (!el || visible) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setVisible(true);
                    observer.unobserve(entry.target);
                }
            },
<<<<<<< HEAD
            { threshold: 0.05, rootMargin: '0px' }
=======
            { threshold: 0.1, rootMargin: '0px 0px -10% 0px' }
>>>>>>> origin/main
        );

        observer.observe(el);
        return () => observer.disconnect();
    }, [visible]);

    const offset = 40;
    const hiddenTransform = {
        up: `translateY(${offset}px)`,
        down: `translateY(-${offset}px)`,
        left: `translateX(-${offset}px)`,
        right: `translateX(${offset}px)`,
        none: 'none',
    }[direction];

    return (
        <div
            ref={ref}
            className={className}
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'none' : hiddenTransform,
                transition: 'opacity 0.7s ease, transform 0.7s ease',
                transitionDelay: `${delay}ms`,
                willChange: 'opacity, transform',
            }}
        >
            {children}
        </div>
    )
}

export default Reveal
