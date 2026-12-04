import * as XLSX from 'xlsx';
import * as fs from 'fs';
import { randomUUID } from 'crypto';
import {
  isIgnoredSupplyName,
  normalizeSupplyMeasure,
  normalizeSupplyCategory,
  SUPPLY_SHEET_CATEGORY_MAP,
} from './src/lib/supplies';

// --- CONFIGURAÇÕES ---
const ARQUIVO = 'Unisinos.xlsx'; // Mude para 'CENTRO - Contabilizado em 23.11.xlsx' se for o Centro
const SCHOOL = 'Unisinos';       // Mude para 'Centro' se for o Centro
const ADMIN_ID = "V4RT6juShlaxTfc1efpe42AnopykhyEQ";

const workbook = XLSX.readFile(ARQUIVO);
const dataToInsert: any[] = [];

// Itera sobre TODAS as abas da planilha
workbook.SheetNames.forEach((sheetName) => {
  const worksheet = workbook.Sheets[sheetName];
  if (!worksheet) return;

  // Mapeia a categoria usando a configuração centralizada
  const mappedCategory = SUPPLY_SHEET_CATEGORY_MAP[sheetName];
  if (!mappedCategory) {
    console.log(`⚠️ Aba ignorada (sem categoria centralizada): ${sheetName}`);
    return;
  }

  const category = normalizeSupplyCategory(mappedCategory);
  if (!category) return;

  // Converte a planilha para JSON (array de arrays)
  const rows: any[][] = XLSX.utils.sheet_to_json(worksheet, { header: 1 });
  
  let headerRowIndex = -1;
  let productColIndex = 0;
  let qtyColIndex = -1;

  // 1. Encontra a linha do cabeçalho e as colunas corretas
  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    if (!row) continue;

    // Procura a palavra "Produto" na linha
    const productIdx = row.findIndex(cell => cell && cell.toString().trim().toLowerCase() === 'produto');
    
    if (productIdx !== -1) {
      headerRowIndex = i;
      productColIndex = productIdx;

      // Encontra a coluna de "Estoque atual" ou "Estoque"
      const qtyIdx = row.findIndex(cell => 
        cell && cell.toString().trim().toLowerCase().includes('estoque')
      );
      
      // Se achou a coluna de estoque, usa ela. Se não, assume que é a 4ª coluna (índice 3)
      qtyColIndex = qtyIdx !== -1 ? qtyIdx : (productColIndex + 3);
      break; // Achou o cabeçalho, para de procurar
    }
  }

  // Se não achou o cabeçalho, pula a aba
  if (headerRowIndex === -1 || qtyColIndex === -1) {
    console.log(`⚠️ Aba ignorada (sem cabeçalho): ${sheetName}`);
    return;
  }

  // 2. Itera sobre os itens
  for (let i = headerRowIndex + 1; i < rows.length; i++) {
    const row = rows[i];
    if (!row || !row[productColIndex]) continue; // Pula linha vazia

    const name = row[productColIndex].toString().trim();

    // Filtros para pular lixos (rodapés, títulos de seção, etc.)
    if (isIgnoredSupplyName(name)) continue;

    // 3. Pega a quantidade (tenta converter para número)
    let quantity = 0;
    const rawQty = row[qtyColIndex];
    if (rawQty !== undefined && rawQty !== null) {
      if (typeof rawQty === 'number') {
        quantity = rawQty;
      } else {
        quantity = Number(String(rawQty).replace(/[^0-9.-]+/g, "")) || 0;
      }
    }

    // 4. Define a unidade de medida (tenta achar na coluna ao lado do produto ou na coluna 2)
    let rawMeasure: unknown = 'UN';
    // Na Unisinos, a unidade costuma estar na coluna B (se não tiver "Nicho") ou C (se tiver "Nicho")
    // Vamos varrer as primeiras 3 colunas para achar algo que pareça unidade
    for (let c = 1; c <= 3; c++) {
      if (!row[c]) continue;

      const cellVal = row[c].toString().toLowerCase();
      if (['unidade', 'unid', 'pct', 'pacote', 'caixa', 'cx', 'kg', 'l', 'par', 'litro', 'quilo', 'grama', 'rolo'].some(unit => cellVal.includes(unit))) {
        rawMeasure = row[c];
        break;
      }
    }

    dataToInsert.push({
      id: randomUUID(),
      name,
      school: SCHOOL,
      category,
      quantity,
      measure: normalizeSupplyMeasure(rawMeasure),
      createdAt: Date.now(),
      userId: ADMIN_ID,
    });
  }
  
  console.log(`✅ Aba "${sheetName}" processada como "${category}".`);
});

// Gera o arquivo final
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
console.log(`\n🎉 Arquivo seed.ts gerado com ${dataToInsert.length} itens no total!`);