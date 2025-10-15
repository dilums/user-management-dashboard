import { Home, Bell, LayoutGrid, Mail, Users, Clock, Folder, Settings, Code } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export function Sidebar() {
  return (
    <aside className="w-[72px] bg-[#0A0A0A] flex flex-col items-center py-4 gap-2">
      {/* Logo */}
      <div className="w-10 h-10 rounded-lg bg-white flex items-center justify-center mb-4">
        <div className="w-6 h-6 rounded bg-black" />
      </div>

      {/* Navigation icons */}
      <NavIcon icon={Home} />
      <NavIcon icon={Bell} />
      <NavIcon icon={LayoutGrid} />
      <NavIcon icon={Mail} />
      <NavIcon icon={Users} active />
      <NavIcon icon={Clock} />
      <NavIcon icon={Folder} />

      {/* Spacer */}
      <div className="flex-1" />

      {/* Bottom icons */}
      <NavIcon icon={Settings} />
      <NavIcon icon={Code} />

      {/* User avatar */}
      <Avatar className="w-10 h-10 mt-2">
        <AvatarImage src="/placeholder.svg?height=40&width=40" />
        <AvatarFallback>CK</AvatarFallback>
      </Avatar>
    </aside>
  )
}

function NavIcon({ icon: Icon, active = false }: { icon: any; active?: boolean }) {
  return (
    <button
      className={`w-10 h-10 rounded-lg flex items-center justify-center transition-colors ${
        active ? "bg-white/10 text-white" : "text-gray-400 hover:text-white hover:bg-white/5"
      }`}
    >
      <Icon className="h-5 w-5" />
    </button>
  )
}
