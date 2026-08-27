import type { LucideIcon } from "lucide-react";
import {
  LayoutDashboard,
  Search,
  Target,
  Star,
  History,
  Settings,
  BarChart3,
  Download,
} from "lucide-react";

export interface NavItem {
  label: string;
  emoji: string;
  href: string;
  icon: LucideIcon;
  disabled?: boolean;
  badge?: string;
}

export const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", emoji: "🦈", href: "/dashboard", icon: LayoutDashboard },
  { label: "Captar Clientes", emoji: "🔎", href: "/dashboard#captacao", icon: Search },
  { label: "Meus Leads", emoji: "🎯", href: "/leads", icon: Target },
  { label: "Favoritos", emoji: "⭐", href: "/favoritos", icon: Star },
  { label: "Minhas Pesquisas", emoji: "📊", href: "/pesquisas", icon: History },
  {
    label: "Estatísticas",
    emoji: "📈",
    href: "/estatisticas",
    icon: BarChart3,
    disabled: true,
    badge: "em breve",
  },
  {
    label: "Exportar",
    emoji: "📤",
    href: "/exportar",
    icon: Download,
    disabled: true,
    badge: "em breve",
  },
  { label: "Configurações", emoji: "⚙️", href: "/configuracoes", icon: Settings },
];
