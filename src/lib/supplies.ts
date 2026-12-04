export const LOW_STOCK_LIMIT = 10;

export const SUPPLY_CATEGORIES = [
  { label: "Escritório", value: "Material de Escritório" },
  { label: "TI", value: "Informática / TI" },
  { label: "Limpeza", value: "Limpeza" },
  { label: "Insumos", value: "Insumos" },
  { label: "RH", value: "RH" },
  { label: "Enfermagem", value: "Enfermagem" },
  { label: "Kits", value: "Kits" },
  { label: "Barbeiro", value: "Barbeiro" },
  { label: "Didático", value: "Didático / Apostilas" },
  { label: "Ensino Médio", value: "Ensino Médio" },
  { label: "Manutenção", value: "Manutenção" },
] as const;

export type SupplyCategory = (typeof SUPPLY_CATEGORIES)[number]["value"];

export const SUPPLY_CATEGORY_VALUES = SUPPLY_CATEGORIES.map(
  (category) => category.value,
);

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
  { value: "RL", label: "Rolo", labelFull: "RL - Rolo" },
] as const;

export const SUPPLY_SHEET_CATEGORY_MAP: Record<string, SupplyCategory> = {
  "DML - ESTOQUE LIMPEZA": "Limpeza",
  "Estoque Limpeza": "Limpeza",
  "RH": "RH",
  "RH - CENTRO": "RH",
  "Kit Aluno - Pastas": "Kits",
  "Kits alunos": "Kits",
  "Consumo": "Insumos",
  "Materiais expediênte": "Material de Escritório",
  "Materiais expediente": "Material de Escritório",
  ADM: "Material de Escritório",
  Barbeiro: "Barbeiro",
  "Estoque ENF": "Enfermagem",
  "KIT INFORMÁTICA": "Informática / TI",
};

export const SUPPLY_IMPORT_IGNORED_NAME_PATTERNS = [
  "contabilizado",
  "processo:",
  "estoque organizado",
  "retirada de produtos",
  "planilha geral",
  "regua de gases",
  "oximetro",
  "bomba de infusão",
  "produto",
] as const;

export function normalizeSupplyCategory(category: string): SupplyCategory | null {
  return SUPPLY_CATEGORY_VALUES.includes(category as SupplyCategory)
    ? (category as SupplyCategory)
    : null;
}

export function isIgnoredSupplyName(name: string): boolean {
  const normalizedName = name.trim().toLowerCase();
  return SUPPLY_IMPORT_IGNORED_NAME_PATTERNS.some((pattern) =>
    normalizedName.includes(pattern),
  );
}

export function normalizeSupplyMeasure(rawMeasure: unknown): string {
  const measure = String(rawMeasure ?? "UN").trim().toUpperCase();

  if (!measure || measure.includes("UNIDADE") || measure.includes("UNID")) return "UN";
  if (measure.includes("PCT") || measure.includes("PACOTE")) return "PCT";
  if (measure.includes("CAIXA") || measure === "CX") return "CX";
  if (measure.includes("FARD") || measure === "FRD") return "FRD";
  if (measure.includes("RESMA") || measure === "RES") return "RES";
  if (measure === "KG" || measure.includes("QUILO")) return "KG";
  if (measure === "G" || measure.includes("GRAMA")) return "G";
  if (measure === "ML" || measure.includes("MILILIT")) return "ML";
  if (measure === "L" || measure.includes("LITRO")) return "L";
  if (measure.includes("PAR")) return "PAR";
  if (measure === "RL" || measure.includes("ROLO")) return "RL";
  if (measure === "M2") return "M2";
  if (measure === "M") return "M";

  return "UN";
}
