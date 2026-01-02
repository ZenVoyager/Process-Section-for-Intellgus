import React, { useEffect, useRef, useState } from 'react';

// The base data for each step
const processStepsData = [
    {
        number: 1,
        icon: './image.png',
        title: 'Discovery Call',
        description: 'We understand your processes, tools, workload, and hiring needs.',
        connectorWidth: '1200px',
        verticalLines: 5,
    },
    {
        number: 2,
        icon: './image-copy.png',
        title: 'Role Mapping & Planning',
        description: 'We define job roles, responsibilities, KPIs, and workflow alignment.',
        connectorWidth: '900px',
        verticalLines: 4,
    },
    {
        number: 3,
        icon: './image-copy-2.png',
        title: 'Talent Sourcing & Team Setup',
        description: 'We source, screen, and deploy trained professionals based on your exact requirements.',
        connectorWidth: '600px',
        verticalLines: 3,
    },
    {
        number: 4,
        icon: './image-copy-3.png',
        title: 'Onboarding & Compliance Setup',
        description: 'Your offshore team is onboarded with tools, access, security.',
        connectorWidth: '300px',
        verticalLines: 2,
    },
    {
        number: 5,
        icon: './image-copy-4.png',
        title: 'Ongoing Management & Reporting',
        description: 'We manage performance, quality control.',
        connectorWidth: '68px',
        verticalLines: 0,
    },
];

// Reusable Card Component (No changes)
const ProcessCard = ({ number, icon, title, description, cardRef, position }) => (
    <div
        ref={cardRef}
        style={position}
        className="absolute group w-[299.33px] h-[166px] max-w-[449px] bg-white border border-[#0000001A] rounded-[36px] px-10 py-5 shadow-[0_30px_60px_rgba(0,0,0,0.12)] transition-all duration-300 ease-out z-20"
    >
        <div className="absolute left-[-0px] opacity-0 top-1/2 -translate-y-1/2 text-[155.27px] font-extrabold bg-gradient-to-r from-[#000000]/20 via-[#000000]/5 to-[#000000]/0 bg-clip-text text-transparent select-none group-hover:translate-x-[-50px] group-hover:opacity-100 transition-all duration-900 ease-out origin-right">
            {number}
        </div>
        <div className="w-10 h-10 flex items-center justify-center rounded-2xl bg-red-500 shadow-[0_10px_30px_rgba(239,68,68,0.45)]">
            <img src={icon} alt={`${title} icon`} className="h-5 w-5" />
        </div>
        <div className="mt-2">
            <h2 className="text-[14.67px] font-semibold text-gray-900">{title}</h2>
            <p className="mt-3 text-[12px] leading-relaxed text-gray-600 max-w-[520px]">
                {description}
            </p>
        </div>
    </div>
);

// Reusable Connector Component (No changes)
const ProcessConnector = ({ dotRef, width, position, verticalLines }) => (
    <div className="absolute right-0 items-center" style={{ ...position, width }}>
        <div
            className="absolute w-full h-[1.5px]"
            style={{ background: 'repeating-linear-gradient(to right, #ef4444 0 6px, transparent 6px 10px)' }}
        >
            <span ref={dotRef} className="absolute z-30 -left-3 -top-[4px] w-2.5 h-2.5 bg-red-500 rounded-full"></span>
        </div>
        {verticalLines > 0 && (
            <div className="relative w-full">
                <div className="absolute top-0 left-0 w-full h-[220px] ml-20 flex justify-between">
                    {[...Array(verticalLines)].map((_, i) => (
                        <div
                            key={i}
                            className="w-[1.5px] h-full z-20"
                            style={{ background: 'repeating-linear-gradient(to bottom, #ef4444 0 6px, transparent 6px 10px)' }}
                        ></div>
                    ))}
                </div>
                <div className="absolute top-0 left-0 w-full h-[220px] ml-20 flex justify-between items-start z-10 gap-2">
                    {[...Array(verticalLines - 1)].map((_, i) => (
                         <div key={i} className="flex-1 group max-w-[400px] h-full flex items-center justify-center cursor-pointer">
                            <div className="h-[180px] blur-[30px] w-[260px] bg-transparent group-hover:bg-[#E92727]/80 transition-all duration-400"></div>
                         </div>
                    ))}
                </div>
            </div>
        )}
    </div>
);


// Main Component
const DesktopProcess = () => {
    const [calculatedSteps, setCalculatedSteps] = useState(processStepsData);
    const containerRef = useRef(null);
    const cardRefs = useRef([]);
    const dotRefs = useRef([]);
    const animationFrameId = useRef(null);

    // Effect for calculating vertical positions using ResizeObserver
    useEffect(() => {
        const calculatePositions = () => {
            if (!containerRef.current) return;

            const containerHeight = containerRef.current.clientHeight;
            // Adjusted padding for better visual distribution
            const PADDING_TOP = 80;
            const PADDING_BOTTOM = 160; 
            const CARD_CONNECTOR_OFFSET = 80;

            const usableHeight = containerHeight - PADDING_TOP - PADDING_BOTTOM;
            const verticalInterval = usableHeight / (processStepsData.length - 1);

            const newSteps = processStepsData.map((step, index) => {
                const cardTop = PADDING_TOP + index * verticalInterval;
                return {
                    ...step,
                    cardPosition: { top: `${cardTop}px` },
                    connectorPosition: { top: `${cardTop + CARD_CONNECTOR_OFFSET}px` },
                };
            });

            setCalculatedSteps(newSteps);
        };
        
        // The ResizeObserver will call calculatePositions whenever the container size changes.
        const observer = new ResizeObserver(calculatePositions);

        // We need to check if containerRef.current exists before observing.
        const currentContainer = containerRef.current;
        if (currentContainer) {
            observer.observe(currentContainer);
        }

        // Cleanup: Disconnect the observer when the component unmounts.
        return () => {
            if (currentContainer) {
                observer.unobserve(currentContainer);
            }
        };
    }, []); // Empty array ensures this setup runs only once.

    // Effect for updating horizontal positions (No changes)
    useEffect(() => {
        const updateCardHorizontalPositions = () => {
            if (window.innerWidth < 1024) return;

            dotRefs.current.forEach((dot, i) => {
                const card = cardRefs.current[i];
                if (dot && card) {
                    const dotRect = dot.getBoundingClientRect();
                    const targetLeft = dotRect.right - 306;
                    card.style.left = `${targetLeft}px`;
                }
            });
        };

        const smoothUpdate = () => {
            updateCardHorizontalPositions();
            animationFrameId.current = requestAnimationFrame(smoothUpdate);
        };
        
        smoothUpdate();

        window.addEventListener('resize', updateCardHorizontalPositions);

        return () => {
            window.removeEventListener('resize', updateCardHorizontalPositions);
            if (animationFrameId.current) {
                cancelAnimationFrame(animationFrameId.current);
            }
        };
    }, []);

    return (
        <div className="hidden lg:block overflow-x-auto overflow-y-auto [&::-webkit-scrollbar]:hidden [-ms-overflow-style:'none'] [scrollbar-width:'none'] relative w-full">
            {/* The ref is now on the element that has the height, ensuring accurate measurement */}
            <div ref={containerRef} className="relative min-w-[1500px] h-[150vh] pb-20">
                {calculatedSteps.map((step, index) => (
                    <div className="relative" key={step.number}>
                        <ProcessCard
                            number={step.number}
                            icon={step.icon}
                            title={step.title}
                            description={step.description}
                            position={step.cardPosition}
                            cardRef={(el) => (cardRefs.current[index] = el)}
                        />
                        <ProcessConnector
                            width={step.connectorWidth}
                            position={step.connectorPosition}
                            verticalLines={step.verticalLines}
                            dotRef={(el) => (dotRefs.current[index] = el)}
                        />
                    </div>
                ))}
            </div>
        </div>
    );
};

export default DesktopProcess;