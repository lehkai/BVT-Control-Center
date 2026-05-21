import {
  BellDot,
  BookOpen,
  CheckSquare,
  ClipboardList,
  Gauge,
  HandHeart,
  Home,
  Import,
  LifeBuoy,
  Map,
  MessageSquareWarning,
  Settings,
  Sparkles,
  Users,
  Warehouse,
} from "lucide-react";

export const orgaNavigation = [
  { label: "Dashboard", href: "/orga/dashboard", icon: Gauge },
  { label: "Aufgaben", href: "/orga/tasks", icon: CheckSquare },
  { label: "Live", href: "/orga/live", icon: BellDot },
  { label: "Meldungen", href: "/orga/incidents", icon: MessageSquareWarning },
  { label: "Bereiche", href: "/orga/areas", icon: Map },
  { label: "Stationen", href: "/orga/stations", icon: Warehouse },
  { label: "Helfer", href: "/orga/helpers", icon: Users },
  { label: "Schichten", href: "/orga/shifts", icon: ClipboardList },
  { label: "Wissen", href: "/orga/knowledge", icon: BookOpen },
  { label: "Feedback", href: "/orga/feedback", icon: HandHeart },
  { label: "Verbesserungen", href: "/orga/improvements", icon: Sparkles },
  { label: "Importe", href: "/orga/imports", icon: Import },
  { label: "Einstellungen", href: "/orga/settings", icon: Settings },
];

export const helperNavigation = [
  { label: "Start", href: "/h", icon: Home },
  { label: "Wichtige Infos", href: "/h/info", icon: BookOpen },
  { label: "Stationen", href: "/h/stations", icon: Warehouse },
  { label: "Problem melden", href: "/h/report", icon: LifeBuoy },
  { label: "Ansprechpartner", href: "/h/contacts", icon: Users },
  { label: "Lageplan", href: "/h/map", icon: Map },
  { label: "Feedback", href: "/h/feedback", icon: HandHeart },
];
