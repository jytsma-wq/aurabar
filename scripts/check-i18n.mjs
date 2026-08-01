import fs from "node:fs";
import path from "node:path";
import process from "node:process";
import ts from "typescript";

const root = process.cwd();
const locales = ["en", "ka", "tr", "ru"];
const failures = [];

function fail(message) {
  failures.push(message);
}

function propertyName(property) {
  if (
    ts.isStringLiteral(property.name) ||
    ts.isNumericLiteral(property.name) ||
    ts.isIdentifier(property.name)
  ) {
    return property.name.text;
  }

  return property.name.getText();
}

function evaluate(node, file, currentPath = "") {
  if (ts.isStringLiteral(node) || ts.isNoSubstitutionTemplateLiteral(node)) {
    return node.text;
  }

  if (ts.isNumericLiteral(node)) {
    return Number(node.text);
  }

  if (node.kind === ts.SyntaxKind.TrueKeyword) {
    return true;
  }

  if (node.kind === ts.SyntaxKind.FalseKeyword) {
    return false;
  }

  if (node.kind === ts.SyntaxKind.NullKeyword) {
    return null;
  }

  if (
    ts.isAsExpression(node) ||
    ts.isSatisfiesExpression(node) ||
    ts.isParenthesizedExpression(node)
  ) {
    return evaluate(node.expression, file, currentPath);
  }

  if (ts.isArrayLiteralExpression(node)) {
    return node.elements.map((item, index) =>
      evaluate(item, file, `${currentPath}[${index}]`),
    );
  }

  if (ts.isObjectLiteralExpression(node)) {
    const result = {};
    const seen = new Set();

    for (const property of node.properties) {
      if (!ts.isPropertyAssignment(property)) {
        fail(`${file}: unsupported property at ${currentPath}`);
        continue;
      }

      const name = propertyName(property);
      const nextPath = currentPath ? `${currentPath}.${name}` : name;

      if (seen.has(name)) {
        fail(`${file}: duplicate key ${nextPath}`);
      }

      seen.add(name);
      result[name] = evaluate(property.initializer, file, nextPath);
    }

    return result;
  }

  fail(`${file}: unsupported value at ${currentPath}: ${node.getText()}`);
  return undefined;
}

function readVariable(relativeFile, variableName) {
  const file = path.join(root, relativeFile);
  const source = fs.readFileSync(file, "utf8");
  const parsed = ts.createSourceFile(
    file,
    source,
    ts.ScriptTarget.Latest,
    true,
    ts.ScriptKind.TS,
  );

  for (const diagnostic of parsed.parseDiagnostics) {
    fail(`${relativeFile}: parse error ${diagnostic.messageText}`);
  }

  for (const statement of parsed.statements) {
    if (!ts.isVariableStatement(statement)) {
      continue;
    }

    for (const declaration of statement.declarationList.declarations) {
      if (
        ts.isIdentifier(declaration.name) &&
        declaration.name.text === variableName &&
        declaration.initializer
      ) {
        return {
          data: evaluate(declaration.initializer, relativeFile, variableName),
          source,
        };
      }
    }
  }

  fail(`${relativeFile}: variable ${variableName} not found`);
  return { data: {}, source };
}

function flatten(value, currentPath = "", result = new Map()) {
  if (Array.isArray(value)) {
    value.forEach((item, index) =>
      flatten(item, `${currentPath}[${index}]`, result),
    );
  } else if (value && typeof value === "object") {
    for (const [key, item] of Object.entries(value)) {
      flatten(item, currentPath ? `${currentPath}.${key}` : key, result);
    }
  } else {
    result.set(currentPath, value);
  }

  return result;
}

function compareLocaleShapes(label, values, { allowEmpty = false } = {}) {
  const flattened = Object.fromEntries(
    locales.map((locale) => [locale, flatten(values[locale] ?? {})]),
  );
  const reference = flattened.en;

  for (const locale of locales) {
    const current = flattened[locale];

    for (const [key, expected] of reference) {
      if (!current.has(key)) {
        fail(`${label}.${locale}: missing ${key}`);
        continue;
      }

      const actual = current.get(key);

      if (typeof actual !== typeof expected) {
        fail(`${label}.${locale}: type mismatch at ${key}`);
      }

      if (!allowEmpty && typeof actual === "string" && actual.trim() === "") {
        fail(`${label}.${locale}: empty value at ${key}`);
      }
    }

    for (const key of current.keys()) {
      if (!reference.has(key)) {
        fail(`${label}.${locale}: unexpected ${key}`);
      }
    }
  }

  return reference.size;
}

const translationFile = readVariable("src/lib/translations.ts", "translations");
const menuFile = readVariable("src/lib/drink-menu.ts", "drinkMenus");
const translationCount = compareLocaleShapes("translations", translationFile.data);
const menuCount = compareLocaleShapes("drinkMenus", menuFile.data, {
  allowEmpty: true,
});

for (const locale of locales) {
  for (const [tab, categories] of Object.entries(menuFile.data[locale] ?? {})) {
    for (const [categoryIndex, category] of categories.entries()) {
      for (const [itemIndex, item] of category.items.entries()) {
        if (!item.name.trim()) {
          fail(`drinkMenus.${locale}.${tab}[${categoryIndex}].items[${itemIndex}]: empty name`);
        }

        if (!/^\d+(?:-\d+)? GEL$/.test(item.price)) {
          fail(`drinkMenus.${locale}.${tab}[${categoryIndex}].items[${itemIndex}]: invalid price`);
        }
      }
    }
  }
}

const forbiddenPatterns = [
  /gezelschap/iu,
  /гезельсчап/iu,
  /სასამართლო/iu,
  /სასწაული/iu,
  /დარჩია/iu,
  /იშხით/iu,
  /მრამასი/iu,
  /Karakoke/u,
  /Goruntule/u,
  /\b(?:Gurcu|Fici|Siseli|Uluslararasi|Belcika|Yumusak|Karisimlari|Diger|Gazsiz)\b/u,
  /Аура-опыт/iu,
  /бисерт/iu,
];

for (const pattern of forbiddenPatterns) {
  for (const [file, source] of [
    ["src/lib/translations.ts", translationFile.source],
    ["src/lib/drink-menu.ts", menuFile.source],
  ]) {
    if (pattern.test(source)) {
      fail(`${file}: forbidden mistranslation ${pattern}`);
    }
  }
}

const publicSources = [
  "src/components/Navigation.tsx",
  "src/components/Hero.tsx",
  "src/components/Events.tsx",
  "src/components/Gallery.tsx",
  "src/components/Location.tsx",
].map((relativeFile) => [
  relativeFile,
  fs.readFileSync(path.join(root, relativeFile), "utf8"),
]);
const forbiddenLiterals = [
  />Language</,
  /title="Aura Bar Location/,
  /label: '(?:MON|TUE|WED|THU|FRI|SAT|SUN)'/,
  /<span className="sr-only">Close<\/span>/,
];

for (const [file, source] of publicSources) {
  for (const pattern of forbiddenLiterals) {
    if (pattern.test(source)) {
      fail(`${file}: hardcoded public copy ${pattern}`);
    }
  }
}

if (failures.length > 0) {
  console.error(`i18n check failed with ${failures.length} issue(s):`);
  failures.forEach((message) => console.error(`- ${message}`));
  process.exit(1);
}

console.log(
  `i18n check passed: ${locales.length} locales, ${translationCount} copy values, ${menuCount} menu values`,
);
