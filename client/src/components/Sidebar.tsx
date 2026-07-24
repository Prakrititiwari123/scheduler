import { CalendarDaysIcon, LayoutDashboardIcon, UsersIcon, Wand2Icon } from "lucide-react";
import React from "react";

const Sidebar = ({
  isOpen,
  setIsOpen,
}: {
  isOpen: boolean;
  setIsOpen: (val: boolean) => void;
}) => {
  const navItems=[
    {name:"Dashboard",icon:LayoutDashboardIcon,path:"/dashboard"},
    {name:"Accounts",icon:UsersIcon,path:"/accounts"},
    {name:"Scheduler",icon:CalendarDaysIcon,path:"/schedule"},
    {name:"AI Composer",icon:Wand2Icon,path:"/ai-composer"}
  ]



  return (
    <div
      className={`fixed inset-y-0 left-0 w-64 bg-white border-r border-slate-200 z-50 md:relative md:translate-x-0 transition-transform duration-300 ease-in-out transform flex flex-col h-full ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
    >
      {/* logo */}
      <div className="p-6 pb-4">
        <div className="text-xl tracking-tight text-slate-800 flex items-center gap-1.5">
          <img
            src="/logo.svg"
            alt="logo"
            className="size-6"
          />
          Scheduler
        </div>
      </div>


    {/* Nav section label */}
    <div className="px-6 py-2">
      <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider ">
        Menu
      </span>
    </div>


    {/* nav links */}
    <nav className="flex-1 px-3 space-y-1">
      {}
    </nav>

    </div>
  );
};


export default Sidebar;
