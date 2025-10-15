"use client"

import { useState, useMemo } from "react"
import { Sidebar } from "./sidebar"
import { Header } from "./header"
import { UserTable } from "./user-table"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Search, SlidersHorizontal, Download, Plus } from "lucide-react"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { generateMockUsers, type UserStatus } from "./mock-data"

export function UserManagementPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState<"all" | UserStatus>("all")
  const [currentPage, setCurrentPage] = useState(1)
  const [selectedFilters, setSelectedFilters] = useState<string[]>([])
  const itemsPerPage = 8

  const allUsers = useMemo(() => generateMockUsers(128), [])

  // Filter users based on tab and search
  const filteredUsers = useMemo(() => {
    let filtered = allUsers

    // Filter by tab
    if (activeTab !== "all") {
      filtered = filtered.filter((user) => user.status === activeTab)
    }

    // Filter by search query
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(
        (user) => user.name.toLowerCase().includes(query) || user.email.toLowerCase().includes(query),
      )
    }

    return filtered
  }, [allUsers, activeTab, searchQuery])

  // Paginate users
  const paginatedUsers = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage
    return filteredUsers.slice(startIndex, startIndex + itemsPerPage)
  }, [filteredUsers, currentPage])

  const totalPages = Math.ceil(filteredUsers.length / itemsPerPage)

  // Count users by status
  const userCounts = useMemo(() => {
    return {
      all: allUsers.length,
      active: allUsers.filter((u) => u.status === "active").length,
      inactive: allUsers.filter((u) => u.status === "inactive").length,
      imported: allUsers.filter((u) => u.status === "imported").length,
      archived: allUsers.filter((u) => u.status === "archived").length,
    }
  }, [allUsers])

  return (
    <div className="flex h-screen bg-background">
      <Sidebar />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />

        <main className="flex-1 overflow-y-auto p-8">
          <div className="max-w-[1400px] mx-auto space-y-6">
            {/* Page header */}
            <div className="flex items-start justify-between">
              <div>
                <h1 className="text-3xl font-semibold text-foreground">User management</h1>
                <p className="text-muted-foreground mt-1">
                  Manage your team members and their account permissions here.
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="outline" className="gap-2 bg-transparent">
                  <Download className="h-4 w-4" />
                  Export as
                </Button>
                <Button className="gap-2">
                  <Plus className="h-4 w-4" />
                  Add user
                </Button>
              </div>
            </div>

            {/* Tabs */}
            <div className="border-b">
              <Tabs
                value={activeTab}
                onValueChange={(v) => {
                  setActiveTab(v as typeof activeTab)
                  setCurrentPage(1)
                }}
              >
                <TabsList className="h-auto p-0 bg-transparent border-0">
                  <TabsTrigger
                    value="all"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    All users <span className="ml-2 text-muted-foreground">{userCounts.all}</span>
                  </TabsTrigger>
                  <TabsTrigger
                    value="active"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Active
                  </TabsTrigger>
                  <TabsTrigger
                    value="inactive"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Inactive
                  </TabsTrigger>
                  <TabsTrigger
                    value="imported"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Imported
                  </TabsTrigger>
                  <TabsTrigger
                    value="archived"
                    className="rounded-none border-b-2 border-transparent data-[state=active]:border-primary data-[state=active]:bg-transparent px-4 py-3"
                  >
                    Archived
                  </TabsTrigger>
                </TabsList>
              </Tabs>
            </div>

            {/* Search and filters */}
            <div className="flex items-center gap-3">
              <div className="relative flex-1 max-w-md">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value)
                    setCurrentPage(1)
                  }}
                  className="pl-9"
                />
              </div>
              <Button variant="outline" className="gap-2 bg-transparent">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
            </div>

            {/* Table */}
            <UserTable
              users={paginatedUsers}
              currentPage={currentPage}
              totalPages={totalPages}
              onPageChange={setCurrentPage}
            />
          </div>
        </main>
      </div>
    </div>
  )
}
