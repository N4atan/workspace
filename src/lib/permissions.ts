import { normalizeRoles } from "./better-auth/roles";

// Mapa de rotas protegidas e quais roles podem acessá-las
const ROUTE_ROLES: Record<string, string[]> = {
    "/admin": ["admin"],
    "/home/patrimonio": ["admin", "patrimonio", "ti"],
    "/home/suprimentos/movimentar": ["admin", "suprimentos", "suprimentos_mov"],
    "/home/suprimentos/painel": ["admin", "suprimentos"],
    "/home/suprimentos": ["admin", "suprimentos"],
    "/home/manutencao": ["admin", "ti"],
    "/home/ponto": ["admin", 'user'],
    "/home/carro": ["admin", 'user'],
    "/home/agendamento": ["admin", "user"],
};

export function hasPermission(userRole: string | null | undefined, route: string): boolean {
    const roles = normalizeRoles(userRole);
    if (roles.length === 0) return false;
    if (roles.includes("admin")) return true;

    for (const [protectedRoute, allowedRoles] of Object.entries(ROUTE_ROLES)) {
        if (route.startsWith(protectedRoute)) {
            return allowedRoles.some((allowedRole) =>
                roles.includes(allowedRole as (typeof roles)[number])
            );
        }
    }

    // Rotas que não estão no mapa acima são liberadas para usuários logados
    return true;
}
