import { useRouteDetails } from "@/hooks/use-route-details";
import { SidebarTrigger } from "@/components/ui/sidebar"
export default function Header() {
  const routeDetails = useRouteDetails()
  return (
    <header className="border-b">
      <div className="flex items-center gap-2">
        <SidebarTrigger />
        <h1>{ routeDetails?.title }</h1>
      </div>
    </header>
  )
}
