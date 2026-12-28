// file: seedSupabase_final.js
import fs from "fs";
import path from "path";
import { createClient } from "@supabase/supabase-js";
import Papa from "papaparse";
import { v4 as uuidv4 } from "uuid";

const SUPABASE_URL = "https://ebycckxacqqfwelaaalt.supabase.co";
const SUPABASE_SERVICE_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImVieWNja3hhY3FxZndlbGFhYWx0Iiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3MjUxODE3MSwiZXhwIjoyMDg4MDk0MTcxfQ.hl6miWwJG-XIL2cMpcIPCZJF-XN7JImucgDhH7xDirY"; // ganti dengan service role key
const supabase = createClient(SUPABASE_URL, SUPABASE_SERVICE_KEY);

const DATA_FOLDER = path.join(process.cwd(), "public", "data");

// Mapping UUID untuk foreign key
const billingMapping = {};
const customerMapping = {};

async function insertCSV(table, codeColumn, mapping = null, fkColumns = {}) {
  const filePath = path.join(DATA_FOLDER, `${table}_seed.csv`);
  if (!fs.existsSync(filePath)) {
    console.log(`⚠ File not found, skipping: ${filePath}`);
    return;
  }

  const csvString = fs.readFileSync(filePath, "utf8");
  const { data: rows } = Papa.parse(csvString, { header: true, skipEmptyLines: true });

  for (let row of rows) {
    // skip jika kode sudah ada
    const { data: existing } = await supabase
      .from(table)
      .select("id")
      .eq(codeColumn, row[codeColumn])
      .maybeSingle();

    if (existing) {
      if (mapping) mapping[row[codeColumn]] = existing.id;
      continue;
    }

    // generate UUID baru untuk primary key
    const newId = uuidv4();
    row.id = newId;

    // pastikan kode CSV disimpan di kolom *_code
    row[codeColumn] = row[codeColumn];

    // handle foreign key mapping
    for (const [fkCol, mapObj] of Object.entries(fkColumns)) {
      if (row[fkCol]) {
        row[fkCol] = mapObj[row[fkCol]] || null; // ganti kode dengan UUID
      }
    }

    const { error } = await supabase.from(table).insert([row]);
    if (error) console.error(`❌ Failed to insert ${row[codeColumn]}:`, error.message);
    else {
      console.log(`✅ Inserted ${row[codeColumn]}`);
      if (mapping) mapping[row[codeColumn]] = newId;
    }
  }
}

async function main() {
  console.log("Import billing...");
  await insertCSV("billing", "billing_code", billingMapping);

  console.log("Import customers...");
  await insertCSV("customers", "customer_code", customerMapping);

  console.log("Import admin_users...");
  await insertCSV("admin_users", "user_code");

  console.log("Import transactions...");
  await insertCSV("transactions", "transaction_code", null, {
    billing_id: billingMapping,
    customer_id: customerMapping,
  });

  console.log("Import faq...");
  await insertCSV("faq", "faq_code");

  console.log("✅ All CSV imported successfully!");
}

main().catch(console.error);