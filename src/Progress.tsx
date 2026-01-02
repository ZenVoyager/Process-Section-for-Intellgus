export default function Progress() {
  const steps = [
    {
      number: "1",
      title: "Discovery Call",
      description: "We understand your processes, tools, workload, and hiring needs.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M18.3284 22.4996C17.4134 22.4996 16.1281 22.1686 14.2034 21.0933C11.8629 19.7808 10.0526 18.5691 7.72481 16.2474C5.48044 14.0044 4.38825 12.5522 2.85965 9.77066C1.13278 6.63003 1.42715 4.98378 1.75622 4.28019C2.14809 3.43925 2.72653 2.93628 3.47419 2.43707C3.89885 2.15883 4.34825 1.92032 4.81669 1.72457C4.86356 1.70441 4.90715 1.68519 4.94606 1.66785C5.17809 1.56332 5.52965 1.40535 5.97497 1.5741C6.27215 1.68566 6.53747 1.91394 6.95278 2.3241C7.8045 3.1641 8.9684 5.03488 9.39778 5.95363C9.68606 6.57285 9.87684 6.9816 9.87731 7.44003C9.87731 7.97675 9.60731 8.39066 9.27965 8.83738C9.21825 8.92128 9.15731 9.00144 9.09825 9.07925C8.74153 9.548 8.66325 9.68347 8.71481 9.92535C8.81934 10.4114 9.59887 11.8585 10.88 13.1368C12.1611 14.415 13.5664 15.1453 14.0543 15.2494C14.3065 15.3033 14.4448 15.2218 14.9286 14.8524C14.9979 14.7994 15.0692 14.7446 15.1437 14.6897C15.6434 14.318 16.0381 14.055 16.5622 14.055H16.565C17.0211 14.055 17.4115 14.2528 18.0584 14.5791C18.9022 15.0047 20.8292 16.1536 21.6743 17.0063C22.0854 17.4207 22.3147 17.685 22.4267 17.9818C22.5954 18.4285 22.4365 18.7786 22.3329 19.013C22.3156 19.0519 22.2964 19.0946 22.2762 19.1419C22.0789 19.6095 21.839 20.058 21.5595 20.4816C21.0612 21.2269 20.5564 21.8039 19.7136 22.1963C19.2808 22.401 18.8071 22.5047 18.3284 22.4996Z" fill="#F4F4F4"/>
        </svg>
      ),
    },
    {
      number: "2",
      title: "Role Mapping & Planning",
      description: "We define job roles, responsibilities, KPIs, and workflow alignment.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M14.3495 20.775L8.99951 18.9L4.34951 20.7C4.18284 20.7667 4.02018 20.7877 3.86151 20.763C3.70285 20.7383 3.55718 20.684 3.42451 20.6C3.29185 20.516 3.18784 20.4037 3.11251 20.263C3.03718 20.1223 2.99951 19.9597 2.99951 19.775V5.75C2.99951 5.53333 3.06218 5.34167 3.18751 5.175C3.31285 5.00833 3.48351 4.88333 3.69951 4.8L8.34951 3.225C8.44951 3.19167 8.55385 3.16667 8.66251 3.15C8.77118 3.13333 8.88351 3.125 8.99951 3.125C9.11551 3.125 9.22818 3.13333 9.33751 3.15C9.44685 3.16667 9.55084 3.19167 9.64951 3.225L14.9995 5.1L19.6495 3.3C19.8162 3.23333 19.9788 3.21267 20.1375 3.238C20.2962 3.26333 20.4418 3.31733 20.5745 3.4C20.7072 3.48267 20.8115 3.59533 20.8875 3.738C20.9635 3.88067 21.0008 4.043 20.9995 4.225V18.25C20.9995 18.4667 20.9372 18.6583 20.8125 18.825C20.6878 18.9917 20.5168 19.1167 20.2995 19.2L15.6495 20.775C15.5495 20.8083 15.4455 20.8333 15.3375 20.85C15.2295 20.8667 15.1168 20.875 14.9995 20.875C14.8822 20.875 14.7698 20.8667 14.6625 20.85C14.5552 20.8333 14.4508 20.8083 14.3495 20.775ZM13.9995 18.55V6.85L9.99951 5.45V17.15L13.9995 18.55Z" fill="#F4F4F4"/>
        </svg>
      ),
    },
    {
      number: "3",
      title: "Talent Sourcing & Team Setup",
      description: "We source, screen, and deploy trained professionals based on your exact requirements.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.00001 3C7.79566 3 8.55872 3.31607 9.12133 3.87868C9.68394 4.44129 10 5.20435 10 6C10 7.29 9.19001 8.39 8.04001 8.81C8.58001 13.81 13.08 14.77 15.19 14.96C15.4005 14.3843 15.7831 13.8874 16.2858 13.5367C16.7886 13.1861 17.3871 12.9987 18 13C18.7957 13 19.5587 13.3161 20.1213 13.8787C20.6839 14.4413 21 15.2044 21 16C21 16.7956 20.6839 17.5587 20.1213 18.1213C19.5587 18.6839 18.7957 19 18 19C16.69 19 15.57 18.16 15.16 17C10.91 16.8 9.44001 15.19 8.00001 13.39V15.17C9.17001 15.58 10 16.69 10 18C10 18.7956 9.68394 19.5587 9.12133 20.1213C8.55872 20.6839 7.79566 21 7.00001 21C6.20436 21 5.4413 20.6839 4.87869 20.1213C4.31608 19.5587 4.00001 18.7956 4.00001 18C4.00001 16.69 4.83001 15.58 6.00001 15.17V8.83C5.41404 8.62439 4.90663 8.24142 4.54822 7.73429C4.18982 7.22715 3.99822 6.621 4.00001 6C4.00001 5.20435 4.31608 4.44129 4.87869 3.87868C5.4413 3.31607 6.20436 3 7.00001 3ZM7.00001 5C6.7348 5 6.48044 5.10536 6.29291 5.29289C6.10537 5.48043 6.00001 5.73478 6.00001 6C6.00001 6.26522 6.10537 6.51957 6.29291 6.70711C6.48044 6.89464 6.7348 7 7.00001 7C7.26523 7 7.51958 6.89464 7.70712 6.70711C7.89466 6.51957 8.00001 6.26522 8.00001 6C8.00001 5.73478 7.89466 5.48043 7.70712 5.29289C7.51958 5.10536 7.26523 5 7.00001 5ZM7.00001 17C6.7348 17 6.48044 17.1054 6.29291 17.2929C6.10537 17.4804 6.00001 17.7348 6.00001 18C6.00001 18.2652 6.10537 18.5196 6.29291 18.7071C6.48044 18.8946 6.7348 19 7.00001 19C7.26523 19 7.51958 18.8946 7.70712 18.7071C7.89466 18.5196 8.00001 18.2652 8.00001 18C8.00001 17.7348 7.89466 17.4804 7.70712 17.2929C7.51958 17.1054 7.26523 17 7.00001 17ZM18 15C17.7348 15 17.4804 15.1054 17.2929 15.2929C17.1054 15.4804 17 15.7348 17 16C17 16.2652 17.1054 16.5196 17.2929 16.7071C17.4804 16.8946 17.7348 17 18 17C18.2652 17 18.5196 16.8946 18.7071 16.7071C18.8947 16.5196 19 16.2652 19 16C19 15.7348 18.8947 15.4804 18.7071 15.2929C18.5196 15.1054 18.2652 15 18 15Z" fill="#F4F4F4"/>
        </svg>
      ),
    },
    {
      number: "4",
      title: "Onboarding & Compliance Setup",
      description: "Your offshore team is onboarded with tools, access, security, and structured workflows.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M7.1999 5.39961V7.19961H4.7999C4.16338 7.19961 3.55293 7.45247 3.10285 7.90255C2.65276 8.35264 2.3999 8.96309 2.3999 9.59961V11.9996H7.1999V11.3996C7.1999 11.2405 7.26312 11.0879 7.37564 10.9753C7.48816 10.8628 7.64077 10.7996 7.7999 10.7996C7.95903 10.7996 8.11164 10.8628 8.22417 10.9753C8.33669 11.0879 8.3999 11.2405 8.3999 11.3996V11.9996H15.5999V11.3996C15.5999 11.2405 15.6631 11.0879 15.7756 10.9753C15.8882 10.8628 16.0408 10.7996 16.1999 10.7996C16.359 10.7996 16.5116 10.8628 16.6242 10.9753C16.7367 11.0879 16.7999 11.2405 16.7999 11.3996V11.9996H21.6035V9.59961C21.6035 8.96309 21.3506 8.35264 20.9006 7.90255C20.4505 7.45247 19.84 7.19961 19.2035 7.19961H16.7999V5.39961C16.7999 4.92222 16.6103 4.46438 16.2727 4.12682C15.9351 3.78925 15.4773 3.59961 14.9999 3.59961H8.9999C8.52251 3.59961 8.06468 3.78925 7.72711 4.12682C7.38954 4.46438 7.1999 4.92222 7.1999 5.39961ZM8.9999 4.79961H14.9999C15.159 4.79961 15.3116 4.86282 15.4242 4.97535C15.5367 5.08787 15.5999 5.24048 15.5999 5.39961V7.19961H8.3999V5.39961C8.3999 5.24048 8.46312 5.08787 8.57564 4.97535C8.68816 4.86282 8.84077 4.79961 8.9999 4.79961ZM21.6035 13.1996H16.7999V13.7996C16.7999 13.9587 16.7367 14.1114 16.6242 14.2239C16.5116 14.3364 16.359 14.3996 16.1999 14.3996C16.0408 14.3996 15.8882 14.3364 15.7756 14.2239C15.6631 14.1114 15.5999 13.9587 15.5999 13.7996V13.1996H8.3999V13.7996C8.3999 13.9587 8.33669 14.1114 8.22417 14.2239C8.11164 14.3364 7.95903 14.3996 7.7999 14.3996C7.64077 14.3996 7.48816 14.3364 7.37564 14.2239C7.26312 14.1114 7.1999 13.9587 7.1999 13.7996V13.1996H2.3999V17.9996C2.3999 18.6361 2.65276 19.2466 3.10285 19.6967C3.55293 20.1468 4.16338 20.3996 4.7999 20.3996H19.2035C19.84 20.3996 20.4505 20.1468 20.9006 19.6967C21.3506 19.2466 21.6035 18.6361 21.6035 17.9996V13.1996Z" fill="#F4F4F4"/>
        </svg>
      ),
    },
    {
      number: "5",
      title: "Ongoing Management & Reporting",
      description: "We manage performance, quality control, and weekly reporting to ensure consistency.",
      icon: (
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path d="M19.9995 8L13.9995 2H5.99951C5.46908 2 4.96037 2.21071 4.5853 2.58579C4.21023 2.96086 3.99951 3.46957 3.99951 4V20C3.99951 20.5304 4.21023 21.0391 4.5853 21.4142C4.96037 21.7893 5.46908 22 5.99951 22H17.9995C18.5299 22 19.0387 21.7893 19.4137 21.4142C19.7888 21.0391 19.9995 20.5304 19.9995 20V8ZM8.99951 19H6.99951V10H8.99951V19ZM12.9995 19H10.9995V13H12.9995V19ZM16.9995 19H14.9995V16H16.9995V19ZM13.9995 9H12.9995V4L17.9995 9H13.9995Z" fill="#F4F4F4"/>
        </svg>
      ),
    },
  ];

  return (
    <div className="min-h-screen bg-brand-gray py-8 px-4 md:py-16 md:px-8 overflow-hidden font-[Roboto]">
      <div className="max-w-[1400px] mx-auto">
        {/* Mobile/Tablet: Vertical Stack */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="relative">
                <BackgroundNumber number={step.number} />
                <ProcessCard step={step} />
              </div>
              {index < steps.length - 1 && (
                <div className="flex justify-center my-6">
                  <svg width="8" height="60" viewBox="0 0 8 60" fill="none" className="opacity-70">
                    <path d="M4 0V60" stroke="#E92727" strokeWidth="1.5" strokeDasharray="6 6"/>
                    <path d="M4 56L1 60L7 60L4 56Z" fill="#E92727"/>
                  </svg>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Desktop: Diagonal/Staggered Layout matching Figma */}
        <div className="hidden lg:block relative min-h-[1100px]">
          {/* Step 1 - Top Left */}
          <div className="absolute left-[4%] top-0">
            <div className="relative">
              <BackgroundNumber number="1" />
              <ProcessCard step={steps[0]} />
            </div>
          </div>

          {/* Connector 1 to 2 - Horizontal */}
          <div className="absolute left-[28%] top-[70px]">
            <svg width="700" height="8" viewBox="0 0 700 8" fill="none">
              <path d="M0 4H700" stroke="#E92727" strokeWidth="1.5" strokeDasharray="6 6"/>
              <circle cx="3.5" cy="4" r="3.5" fill="#E92727"/>
            </svg>
          </div>

          {/* Step 2 - Middle */}
          <div className="absolute left-[21%] top-[195px]">
            <div className="relative">
              <BackgroundNumber number="2" />
              <ProcessCard step={steps[1]} />
            </div>
          </div>

          {/* Connector 2 to 3 - Vertical down and horizontal */}
          <div className="absolute left-[70%] top-[265px]">
            <svg width="8" height="360" viewBox="0 0 8 360" fill="none">
              <path d="M4 0V360" stroke="#E92727" strokeWidth="1.5" strokeDasharray="6 6"/>
              <path d="M4 356L1 360L7 360L4 356Z" fill="#E92727"/>
            </svg>
          </div>

          {/* Step 3 - Lower middle */}
          <div className="absolute left-[38%] top-[385px]">
            <div className="relative">
              <BackgroundNumber number="3" />
              <ProcessCard step={steps[2]} />
            </div>
          </div>

          {/* Connector 3 to 4 - Vertical down */}
          <div className="absolute left-[71%] top-[455px]">
            <svg width="8" height="360" viewBox="0 0 8 360" fill="none">
              <path d="M4 0V360" stroke="#E92727" strokeWidth="1.5" strokeDasharray="6 6"/>
              <path d="M4 356L1 360L7 360L4 356Z" fill="#E92727"/>
            </svg>
          </div>

          {/* Step 4 - Lower right */}
          <div className="absolute left-[55%] top-[586px]">
            <div className="relative">
              <BackgroundNumber number="4" />
              <ProcessCard step={steps[3]} />
            </div>
          </div>

          {/* Connector 4 to 5 - Vertical down */}
          <div className="absolute left-[88%] top-[656px]">
            <svg width="8" height="270" viewBox="0 0 8 270" fill="none">
              <path d="M4 0V270" stroke="#E92727" strokeWidth="1.5" strokeDasharray="6 6"/>
              <path d="M4 266L1 270L7 270L4 266Z" fill="#E92727"/>
            </svg>
          </div>

          {/* Step 5 - Bottom right */}
          <div className="absolute left-[72%] top-[775px]">
            <div className="relative">
              <BackgroundNumber number="5" />
              <ProcessCard step={steps[4]} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackgroundNumber({ number }: { number: string }) {
  return (
    <div
      className="absolute -top-8 -left-4 text-[155px] font-black leading-none pointer-events-none select-none z-0"
      style={{
        background: 'linear-gradient(64deg, rgba(0, 0, 0, 0.80) 32.96%, rgba(0, 0, 0, 0.00) 72.41%)',
        WebkitBackgroundClip: 'text',
        WebkitTextFillColor: 'transparent',
        backgroundClip: 'text',
        opacity: 0.2,
      }}
    >
      {number}
    </div>
  );
}

interface ProcessCardProps {
  step: {
    title: string;
    description: string;
    icon: React.ReactNode;
  };
}

function ProcessCard({ step }: ProcessCardProps) {
  return (
    <div 
      className="relative inline-flex flex-col items-start gap-1.5 p-6 rounded-[25px] border border-black/10 shadow-[0_5.333px_13.333px_0_rgba(0,0,0,0.05),0_16.667px_40px_0_rgba(0,0,0,0.05)] max-w-[300px] z-10"
      style={{
        background: 'linear-gradient(315deg, rgba(255, 255, 255, 0.00) 48.35%, rgba(255, 255, 255, 0.20) 98.26%), #F4F4F4',
      }}
    >
      <div className="flex flex-col items-start gap-7 w-full">
        {/* Icon */}
        <div 
          className="flex w-[34px] h-[34px] p-1 justify-center items-center gap-1 rounded-[11px] border border-brand-gray/20 shadow-[0_3.333px_6.667px_0_#FF7E7E]"
          style={{
            background: 'linear-gradient(317deg, rgba(244, 244, 244, 0.00) 39.39%, rgba(244, 244, 244, 0.20) 104.5%), #E92727',
          }}
        >
          {step.icon}
        </div>

        {/* Content */}
        <div className="flex flex-col items-start gap-3.5 self-stretch">
          <h3 className="text-black/80 font-semibold text-[15px] leading-normal">
            {step.title}
          </h3>
          <p className="text-black/80 font-normal text-xs leading-normal">
            {step.description}
          </p>
        </div>
      </div>
    </div>
  );
}
