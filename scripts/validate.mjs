import { readFile } from "node:fs/promises";
import { URL } from "node:url";

const raw = await readFile(new URL("../data/resources.json", import.meta.url), "utf8");
const data = JSON.parse(raw);
if (data.schema_version !== 1 || !Array.isArray(data.resources)) {
  throw new Error("resources.json must contain schema_version: 1 and a resources array");
}
const required = ["name", "description", "category", "location", "url", "reviewed"];
for (const [index, item] of data.resources.entries()) {
  for (const key of required) {
    if (typeof item[key] !== "string" || !item[key].trim()) {
      throw new Error(`Resource ${index + 1}: "${key}" must be a non-empty string`);
    }
  }
  let parsed;
  try { parsed = new URL(item.url); } catch { throw new Error(`Resource ${index + 1}: invalid URL`); }
  if (parsed.protocol !== "https:") throw new Error(`Resource ${index + 1}: URL must use HTTPS`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(item.reviewed)) throw new Error(`Resource ${index + 1}: reviewed must be YYYY-MM-DD`);
}
console.log(`Validated ${data.resources.length} resource record(s).`);