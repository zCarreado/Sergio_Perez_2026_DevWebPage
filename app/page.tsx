import SectionRow from "./SectionRow";
import "./console.css";

const sections = [
  { title: "Projects", path: "/projects", text: "What I have built, with a write-up for each.", ready: false },
  { title: "Skills", path: "/skills", text: "What I can do.", ready: false },
  { title: "Certificates", path: "/certificates", text: "My past formal learning.", ready: false },
  { title: "Learning", path: "/learning", text: "What I am studying now.", ready: false },
  { title: "Website technologies", path: "/technologies", text: "What this site is built with.", ready: false },
  { title: "Personal interests", path: "/interests", text: "What I like outside work.", ready: false },
  { title: "Contact", path: "/contact", text: "How to reach me.", ready: false },
];

export default function Home() {
  return (
    <main className="console min-h-screen px-5 py-12 text-lime-50">
      <div className="mx-auto grid max-w-5xl items-center gap-10 md:grid-cols-2">
        <header className="text-center">
          <div className="orb mx-auto mb-8 h-48 w-48 rounded-full md:h-64 md:w-64" aria-hidden="true" />
          <h1 className="glow text-5xl font-bold">Perez Sergio</h1>
          <p className="mx-auto mt-4 max-w-sm text-lime-200">
            Full stack, JS & TS Tester
          </p>
        </header>

        <nav aria-label="Sections">
          <ul className="space-y-3">
            {sections.map((section) => (
              <SectionRow key={section.path} {...section} />
            ))}
          </ul>
        </nav>
      </div>
    </main>
  );
}