import { Settings2, PanelLeft, TrainHighSpeed } from "lucide-react";

function Navbar({ onToggleSidebar }) {
  return (
    <header className="fixed top-5 left-5 right-5 z-50 flex items-center justify-between">

      <div className="flex items-center gap-3">

        <button
          onClick={onToggleSidebar}
          className="glass-panel p-3 rounded-xl hover:bg-white/10 transition"
        >
          <PanelLeft size={19} />
        </button>

        <div className="flex items-center gap-2">
          <TrainHighSpeed size={22} className="text-[#d3ff24]"/>

          <span className="font-bold tracking-[0.2em]">
            NEXAS
          </span>
        </div>

      </div>

      <button className="glass-panel p-3 rounded-xl">
        <Settings2 size={19} />
      </button>

    </header>
  );
}

export default Navbar;
