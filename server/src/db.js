// A tiny "database" that stores data in server/data/db.json.
// Good enough for a class project; swap for MongoDB/PostgreSQL later.
import { readFile, writeFile, mkdir } from "node:fs/promises";
import { randomUUID } from "node:crypto";
import path from "node:path";
import { fileURLToPath } from "node:url";

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), "..", "data");
const file = path.join(dir, "db.json");
const empty = { contacts: [], subscribers: [] };

async function load() {
  try {
    return { ...empty, ...JSON.parse(await readFile(file, "utf8")) };
  } catch {
    return structuredClone(empty);
  }
}

// Writes are queued so two requests at the same time can't overwrite each other.
let queue = Promise.resolve();
function update(fn) {
  const run = queue.then(async () => {
    const data = await load();
    const result = fn(data);
    await mkdir(dir, { recursive: true });
    await writeFile(file, JSON.stringify(data, null, 2));
    return result;
  });
  queue = run.catch(() => {});
  return run;
}

export const db = {
  all: load,

  addContact(contact) {
    return update(data => {
      const row = { id: randomUUID(), createdAt: new Date().toISOString(), ...contact };
      data.contacts.unshift(row);
      return row;
    });
  },

  addSubscriber(email) {
    return update(data => {
      if (data.subscribers.some(s => s.email === email)) return { existed: true };
      data.subscribers.unshift({ email, createdAt: new Date().toISOString() });
      return { existed: false };
    });
  },
};
