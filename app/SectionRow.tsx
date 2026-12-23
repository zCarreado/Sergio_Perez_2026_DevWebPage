import Link from "next/link";

type SectionRowProps = {
  title: string;
  path: string;
  text: string;
  ready: boolean;
};

export default function SectionRow({ title, path, text, ready }: SectionRowProps) {
  const content = (
    <>
      <span className="block text-lg font-bold">{title}</span>
      <span className="block text-sm text-lime-200">
        {text}
        {!ready && " (coming soon)"}
      </span>
    </>
  );
  const style = "pill block px-7 py-3";

  return (
    <li>
      {ready ? (
        <Link href={path} className={style}>{content}</Link>
      ) : (
        <div className={style}>{content}</div>
      )}
    </li>
  );
}