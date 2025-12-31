import { NextResponse } from "next/server";

const MenuData = [
  {
    id: 1,
    title: "Home",
    path: "/",
    newTab: false,
  },
  {
    id: 2,
    title: "About",
    path: "/about",
    newTab: false,
  },
  {
    id: 3,
    title: "Projects",
    path: "/projects",
    newTab: false,
  },


  {
    id: 6,
    title: "Contact",
    path: "/contact",
    newTab: false,
  }
];


const footerData = {
    name: "Redline",
    tagline: "Build something together?",
    info: [
        {
            icon: "/images/footer/email-arrow.svg",
            link: "redline@info.com",
            href: "https://github.com/AbhijitDestro"
        },
        {
            icon: "/images/footer/Location.svg",
            link: "Zwolle Netherlands",
            href: "https://maps.app.goo.gl/hpDp81fqzGt5y4bC"
        }
    ],
    links: [
        { name: "Home", href: "/" },
        { name: "About", href: "/about" },

        { name: "Work", href: "/projects" },

        { name: "Error 404", href: "/not-found" }
    ],
    socialLinks: [
        { name: "Facebook", href: "https://www.facebook.com/" },
        { name: "Instagram", href: "https://www.instagram.com/" },
        { name: "Twitter", href: "https://x.com/" }
    ],
    copyright: "© Redline copyright 2025"
};

export const GET = async () => {
    return NextResponse.json({
        footerData,
        MenuData
    });
};