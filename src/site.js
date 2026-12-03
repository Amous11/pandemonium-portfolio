export const siteName = "Pandemonium Visuals";
export const siteUrl = "https://www.pandemoniumvisuals.com";

export const pages = {
  "/": {
    load: () => import("./pages/HomePage.jsx"),
    title: "Pandemonium Visuals | 3D Animation, VFX & Motion Design",
    description: "Pandemonium Visuals is a creative studio offering 3D product visualization, motion design, animation, VFX, illustration, and direction.",
  },
  "/team": {
    load: () => import("./pages/Team.jsx"),
    title: "Meet the Team",
    description: "Meet Nizar Amous and Marwen Zribi, the artists behind Pandemonium Visuals and its work in product visualization, motion design, and event visuals.",
  },
  "/project/ISC": {
    load: () => import("./pages/ISC.jsx"),
    title: "iS Clinical Event Visuals",
    description: "Event background visuals for iS Clinical, created by Pandemonium Visuals in collaboration with Essential Elephant.",
  },
  "/project/Sony": {
    load: () => import("./pages/Sony.jsx"),
    title: "Sony Headphones 3D Commercial",
    description: "A 3D animation and VFX commercial featuring Sony headphones, produced by Pandemonium Visuals for Essential Elephant.",
  },
  "/project/Kamaana": {
    load: () => import("./pages/Kamaana.jsx"),
    title: "Kamaana Curly Hair Care Campaign",
    description: "CGI product visuals for Kamaana's curly hair care launch.",
  },
  "/project/Kamaana25": {
    load: () => import("./pages/Kamaana25.jsx"),
    title: "Kamaana 2025 Product Reveal",
    description: "A 3D product reveal film for Kamaana's curly hair care products, with short clips from the animation.",
  },
  "/project/Neura": {
    load: () => import("./pages/Neura.jsx"),
    title: "Neura Robotics Welding Promo",
    description: "A promotional film featuring Neura Robotics' welding arm, produced in partnership with Essential Elephant.",
  },
  "/project/Whiskey": {
    load: () => import("./pages/Whiskey.jsx"),
    title: "Whiskey Case Reveal",
    description: "A whiskey case reveal with an abstract fingerprint motif, produced in partnership with Essential Elephant.",
  },
  "/project/Vape": {
    load: () => import("./pages/Vape.jsx"),
    title: "Vape Product Visualization",
    description: "A product film that uses color to distinguish vape flavors against a shared backdrop.",
  },
  "/project/SpeedCar": {
    load: () => import("./pages/SpeedCar.jsx"),
    title: "Porsche 911 CGI Concept Film",
    description: "An automotive CGI concept film that uses beams of light and reflections to reveal the curves of a Porsche 911.",
  },
  "/project/MKBag": {
    load: () => import("./pages/MKBag.jsx"),
    title: "Michael Kors Bag Product Film",
    description: "A short promotional film featuring a Michael Kors bag, produced in collaboration with Essential Elephant.",
  },
  "/project/Keyboard": {
    load: () => import("./pages/Keyboard.jsx"),
    title: "Teenage Engineering OP-1 CGI Study",
    description: "CGI research and development visuals exploring the form and key layout of Teenage Engineering's OP-1.",
  },
  "/project/Lotion": {
    load: () => import("./pages/Lotion.jsx"),
    title: "Body Lotion and Wash Product Film",
    description: "A product film for body lotion and body wash that uses dramatic lighting to showcase the packaging.",
  },
  "/project/Particles": {
    load: () => import("./pages/Particles.jsx"),
    title: "Perfume Reveal CGI Film",
    description: "A CGI perfume reveal with particle effects and product close-ups.",
  },
  "/project/HardDrive": {
    load: () => import("./pages/HardDrive.jsx"),
    title: "Hard Drive Product Visualization",
    description: "A CGI product visualization of a hard drive, with a product film and still images.",
  },
  "/project/IkkariSerum": {
    load: () => import("./pages/IkkariSerum.jsx"),
    title: "Ikkari Serum CGI Stills",
    description: "A collection of CGI product stills for Ikkari's skincare serum.",
  },
};

export function pageTitle(path) {
  return path === "/" ? pages[path].title : `${pages[path].title} | ${siteName}`;
}
