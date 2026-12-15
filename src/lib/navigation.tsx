import {
  Boxes,
  CarFront,
  Clock,
  Hammer,
  House,
  ScanBarcode,
  UserGroup,
  type LucideIcon,
} from "lucide-react";
import type { AppRole } from "@/src/lib/better-auth/roles";

export type NavigationLink = {
  to: string;
  label: string;
  description?: string;
  icon: LucideIcon;
  roles: AppRole[];
  primaryColor: string;
  accentColor: string;
};

export const navigationLinks: NavigationLink[] = [
  {
    to: "/home",
    label: "Home",
    icon: House,
    roles: ["admin", "user", "patrimonio", "suprimentos", "suprimentos_mov", "ti"],
    primaryColor: "primary",
    accentColor: "secondary",
  },
  {
    to: "/home/patrimonio",
    label: "Patrimônio",
    description: "Controle e inventário dos bens da instituição.",
    icon: ScanBarcode,
    roles: ["patrimonio", "ti", "admin"],
    primaryColor: "secondary",
    accentColor: "primary",
  },
  {
    to: "/home/suprimentos/painel",
    label: "Suprimentos",
    description: "Controle de materiais, entradas e saídas de itens.",
    icon: Boxes,
    roles: ["suprimentos", "admin"],
    primaryColor: "accent",
    accentColor: "secondary",
  },
  {
    to: "/home/ponto",
    label: "Controle do Ponto",
    description: "Registro de entrada, saída e espelho de ponto.",
    icon: Clock,
    roles: ["admin", 'user'],
    primaryColor: "warning",
    accentColor: "accent",
  },
  {
    to: "/home/manutencao",
    label: "Manutenção",
    description: "Controle de solicitações internas de reparo.",
    icon: Hammer,
    roles: ["admin", 'suprimentos'],
    primaryColor: "error",
    accentColor: "warning",
  },
  {
    to: "/home/carro",
    label: "Reservas do Carro",
    description: "Agendamento e reserva de veículos da escola.",
    icon: CarFront,
    roles: ["admin", 'user'],
    primaryColor: "neutral",
    accentColor: "accent",
  },
  {
    to: "/home/agendamento",
    label: "Agendamento de Sala",
    description: "Consulte a disponibilidade e reserve a sala de reuniões.",
    icon: UserGroup,
    roles: ["admin", 'user'],
    primaryColor: "primary",
    accentColor: "accent",
  },
];

export function getAccessibleLinks(userRoles: AppRole[]): NavigationLink[] {
  return navigationLinks.filter(
    (link) =>
      userRoles.includes("admin") ||
      link.roles.some((role) => userRoles.includes(role)),
  );
}

export function isLinkAccessible(linkToCheck: string, userRoles: AppRole[]): boolean {
  const link = navigationLinks.find((link) => link.to === linkToCheck);
    if (!link) {
        return false; // Link not found
    }
    return (
        userRoles.includes("admin") ||
        link.roles.some((role) => userRoles.includes(role))
    );
}