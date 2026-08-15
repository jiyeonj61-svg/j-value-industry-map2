#!/usr/bin/env node

const fs = require("node:fs");
const path = require("node:path");
const ts = require("typescript");

const projectRoot = path.resolve(__dirname, "..");
const sourceRoots = ["app", "components", "data", "lib"];
const errors = [];
let checkedTypeScript = 0;
let checkedTextFiles = 0;

function walk(directory) {
  return fs.readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const fullPath = path.join(directory, entry.name);
    if (entry.isDirectory()) return walk(fullPath);
    return entry.isFile() ? [fullPath] : [];
  });
}

function relative(filePath) {
  return path.relative(projectRoot, filePath).replaceAll(path.sep, "/");
}

function checkBalancedCss(css, filePath) {
  let depth = 0;
  let quote = null;
  let escaped = false;
  let inComment = false;

  for (let index = 0; index < css.length; index += 1) {
    const char = css[index];
    const next = css[index + 1];

    if (inComment) {
      if (char === "*" && next === "/") {
        inComment = false;
        index += 1;
      }
      continue;
    }

    if (!quote && char === "/" && next === "*") {
      inComment = true;
      index += 1;
      continue;
    }

    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === quote) {
        quote = null;
      }
      continue;
    }

    if (char === '"' || char === "'") {
      quote = char;
    } else if (char === "{") {
      depth += 1;
    } else if (char === "}") {
      depth -= 1;
      if (depth < 0) {
        errors.push(`${relative(filePath)}: 닫는 중괄호가 더 많습니다.`);
        return;
      }
    }
  }

  if (inComment) errors.push(`${relative(filePath)}: 닫히지 않은 CSS 주석이 있습니다.`);
  if (quote) errors.push(`${relative(filePath)}: 닫히지 않은 CSS 문자열이 있습니다.`);
  if (depth !== 0) errors.push(`${relative(filePath)}: CSS 중괄호 균형 오류 (${depth}).`);
}

for (const root of sourceRoots) {
  for (const filePath of walk(path.join(projectRoot, root))) {
    if (!/\.(ts|tsx|css)$/.test(filePath)) continue;
    const source = fs.readFileSync(filePath, "utf8");
    checkedTextFiles += 1;

    if (source.length > 0 && !source.endsWith("\n")) {
      errors.push(`${relative(filePath)}: 파일 끝 개행이 없습니다.`);
    }
    if (/\r\n/.test(source)) {
      errors.push(`${relative(filePath)}: CRLF 대신 LF를 사용해 주세요.`);
    }
    const trailingWhitespaceLine = source.split("\n").findIndex((line) => /[ \t]+$/.test(line));
    if (trailingWhitespaceLine >= 0) {
      errors.push(`${relative(filePath)}:${trailingWhitespaceLine + 1}: 줄 끝 공백이 있습니다.`);
    }

    if (filePath.endsWith(".css")) {
      checkBalancedCss(source, filePath);
      continue;
    }

    checkedTypeScript += 1;
    const kind = filePath.endsWith(".tsx") ? ts.ScriptKind.TSX : ts.ScriptKind.TS;
    const sourceFile = ts.createSourceFile(filePath, source, ts.ScriptTarget.ES2022, true, kind);
    for (const diagnostic of sourceFile.parseDiagnostics) {
      const message = ts.flattenDiagnosticMessageText(diagnostic.messageText, "\n");
      const position = typeof diagnostic.start === "number"
        ? sourceFile.getLineAndCharacterOfPosition(diagnostic.start)
        : { line: 0, character: 0 };
      errors.push(`${relative(filePath)}:${position.line + 1}:${position.character + 1}: ${message}`);
    }
  }
}

for (const jsonFile of ["package.json", "tsconfig.json"]) {
  const filePath = path.join(projectRoot, jsonFile);
  try {
    JSON.parse(fs.readFileSync(filePath, "utf8"));
  } catch (error) {
    errors.push(`${jsonFile}: JSON 파싱 실패 - ${error instanceof Error ? error.message : error}`);
  }
}

if (errors.length > 0) {
  console.error(`소스 린트 실패 (${errors.length}건)`);
  for (const error of errors) console.error(`- ${error}`);
  process.exit(1);
}

console.log(`소스 린트 통과: TypeScript/TSX ${checkedTypeScript}개, 전체 텍스트 소스 ${checkedTextFiles}개`);
