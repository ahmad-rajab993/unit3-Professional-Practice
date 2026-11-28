export default function Link({item,setActiveLink,activeLink }){
    return (
          <li>
          <button className={`sidebar-link ${activeLink ? "active-link" : ""}`} href="" onClick={()=> setActiveLink(item.id)}>
            <item.icon size={15} strokeWidth={1} /> {item.label}
          </button>
        </li>
    )
}



