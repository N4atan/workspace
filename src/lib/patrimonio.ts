export const ASSET_CATEGORY_VALUES = [
  "ELETRONICOS",
  "MOVEIS",
  "EQUIPAMENTOS",
  "MATERIAL_ESCRITORIO",
] as const;

export const ASSET_STATUS_VALUES = [
  "ATIVO",
  "AGUARDANDO_MANUTENCAO",
  "EM_MANUTENCAO",
  "PERDIDO",
  "BAIXADO",
] as const;

export const TRANSFER_STATUS_VALUES = [
  "AGUARDANDO_SISPRO",
  "SISPRO_APROVADO",
] as const;

export const AUDIT_STATUS_VALUES = [
  "EM_ANDAMENTO",
  "FINALIZADA",
  "CANCELADA",
] as const;

export const TAG_STATUS_VALUES = ["OK", "SEM_ETIQUETA"] as const;

export const SCAN_STATUS_VALUES = [
  "OK",
  "MOVIMENTADO",
  "BAIXADO",
  "NAO_ENCONTRADO",
] as const;

export type AssetCategory = (typeof ASSET_CATEGORY_VALUES)[number];
export type AssetStatus = (typeof ASSET_STATUS_VALUES)[number];
export type TransferStatus = (typeof TRANSFER_STATUS_VALUES)[number];
export type AuditStatus = (typeof AUDIT_STATUS_VALUES)[number];
export type TagStatus = (typeof TAG_STATUS_VALUES)[number];
export type ScanStatus = (typeof SCAN_STATUS_VALUES)[number];

export const ASSET_CATEGORIES: { value: AssetCategory; label: string }[] = [
  { value: "ELETRONICOS", label: "Eletrônicos" },
  { value: "MOVEIS", label: "Móveis" },
  { value: "EQUIPAMENTOS", label: "Equipamentos" },
  { value: "MATERIAL_ESCRITORIO", label: "Material de Escritório" },
];

export const ASSET_STATUSES: { value: AssetStatus; label: string }[] = [
  { value: "ATIVO", label: "Ativo" },
  { value: "AGUARDANDO_MANUTENCAO", label: "Aguardando Manutenção" },
  { value: "EM_MANUTENCAO", label: "Em Manutenção" },
  { value: "PERDIDO", label: "Perdido" },
  { value: "BAIXADO", label: "Baixado" },
];

export const TRANSFER_STATUSES: { value: TransferStatus; label: string }[] = [
  { value: "AGUARDANDO_SISPRO", label: "Aguardando SISPRO" },
  { value: "SISPRO_APROVADO", label: "SISPRO Aprovado" },
];

export const AUDIT_STATUSES: { value: AuditStatus; label: string }[] = [
  { value: "EM_ANDAMENTO", label: "Em Andamento" },
  { value: "FINALIZADA", label: "Finalizada" },
  { value: "CANCELADA", label: "Cancelada" },
];

export const TAG_STATUSES: { value: TagStatus; label: string }[] = [
  { value: "OK", label: "OK" },
  { value: "SEM_ETIQUETA", label: "Sem Etiqueta" },
];

export const SCAN_STATUSES: { value: ScanStatus; label: string }[] = [
  { value: "OK", label: "OK" },
  { value: "MOVIMENTADO", label: "Movimentado" },
  { value: "BAIXADO", label: "Baixado" },
  { value: "NAO_ENCONTRADO", label: "Não Encontrado" },
];

const ASSET_CATEGORY_LABELS = Object.fromEntries(
  ASSET_CATEGORIES.map((item) => [item.value, item.label]),
) as Record<AssetCategory, string>;

const ASSET_STATUS_LABELS = Object.fromEntries(
  ASSET_STATUSES.map((item) => [item.value, item.label]),
) as Record<AssetStatus, string>;

/** Retorna o rótulo legível de uma categoria de bem patrimonial. */
export function getAssetCategoryLabel(category: AssetCategory): string {
  return ASSET_CATEGORY_LABELS[category] ?? category;
}

/** Retorna o rótulo legível de um status de bem patrimonial. */
export function getAssetStatusLabel(status: AssetStatus): string {
  return ASSET_STATUS_LABELS[status] ?? status;
}
