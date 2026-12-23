import OrbMenu from "./OrbMenu";
import "./console.css";
import { Black_Ops_One } from "next/font/google";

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
    <main className={`${font.className} console flex min-h-screen flex-col items-center justify-center gap-8 overflow-hidden px-4 text-lime-50`}>
      <h1 className="glow text-4xl font-bold">Dev Sergio Perez</h1>
      <OrbMenu sections={sections} />
    </main>
  );
}