import { Metadata } from "next";
import { UserManagementPage } from "./user-management-page"


export const metadata: Metadata = {
  title: "User Management Dashboard",
  description: "demo by @DilumSanjaya",
};
export default function Home() {
  return <UserManagementPage />
}
