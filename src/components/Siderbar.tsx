import { ChevronFirst, ChevronLast } from "lucide-react";
import { createContext, useContext, useState, type ReactNode } from "react";

interface SidebarProps {
  children: ReactNode;
}

interface SidebarItemProps {
  icon: ReactNode;
  text: string;
  active?: boolean;
  alert?: boolean;
  onClick?: () => void;
}

interface SidebarContextType {
  expanded: boolean;
}

const SidebarContext = createContext<SidebarContextType>({ expanded: true });

export default function Sidebar({ children }: SidebarProps) {
  const [expanded, setExpanded] = useState(true);

  return (
    <aside className="h-screen">
      <nav className="h-full flex flex-col bg-gray-900 border-r border-gray-800 shadow-sm">
        <div className="p-4 pb-2 flex justify-between items-center">
          <h1
            className={`text-2xl font-black tracking-widest text-center text-white bg-[#D40000] whitespace-nowrap overflow-hidden transition-all duration-300 ${expanded ? "w-32 py-1 opacity-100" : "w-0 py-1 opacity-0"
              }`}
          >
            MATTIX
          </h1>

          <button
            onClick={() => setExpanded((curr) => !curr)}
            className="p-1.5 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200"
          >
            {expanded ? <ChevronFirst /> : <ChevronLast />}
          </button>
        </div>

        <SidebarContext.Provider value={{ expanded }}>
          <ul className="flex-1 px-3">{children}</ul>
        </SidebarContext.Provider>
      </nav>
    </aside>
  );
}

export function SidebarItem({ icon, text, active, alert, onClick }: SidebarItemProps) {
  const { expanded } = useContext(SidebarContext);

  return (
    <li
      onClick={onClick}
      className={`relative flex items-center py-2 px-3 my-1 font-medium rounded-md cursor-pointer transition-colors group ${active
        ? "bg-linear-to-tr from-indigo-600 to-indigo-800 text-white"
        : "hover:bg-gray-800 text-gray-400"
        }`}
    >
      {icon}

      <span
        className={`overflow-hidden transition-all ${expanded ? "w-52 ml-3" : "w-0"
          }`}
      >
        {text}
      </span>

      {alert && (
        <div
          className={`absolute right-2 w-2 h-2 rounded bg-indigo-500 ${expanded ? "" : "top-2"
            }`}
        />
      )}
      {!expanded && (
        <div
          className={`absolute left-full rounded-md px-2 py-1 ml-6 bg-gray-800 text-gray-200 border border-gray-700 text-sm invisible opacity-20 -translate-x-3 transition-all group-hover:visible group-hover:opacity-100 group-hover:translate-x-0 z-50`}
        >
          {text}
        </div>
      )}
    </li>
  );
}
