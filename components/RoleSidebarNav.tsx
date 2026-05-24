import { useMemo, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel, SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem } from "./ui/sidebar";

import { Link, useLocation } from "react-router-dom";

export default function RoleSidebarNav() {
  const { pathname } = useLocation();
  const [role, setRole] = useState("patient");

  const linksByRole = useMemo(
    () => ({
      patient: [
        { label: "My Appointments", href: "/patient/appointments" },
        { label: "Messages", href: "/patient/messages" },
        { label: "Settings", href: "/patient/settings" },
      ],
      practitioner: [
        { label: "My Schedule", href: "/practitioner/schedule" },
        { label: "My Patients", href: "/practitioner/patients" },
        { label: "Messages", href: "/practitioner/messages" },
        { label: "Profile Settings", href: "/practitioner/settings" },
      ],
      admin: [
        { label: "Practitioner Management", href: "/admin/practitioners" },
        { label: "Patient Management", href: "/admin/patients" },
        { label: "System Settings", href: "/admin/settings" },
      ],
    }),
    [],
  );

  const activeLinks = linksByRole[role as keyof typeof linksByRole];

  return (
    <Sidebar collapsible="icon" className="border-r bg-sidebar text-sidebar-foreground">
      <SidebarHeader>
        <div className="space-y-2 px-2 py-1">
          <p className="text-sm font-semibold text-sidebar-foreground">Role Workspace</p>
          <Select value={role} onValueChange={setRole}>
            <SelectTrigger className="h-9 bg-card"><SelectValue placeholder="Select role" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="patient">Patient</SelectItem>
              <SelectItem value="practitioner">Practitioner</SelectItem>
              <SelectItem value="admin">Admin</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Navigation</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {activeLinks.map((item) => (
                <SidebarMenuItem key={item.href}>
                  <SidebarMenuButton asChild isActive={pathname === item.href}>
                    <Link to={item.href}><span>{item.label}</span></Link>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>

      <SidebarFooter>
        <div className="px-2 pb-2">
          <Badge variant="secondary" className="mb-2 w-full justify-center capitalize">{role} mode</Badge>
          <Button asChild className="w-full" variant="outline"><Link to="/search">Find Practitioner</Link></Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}