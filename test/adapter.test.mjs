import test from "node:test";
import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import withPeriscopiq from "../dist/app.plugin.js";
import { createExpoAnalytics } from "../dist/index.js";

const forbiddenPersistenceApis = [
  /\blocalStorage\b/i,
  /\bsessionStorage\b/i,
  /\bAsyncStorage\b/i,
  /\bSharedPreferences\b/i,
  /\bNSUserDefaults\b/i,
  /\bUserDefaults\b/i,
  /\bSecureStore\b/i,
  /\b(?:CookieManager|cookies?)\b/i,
  /\bindexedDB\b/i,
  /\b(?:MMKV|Keychain|SQLite|Realm)\b/i,
  /\b(?:FileSystem|writeAsStringAsync)\b/i,
  /(?:expo-secure-store|expo-file-system|react-native-mmkv|react-native-fs|@react-native-async-storage\/async-storage)/i,
];

function findForbiddenPersistenceApis(source) {
  return forbiddenPersistenceApis
    .filter((pattern) => pattern.test(source))
    .map((pattern) => pattern.source);
}

function sourceFiles(directory) {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    return entry.isDirectory() ? sourceFiles(path) : entry.isFile() ? [path] : [];
  });
}

test("config plugin returns config unchanged", () => {
  const cfg = { name: "x" };
  assert.equal(withPeriscopiq(cfg), cfg);
});

test("persistence guard detects planted storage API references", () => {
  const plantedSnippet = `
    localStorage.setItem("key", "value");
    sessionStorage.getItem("key");
    AsyncStorage.setItem("key", "value");
    document.cookie = "key=value";
    SharedPreferences.getString("key");
    UserDefaults.standard;
    SecureStore.setItemAsync("key", "value");
    "@react-native-async-storage/async-storage";
  `;
  assert.equal(findForbiddenPersistenceApis(plantedSnippet).length, 8);
});

test("G6 storage-free guard rejects persistence APIs in production files and manifest", () => {
  const srcDirectory = fileURLToPath(new URL("../src/", import.meta.url));
  const packagePath = fileURLToPath(new URL("../package.json", import.meta.url));
  const productionFiles = [...sourceFiles(srcDirectory), packagePath];
  const findings = productionFiles.flatMap((path) =>
    findForbiddenPersistenceApis(readFileSync(path, "utf8")).map((api) => `${path}: ${api}`),
  );
  assert.deepEqual(findings, []);
});

test("adapter forwards the public API without changing arguments or return values", async () => {
  const calls = [];
  const client = new Proxy({}, {
    get: (_, k) => (...a) => {
      calls.push([k, ...a]);
      return k === "variant" ? "control" : k === "flush" ? Promise.resolve() : undefined;
    },
  });
  const a = createExpoAnalytics(client);
  a.view("home");
  a.feature("tutorial.completed", { params: { step: 2 } });
  a.event("purchase.completed", { ts: 1, params: { currency: "usd" } });
  a.value("size", 2, { unit: "kb" });
  a.info("setup.complete", true);
  assert.equal(await a.flush(), undefined);
  a.optOut();
  a.optIn();
  assert.equal(a.variant("checkout", [{ name: "control", weight: 1 }]), "control");
  a.close();
  assert.deepEqual(calls, [
    ["view", "home"],
    ["feature", "tutorial.completed", { params: { step: 2 } }],
    ["event", "purchase.completed", { ts: 1, params: { currency: "usd" } }],
    ["value", "size", 2, { unit: "kb" }],
    ["info", "setup.complete", true],
    ["flush"],
    ["optOut"],
    ["optIn"],
    ["variant", "checkout", [{ name: "control", weight: 1 }]],
    ["close"],
  ]);
});
