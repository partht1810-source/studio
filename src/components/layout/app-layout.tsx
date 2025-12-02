import {
  SidebarProvider,
  Sidebar,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Player } from "./player";
import { SidebarNav } from "./sidebar-nav";

export function AppLayout({ children }: { children: React.ReactNode }) {
  return (
    <SidebarProvider>
      <Sidebar collapsible="icon" className="border-r-0">
        <SidebarNav />
      </Sidebar>
      <div className="flex flex-col min-h-screen w-full">
        <SidebarInset className="flex-grow pb-28">{children}</SidebarInset>
        <Player />
      </div>
    </SidebarProvider>
  );
}
