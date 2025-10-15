"use client"

import { ChevronDown } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"

export function Header() {
  return (
    <header className="border-b bg-background px-8 py-4">
      <div className="flex items-center gap-4">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Untitled UI</span>
          <ChevronDown className="h-4 w-4 text-muted-foreground" />
        </div>

        {/* User dropdown */}
        <DropdownMenu>
          <DropdownMenuTrigger className="flex items-center gap-2 hover:bg-accent rounded-lg px-3 py-2 transition-colors">
            <Avatar className="h-6 w-6">
              <AvatarImage src="/avatars/0.jpg" />
              <AvatarFallback>CK</AvatarFallback>
            </Avatar>
            <span className="text-sm font-medium">Caitlyn King</span>
            <ChevronDown className="h-4 w-4 text-muted-foreground" />
          </DropdownMenuTrigger>
          <DropdownMenuContent align="start" className="w-64">
            <DropdownMenuItem className="flex items-center gap-3 p-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/avatars/3.jpg" />
                <AvatarFallback>CK</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Caitlyn King</span>
                <span className="text-xs text-muted-foreground">caitlyn@untitledui.com</span>
              </div>
            </DropdownMenuItem>
            <DropdownMenuItem className="flex items-center gap-3 p-3">
              <Avatar className="h-8 w-8">
                <AvatarImage src="/avatars/2.jpg" />
                <AvatarFallback>MK</AvatarFallback>
              </Avatar>
              <div className="flex flex-col">
                <span className="text-sm font-medium">Marco Kelly</span>
                <span className="text-xs text-muted-foreground">marco@untitledui.com</span>
              </div>
            </DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>

        <ChevronDown className="h-4 w-4 text-muted-foreground" />
        <span className="text-sm font-medium">User management</span>
      </div>
    </header>
  )
}
