import { NextResponse } from "next/server";

const avatarList = [
    {
        image: "/images/avatar/avatar_1.jpg",
        title: "Sarah Johnson"
    },
    {
        image: "/images/avatar/avatar_2.jpg",
        title: "Olivia Miller"
    },
    {
        image: "/images/avatar/avatar_3.jpg",
        title: "Sophia Roberts"
    },
    {
        image: "/images/avatar/avatar_4.jpg",
        title: "Isabella Clark"
    },
];

const statsFactData = {
    number: '01',
    name: "Stats & facts",
    heading: "High-performance automotive visuals you can trust.",
    description: "When choosing a car studio, it’s all about passion, precision, and perspective. At Redline, we capture the raw energy of machines — through cinematic photography, dynamic videos, and storytelling that moves.",
    scoreData: [
        {
            number: 5,
            numberValue: 'K',
            scoreDescp: "Cars captured in stunning detai"
        },
        {
            number: 238,
            scoreDescp: "Brands and enthusiasts we’ve worked with"
        },
        {
            number: 150,
            numberValue: 'M',
            scoreDescp: "Views generated across reels and campaigns"
        },
    ]
};

const servicesData = {
    number: '03',
    name: "Services",
    heading: "What We Do",
    description: "A glimpse into our passion for cars—crafting cinematic visuals, dynamic content, and storytelling that accelerates your brand.",
    data: [
        {
            id: 1,
            image: "/images/home/services/services_1.png",
            heading: "Automotive Photography",
            descp: "Capturing every car in its best light with high-resolution images, creative angles, and attention to detail that makes each shot stand out."
        },
        {
            id: 2,
            image: "/images/home/services/services_2.png",
            heading: "Cinematic Videography",
            descp: "From rolling shots to cinematic campaigns, we produce videos that convey motion, power, and the essence of your automotive brand."
        },
        {
            id: 3,
            image: "/images/home/services/services_3.png",
            heading: "Content Creation",
            descp: "Custom content for social media, campaigns, and promotions—designed to engage audiences and showcase cars with style and flair."
        },
        {
            id: 4,
            image: "/images/home/services/services_4.png",
            heading: "Drone & Motion Shots",
            descp: "Aerial perspectives, dynamic tracking, and motion graphics that bring every vehicle to life and elevate your visual storytelling."
        },
    ]
};

const testimonialData = {
    data_1: {
        preTitle: "Hear from them",
        title: "Redline captured our cars like never before — every shot felt alive with motion and power.",
        author: "David Miller",
        company: "BMW India"
    },
    data_2: {
        preTitle: "Hear from them",
        title: "From rolling shots to cinematic videos, the team nailed every detail. Pure automotive artistry!",
        author: "Aarav Sharma",
        company: "AutoCulture Magazine"
    },
    data_3: {
        preTitle: "Hear from them",
        title: "Flawless experience from start to finish — they made our car look like it belonged in a movie.",
        author: "Sofia Lewis",
        company: "LuxeDrive Studio"
    },
};

const teamData = {
    number: '05',
    data: [
        {
            image: "/images/home/team/team-img-1.png",
            name: "Martha Finley",
            position: "Creative Director & Visual Stylist",
            socialLinks: [
                {
                    icon: "/images/socialIcon/twitter.svg",
                    link: "https://twitter.com"
                },
                {
                    icon: "/images/socialIcon/Be.svg",
                    link: "https://www.behance.net/"
                },
                {
                    icon: "/images/socialIcon/linkedin.svg",
                    link: "https://linkedin.com"
                }
            ]
        },
        {
            image: "/images/home/team/team-img-2.png",
            name: "Floyd Miles",
            position: "Cinematographer & Drone Specialist",
            socialLinks: [
                {
                    icon: "/images/socialIcon/twitter.svg",
                    link: "https://twitter.com"
                },
                {
                    icon: "/images/socialIcon/Be.svg",
                    link: "https://www.behance.net/"
                },
                {
                    icon: "/images/socialIcon/linkedin.svg",
                    link: "https://linkedin.com"
                }
            ]
        },
        {
            image: "/images/home/team/team-img-3.png",
            name: "Glenna Snyder",
            position: "Automotive Photographer",
            socialLinks: [
                {
                    icon: "/images/socialIcon/twitter.svg",
                    link: "https://twitter.com"
                },
                {
                    icon: "/images/socialIcon/Be.svg",
                    link: "https://www.behance.net/"
                },
                {
                    icon: "/images/socialIcon/linkedin.svg",
                    link: "https://linkedin.com"
                }
            ]
        },
        {
            image: "/images/home/team/team-img-4.png",
            name: "Albert Flores",
            position: "Post-Production & Editing Lead",
            socialLinks: [
                {
                    icon: "/images/socialIcon/twitter.svg",
                    link: "https://twitter.com"
                },
                {
                    icon: "/images/socialIcon/Be.svg",
                    link: "https://www.behance.net/"
                },
                {
                    icon: "/images/socialIcon/linkedin.svg",
                    link: "https://linkedin.com"
                }
            ]
        },
    ]
};

const pricingData = {
    data: [
        {
            planName: "Ignite",
            planPrice: "$499",
            planDescp: "Perfect for car enthusiasts or small auto brands looking to capture stunning visuals.",
            planIncludes: [
                "Professional car photoshoot (up to 2 hours)",
                "10 fully edited high-resolution images",
                "Basic color grading and retouching",
                "Online gallery delivery"
            ]
        },
        {
            planName: "Rev Up",
            tag: "Most popular",
            planPrice: "$1,199",
            cancelPrice: "$1,499",
            planDescp: "Ideal for brands, tuners, and creators wanting cinematic content for social media and campaigns.",
            planIncludes: [
                "Everything in the Ignite Plan",
                "Cinematic video shoot (up to 60 seconds)",
                "Rolling and static shots included",
                "Reels/shorts optimized versions for social media",
                "Creative direction and concept planning"
            ]
        },
        {
            planName: "Redline Signature",
            planPrice: "$2,999",
            planDescp: "A premium all-in-one package for automotive brands and luxury car owners who want the ultimate showcase.",
            planIncludes: [
                "Everything in the Rev Up Plan",
                "Full-day cinematic production",
                "Drone and motion shots included",
                "Custom edits for brand campaigns and ads",
                "Priority scheduling and on-set direction"
            ]
        },
    ],

    partnerLogo: [
        { light: "/images/home/pricing/partner-1.svg", dark: "/images/home/pricing/partner-dark-1.svg" },
        { light: "/images/home/pricing/partner-2.svg", dark: "/images/home/pricing/partner-dark-2.svg" },
        { light: "/images/home/pricing/partner-3.svg", dark: "/images/home/pricing/partner-dark-3.svg" },
        { light: "/images/home/pricing/partner-4.svg", dark: "/images/home/pricing/partner-dark-4.svg" },
        { light: "/images/home/pricing/partner-5.svg", dark: "/images/home/pricing/partner-dark-5.svg" },
      ],
};

const faqData = {
    data: [
        {
            faq_que: "What services does Redline Studio offer?",
            faq_ans: "We specialize in automotive photography, cinematic videography, drone shots, and custom content creation for brands, enthusiasts, and dealerships. From stills to full video campaigns — we bring your car’s story to life."
        },
        {
            faq_que: "How long does a typical shoot take?",
            faq_ans: "A standard photo or video shoot usually takes between 2–6 hours, depending on the project scope, location, and lighting conditions. Full-scale productions or brand campaigns may take up to a day or more."
        },
        {
            faq_que: "Do you create custom concepts or follow client direction?",
            faq_ans: "Both! We love collaborating with clients to bring their vision to life — whether you have a specific idea or want us to handle creative direction, we tailor every project to your unique goals and style."
        },
        {
            faq_que: "What’s the cost of a shoot or project?",
            faq_ans: "Pricing depends on factors like shoot duration, location, editing complexity, and add-ons such as drone footage or cinematic videos. You can explore our pricing plans or request a custom quote for your project."
        },
        {
            faq_que: "Do you provide support after the shoot?",
            faq_ans: "Absolutely. We offer post-production support including editing revisions, social media-ready cuts, and backup file storage. Our goal is to ensure your final visuals are flawless and ready to make an impact."
        }
    ]
};

const contactData = {
    keypoint:["Always-On Customer Support","Service Across the Globe"],
    managerProfile:{
        image:"/images/avatar/avatar_1.jpg",
        name:"Courtney Henry",
        position:"Onboarding & Success Manager"
    }
}

const aboutusStats = [
    {
        number: 5,
        postfix: "K",
        title: "Cars Captured",
        descp: "From classics to supercars — each shoot crafted with precision, passion, and performance in mind."
    },
    {
        number: 238,
        postfix: "+",
        title: "Brands & Collaborations",
        descp: "Partnered with automotive brands, magazines, and creators to deliver visuals that make an impact."
    },
    {
        number: 150,
        postfix: "M+",
        title: "Views Generated",
        descp: "Our visuals have reached car enthusiasts worldwide — igniting attention across reels, ads, and campaigns."
    },
];

const servicesSliderData = [
    "Automotive Photography",
    "Cinematic Videography",
    "Drone Shots",
    "Creative Direction",
    "Content Creation",
    "Post-Production & Editing",
    "Brand Collaborations"
];


export const GET = async () => {
    return NextResponse.json({
        avatarList,
        statsFactData,
        servicesData,
        testimonialData,
        teamData,
        pricingData,
        faqData,
        contactData,
        aboutusStats,
        servicesSliderData
    });
};