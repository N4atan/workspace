import * as XLSX from 'xlsx';
import * as fs from 'fs';
import { randomUUID } from 'crypto';
import {
  isIgnoredSupplyName,
  normalizeSupplyMeasure,
  SUPPLY_SHEET_CATEGORY_MAP,
  normalizeSupplyCategory,
} from './src/lib/supplies';

const arquivo = 'Centro.xlsx';
const ADMIN_ID = "V4RT6juShlaxTfc1efpe42AnopykhyEQ";

const workbook = XLSX.readFile(arquivo);
const dataToInsert: any[] = [];

Object.entries(SUPPLY_SHEET_CATEGORY_MAP).forEach(([sheetName, mappedCategory]) => {
  const worksheet = workbook.Sheets[sheetName];
  if (!worksheet) return;

  const rows: any[] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  const headerRowIndex = rows.findIndex(row => row && row[0]?.toString().trim().toLowerCase() === 'produto');
  if (headerRowIndex === -1) return;

  for (let i = headerRowIndex + 1; i < rows.length; i++) {
    const row = rows[i];
    if (!row || !row[0]) continue;

    const name = row[0].toString().trim();
    if (isIgnoredSupplyName(name)) continue;

    const category = normalizeSupplyCategory(mappedCategory);
    if (!category) continue;

    let quantity = 0;
    if (row[3] !== undefined && row[3] !== null) {
      quantity = typeof row[3] === 'number' ? row[3] : Number(row[3]) || 0;
    }

    dataToInsert.push({
      id: randomUUID(),
      name,
      school: 'Centro',
      category,
      quantity,
      measure: normalizeSupplyMeasure(row[1]),
      createdAt: Date.now(),
      userId: ADMIN_ID,
    });
  }

  console.log(`✅ Aba "${sheetName}" processada como "${mappedCategory}".`);
});

const seedCode = `import { db } from "./src/db/sqlite/index";
import { supplies } from "./src/db/sqlite/schemas/schema";

const dataToInsert = ${JSON.stringify(dataToInsert, null, 2)};

async function seed() {
  console.log("🌱 Iniciando o seed...");
  try {
    await db.insert(supplies).values(dataToInsert);
    console.log(\`✅ Sucesso! \${dataToInsert.length} itens inseridos.\`);
    process.exit(0);
  } catch (error) {
    console.error("❌ Erro:", error);
    process.exit(1);
  }
}
seed();
`;

fs.writeFileSync('seed.ts', seedCode);
console.log(`✅ Arquivo seed.ts gerado com sucesso com ${dataToInsert.length} itens!`);