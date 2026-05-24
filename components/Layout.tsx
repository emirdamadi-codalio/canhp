import { useMemo } from "react";
import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "./ui/breadcrumb";
import { Separator } from "./ui/separator";
import { SidebarInset, SidebarProvider, SidebarTrigger } from "./ui/sidebar";

import { Link, Outlet, useLocation } from "react-router-dom";
import Footer from "./Footer";
import Header from "./Header";
import RoleSidebarNav from "./RoleSidebarNav";

export default function Layout() {
  const { pathname } = useLocation();

  const publicRoutes = useMemo(
    () => ["/", "/search", "/about", "/faq", "/contact", "/login", "/register"],
    [],
  );

  const isPublicPage = pathname.startsWith("/practitioner/")
    ? pathname.split("/").length === 3
    : publicRoutes.includes(pathname);

  const crumb = useMemo(() => {
    if (pathname === "/") return "";
    const segment = pathname.split("/").filter(Boolean).slice(-1)[0] ?? "";
    return segment.replace(/-/g, " ").replace(/\b\w/g, (char) => char.toUpperCase());
  }, [pathname]);

  return (
    <SidebarProvider>
      <div className="flex min-h-screen w-full min-w-0 bg-background text-foreground">
        {!isPublicPage ? <RoleSidebarNav /> : null}
        <SidebarInset>
          <Header />
          <main className="flex w-full min-w-0 flex-1 flex-col">
            <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-6 p-4 md:p-6">
              {!isPublicPage ? (
                <>
                  <div className="flex items-center gap-3">
                    <SidebarTrigger />
                    <Separator orientation="vertical" className="h-5" />
                    <p className="text-sm font-medium text-muted-foreground">Canadian Health Practitioner Marketplace</p>
                  </div>
                  <Breadcrumb>
                    <BreadcrumbList>
                      <BreadcrumbItem>
                        <BreadcrumbLink asChild><Link to="/">Home</Link></BreadcrumbLink>
                      </BreadcrumbItem>
                      {crumb ? (
                        <>
                          <BreadcrumbSeparator />
                          <BreadcrumbItem><BreadcrumbPage>{crumb}</BreadcrumbPage></BreadcrumbItem>
                        </>
                      ) : null}
                    </BreadcrumbList>
                  </Breadcrumb>
                </>
              ) : null}
              <Outlet />
            </div>
          </main>
          <Footer />
        </SidebarInset>
      </div>
    </SidebarProvider>
  );
}