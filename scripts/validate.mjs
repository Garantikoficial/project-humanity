import { readFile } from "node:fs/promises";
import { URL } from "node:url";

const raw = await readFile(new URL("../data/resources.json", import.meta.url), "utf8");
let data;
try { data = JSON.parse(raw); } catch (error) { throw new Error(`resources.json is not valid JSON: ${error.message}`); }
if (data.schema_version !== 1 || !Array.isArray(data.resources)) {
  throw new Error("resources.json must contain schema_version: 1 and a resources array");
}
const required = ["name", "description", "category", "location", "url", "reviewed"];
const seen = new Set();
const allowedLanguages = new Set(["Lithuanian", "English", "Russian", "Polish", "Ukrainian", "Other"]);
for (const [index, item] of data.resources.entries()) {
  const label = `Resource ${index + 1}`;
  if (!item || typeof item !== "object" || Array.isArray(item)) throw new Error(`${label}: expected an object`);
  for (const key of required) {
    if (typeof item[key] !== "string" || !item[key].trim()) {
      throw new Error(`${label}: "${key}" must be a non-empty string`);
    }
  }
  let parsed;
  try { parsed = new URL(item.url); } catch { throw new Error(`${label}: invalid URL`); }
  if (parsed.protocol !== "https:" || !parsed.hostname) throw new Error(`${label}: URL must be a valid HTTPS URL`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(item.reviewed)) throw new Error(`${label}: reviewed must use YYYY-MM-DD`);
  const [year, month, day] = item.reviewed.split("-").map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) {
    throw new Error(`${label}: reviewed is not a real calendar date`);
  }
  const key = item.name.trim().toLocaleLowerCase() + "|" + item.location.trim().toLocaleLowerCase();
  if (seen.has(key)) throw new Error(`${label}: duplicate name and location`);
  seen.add(key);
  if (item.languages !== undefined && (!Array.isArray(item.languages) || item.languages.length === 0 || item.languages.some(x => typeof x !== "string" || !x.trim()))) {
    throw new Error(`${label}: languages must be a non-empty array of strings when provided`);
  }
  if (item.phone !== undefined && (typeof item.phone !== "string" || !item.phone.trim())) {
    throw new Error(`${label}: phone must be a non-empty string when provided`);
  }
}
console.log(`Validated ${data.resources.length} resource record(s).`);
