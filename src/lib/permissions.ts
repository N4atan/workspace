// Mapa de rotas protegidas e quais roles podem acessá-las
const ROUTE_ROLES: Record<string, string[]> = {
    "/admin": ["ADMIN"],
    "/home/suprimentos": ["ADMIN", "SUPRIMENTOS"],
};

export function hasPermission(userRole: string | null | undefined, route: string): boolean {
    if (!userRole) return false;
    if (userRole === "ADMIN") return true;

    for (const [protectedRoute, allowedRoles] of Object.entries(ROUTE_ROLES)) {
        if (route.startsWith(protectedRoute)) {
            return allowedRoles.includes(userRole);
        }
    }

    // Rotas que não estão no mapa acima são liberadas para qualquer usuário logado
    return true;
}
