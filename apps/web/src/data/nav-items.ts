export type NavItem = {
  name: string
  url: string
  icon?: any | React.ReactNode | HTMLImageElement
}

export const mainNavItems: NavItem[] = [
  {
    name: "Challanges",
    url: "/challanges",
    icon: "list-todo"
  },
  {
    name: "Trades",
    url: "/trades",
    icon: "store"
  },
  {
    name: "Builds",
    url: "/builds",
    icon: "scroll-text"
  },
  {
    name: "World Map",
    url: "/map",
    icon: "map"
  },
  {
    name: "Combos",
    url: "/combos",
    icon: "combine"
  },
  {
    name: "Community",
    url: "/community",
    icon: "handshake"
  },
  {
    name: "Guilds",
    url: "/guilds",
    icon : "shield"
  }
]

export const secondaryNavItems: NavItem[] = [
  {
    name: "My Requests",
    url: "/requests",
    icon: "send"
  },
  {
    name: "What's New",
    url: "/whats-new",
    icon: "megaphone"
  }
]