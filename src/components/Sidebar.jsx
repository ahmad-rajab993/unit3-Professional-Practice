import Link from "./Link"

export default function Sidebar({ links  }) {
  return (
    <aside className="w-[200px] p-(--space-2) border-r border-border hidden md:flex">
      <ul className="list-none">
       {links.map(
        (link)=>
          <Link item={link} ></Link>
       )}
       
      </ul>
    </aside>
  );
}
