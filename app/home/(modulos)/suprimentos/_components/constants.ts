export const LOW_STOCK_LIMIT = 10;

export const SUPPLY_CATEGORIES = [
    { label: "Escritório", value: "Material de Escritório" },
    { label: "TI", value: "Informática / TI" },
    { label: "Limpeza", value: "Limpeza" },
    { label: "Didático", value: "Didático / Apostilas" },
    { label: "Ensino Médio", value: "Ensino Médio" },
    { label: "RH", value: "RH" },
    { label: "Manutenção", value: "Manutenção" },
    { label: "Insumos", value: "Insumos" },
] as const;

export const SUPPLY_SCHOOLS = [
    { label: "Senac Centro", shortLabel: "Centro", value: "Centro" },
    { label: "Senac Unisinos", shortLabel: "Unisinos", value: "Unisinos" },
] as const;

export const SUPPLY_MEASURES = [
    { value: "UN", label: "UN - Unidade" },
    { value: "CX", label: "CX - Caixa" },
    { value: "PCT", label: "PCT - Pacote" },
    { value: "RES", label: "RES - Resma" },
    { value: "FRD", label: "FRD - Fardo" },
    { value: "L", label: "L - Litro" },
    { value: "ML", label: "ML - Mililitro" },
    { value: "KG", label: "KG - Quilograma" },
    { value: "G", label: "G - Grama" },
    { value: "M", label: "M - Metro" },
    { value: "M2", label: "M² - Metro Quadrado" },
    { value: "RL", label: "RL - Rolo" },
] as const;
