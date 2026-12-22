import Products from "./components/Products";
import About from "./components/About";
import Home from "./components/Home";
import Contactus from "./components/Contactus";
import Settings from "./components/Settings";
import headphones from "./assets/headphones.svg";
import backpack from "./assets/backpack.svg";
import watch from "./assets/watch.svg";
import Posts from "./components/Posts"

import { House, Package, Info, CircleUserRound, List } from "lucide-react";
const products = [
  {
    discription: "this is headphones",
    title: "headphones",
    image: headphones,
  },
  { title: "backpack", discription: "this is backpack", image: backpack },
  { title: "watch", discription: "this is watch", image: watch },
];

export const pages = [
  { id: "Home", icon: House, label: "Home", component: Home, to: "/" },
  {
    id: "Products",
    icon: Package,
    label: "products",
    component: Products,
    to: "/products",
  },
  { id: "About", icon: Info, label: "about", component: About, to: "/about" },
  {
    id: "Contactus",
    icon: CircleUserRound,
    label: "contactus",
    component: Contactus,
    to: "/Contactus",
  },
  {
    id: "Settings",
    icon: List,
    label: "Settings",
    component: Settings,
    to: "/settings",
  },
  {
    id: "Posts",
    icon: List,
    label: "Posts",
    component: Posts,
    to: "/Posts",
  }
];
