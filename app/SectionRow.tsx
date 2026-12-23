import Link from "next/link";

export type Section = { title: string; path: string; text: string; ready: boolean };

export default function SectionRow({ section, active }: { section: Section; active: boolean }) {
  const style = `arrow block w-full px-6 py-2 text-left font-bold ${active ? "active" : ""}`;
  
  return section.ready ? (
    <Link href={section.path} className={style}>{section.title}</Link>
  ) : (
    <button type="button" className={style}>{section.title}</button>
  );
}