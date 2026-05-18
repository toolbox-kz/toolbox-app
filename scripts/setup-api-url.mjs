import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const mode = process.argv[2] ?? "lan";
const port = process.argv[3] ?? "3000";
const forceRewrite = process.argv.includes("--force");

const ENV_KEY = "EXPO_PUBLIC_API_BASE_URL";

const resolveLanIp = () => {
  const interfaces = os.networkInterfaces();

  for (const network of Object.values(interfaces)) {
    if (!network) {
      continue;
    }

    for (const address of network) {
      if (address.family === "IPv4" && !address.internal) {
        return address.address;
      }
    }
  }

  throw new Error("Не удалось определить локальный IP компьютера");
};

const readConfiguredApiUrl = (envPath) => {
  if (!fs.existsSync(envPath)) {
    return null;
  }

  const envContents = fs.readFileSync(envPath, "utf8");
  const match = envContents.match(
    new RegExp(`^\\s*${ENV_KEY}=([^\\n\\r#]+)`, "m"),
  );

  return match?.[1]?.trim() ?? null;
};

const host = mode === "localhost" ? "localhost" : resolveLanIp();
const envPath = path.resolve(process.cwd(), ".env");
const envValue = `EXPO_PUBLIC_API_BASE_URL=http://${host}:${port}\n`;
const configuredApiUrl = readConfiguredApiUrl(envPath);

if (configuredApiUrl && !forceRewrite) {
  console.log(
    `Сохраняю существующий frontend API URL: ${configuredApiUrl}. ` +
      `Если нужно обновить автоматически, запустите скрипт с --force.`,
  );
  process.exit(0);
}

fs.writeFileSync(envPath, envValue, "utf8");

console.log(`Настроен frontend API URL: http://${host}:${port}`);
