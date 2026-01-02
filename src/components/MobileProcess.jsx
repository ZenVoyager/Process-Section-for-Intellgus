import React, { useEffect, useRef } from 'react';

// Reusable Card Component
const ProcessCard = ({ number, icon, title, description, isLast, cardRef }) => (
    <div
        className={`relative ${isLast ? 'pb-8' : 'pb-28 sm:pb-32'} mobile-card`}
        data-number={number}
        ref={cardRef}
    >
        {/* Big Number Background (Will animate on scroll) */}
        <div
            className="mobile-number absolute bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent left-[100px] top-0 text-[120px] sm:text-[140px] leading-none font-extrabold select-none overflow-visible opacity-0 transition-all duration-900 ease-out"
            style={{ width: '150px' }}
        >
            {number}
        </div>

        {/* Card */}
        <div className="relative ml-10 sm:ml-12 bg-gray-50 rounded-[24px] sm:rounded-[28px] p-5 sm:p-6 shadow-sm border border-gray-100">
            <div className="w-12 h-12 sm:w-14 sm:h-14 flex items-center justify-center rounded-[16px] sm:rounded-[18px] bg-red-500 shadow-lg mb-3 sm:mb-4">
                <img src={icon} alt={`${title} icon`} className="h-6 w-6 sm:h-7 sm:w-7" />
            </div>
            <h2 className="text-[16px] sm:text-[17px] font-semibold text-gray-900 mb-2">{title}</h2>
            <p className="text-[12px] sm:text-[13px] text-gray-600 leading-relaxed">
                {description}
            </p>
        </div>

        {/* Connecting elements (only if it's not the last card) */}
        {!isLast && (
            <>
                {/* Red Triangle (Down Arrow) */}
                <div className="absolute left-[7px] sm:left-[9px] top-[200px] sm:top-[220px]">
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                        <path d="M6 12L0 0H12L6 12Z" fill="#ef4444" />
                    </svg>
                </div>

                {/* Vertical Dashed Line */}
                <div
                    className="absolute left-[12px] sm:left-[14px] top-[212px] sm:top-[232px] w-[2px] h-[80px] sm:h-[100px]"
                    style={{
                        background: 'repeating-linear-gradient(to bottom, #ef4444 0 6px, transparent 6px 12px)',
                    }}
                ></div>

                {/* Red Dot */}
                <div className="absolute left-[7px] sm:left-[9px] -bottom-[8px] w-3 h-3 bg-red-500 rounded-full"></div>
            </>
        )}
    </div>
);


// Main Component
const MobileProcess = () => {
    const cardRefs = useRef([]);

    const cardData = [
        {
            number: 1,
            icon: './image.png',
            title: 'Discovery Call',
            description: 'We understand your processes, tools, workload, and hiring needs.',
        },
        {
            number: 2,
            icon: './image-copy.png',
            title: 'Role Mapping & Planning',
            description: 'We define job roles, responsibilities, KPIs, and workflow alignment.',
        },
        {
            number: 3,
            icon: './image-copy-2.png',
            title: 'Talent Sourcing & Team Setup',
            description: 'We source, screen, and deploy trained professionals based on your exact requirements.',
        },
        {
            number: 4,
            icon: './image-copy-3.png',
            title: 'Onboarding & Compliance Setup',
            description: 'Your offshore team is onboarded with tools, access, security, and structured workflows.',
        },
        {
            number: 5,
            icon: './image-copy-4.png',
            title: 'Ongoing Management & Reporting',
            description: 'We manage performance, quality control, and weekly reporting to ensure consistency.',
        },
    ];

    useEffect(() => {
        const initMobileScrollAnimation = () => {
            if (window.innerWidth >= 1024) return; // Not for desktop

            const observerOptions = {
                threshold: 0.3,
                rootMargin: '0px',
            };

            const observer = new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    const numberEl = entry.target.querySelector('.mobile-number');
                    if (entry.isIntersecting) {
                        numberEl.style.opacity = '1';
                        numberEl.style.left = window.innerWidth >= 640 ? '-24px' : '-4px';
                    } else {
                        numberEl.style.opacity = '0';
                        numberEl.style.left = '100px';
                    }
                });
            }, observerOptions);

            const refs = cardRefs.current;
            refs.forEach((card) => {
                if (card) {
                    observer.observe(card);
                }
            });

            // Cleanup function
            return () => {
                refs.forEach((card) => {
                    if (card) {
                        observer.unobserve(card);
                    }
                });
            };
        };

        const cleanup = initMobileScrollAnimation();

        window.addEventListener('resize', initMobileScrollAnimation);

        // Component unmount cleanup
        return () => {
            if (cleanup) cleanup();
            window.removeEventListener('resize', initMobileScrollAnimation);
        };
    }, []);

    return (
        <div className="lg:hidden overflow-x-hidden overflow-y-auto min-h-screen px-4 sm:px-6 py-8 sm:py-12 bg-white">
            <div className="max-w-md mx-auto space-y-0">
                {cardData.map((card, index) => (
                    <ProcessCard
                        key={card.number}
                        number={card.number}
                        icon={card.icon}
                        title={card.title}
                        description={card.description}
                        isLast={index === cardData.length - 1}
                        cardRef={(el) => (cardRefs.current[index] = el)}
                    />
                ))}
            </div>
        </div>
    );
};

export default MobileProcess;