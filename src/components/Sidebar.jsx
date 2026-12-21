import Link from "./Link";

export default function Sidebar({ links, setActiveLink, activeLink }) {
  return (
    <aside className="w-[200px] p-(--space-2) border-r border-border hidden md:flex">
      <ul className="list-none">
        {links.map((lnk) => (
          <Link
            key={lnk.id}
            item={lnk}
            setActiveLink={setActiveLink}
            activeLink={lnk.id == activeLink}
          />
        ))}
      </ul>
    </aside>
  );
}
