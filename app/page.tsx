import OrbMenu from "./OrbMenu";
import "./console.css";
import { Black_Ops_One } from "next/font/google";
import { FaGithub, FaWhatsapp } from "react-icons/fa";

const font = Black_Ops_One({ weight: "400", subsets: ["latin"] });

// Edit your sections here
const sections = [
  { title: "Projects", path: "/projects", text: "What I have built.", ready: false },
  { title: "Skills", path: "/skills", text: "What I can do.", ready: false },
  { title: "Certificates", path: "/certificates", text: "My past formal learning.", ready: false },
  { title: "Learning", path: "/learning", text: "What I am studying now.", ready: false },
  { title: "Technologies", path: "/technologies", text: "What this site is built with.", ready: false },
  { title: "Interests", path: "/interests", text: "What I like outside work.", ready: false },
  { title: "Contact", path: "/contact", text: "How to reach me.", ready: false },
];

export default function Home() {
  return (
    <main className={`${font.className} console flex min-h-screen flex-col items-center justify-center gap-5 overflow-hidden px-4 py-8 text-lime-50 lg:flex-row`}>      <div className="flex flex-col items-center gap-8">
        <h1 className="glow text-4xl font-bold">Sergio Dev</h1>
        <OrbMenu sections={sections} />
      </div>

      <aside className="max-w-sm text-center lg:text-left">
        <h2 className="text-3xl text-lime-300">My portfolio</h2>
        <p className="mt-4 font-sans text-lg leading-relaxed text-lime-100">
          Welcome! Here you can find my projects, skills and what I am
          learning. I am building this site with Next.js and React. 
          Here you can find a little bit more about me or contact me.
        </p>

        <div className="mt-6 flex justify-center gap-5 lg:justify-start">
          <a
            href="https://wa.me/573043733453"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="WhatsApp"
            className="rounded-full border-2 border-lime-600 p-3 transition hover:border-lime-200 hover:text-lime-300"
          >
            <FaWhatsapp size={28} />
          </a>
          <a
            href="https://github.com/zCarreado"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="rounded-full border-2 border-lime-600 p-3 transition hover:border-lime-200 hover:text-lime-300"
          >
            <FaGithub size={28} />
          </a>
        </div>
      </aside>
    </main>
  );
}