// import { SidebarProvider } from "@/hooks/useSidebar";
import { ReactNode } from "react";
import Sidebar from "@/components/common/sidebar";
import Navbar from "@/components/home/navbar";
// import Providers from "@/components/common/provider";

const links = [
  { name: "Dashboard", path: "/admin" },
  { name: "Properties", path: "/admin/properties" },
  { name: "Bookings", path: "/admin/booking" },
  { name: "Category", path: "/admin/category" },
  { name: "Messages", path: "/admin/messages" },

];

export default function AdminLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <div className="flex relative min-h-screen ">
        <Sidebar links={links} />

        <div className="w-full md:ml-64 md:w-[calc(100%-16rem)]">
          <Navbar />
          <div className="p-4">{children}</div>
        </div>
      </div>
    </>
  );
}
