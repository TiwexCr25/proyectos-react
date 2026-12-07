import type { Level, Resource } from "../types/resource";

interface ResourceAuthor {
  name: string
  url?: string
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

export function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every(v => typeof v === "string")
}

export function isLevel(value: unknown): value is Level {
  return (
    value === "basico" ||
    value === "intermedio" ||
    value === "avanzado"
  );
}

export function isNotes(value: unknown): value is string | null {
  return typeof value === "string" || value === null
}

export function isAuthor(value: unknown): value is ResourceAuthor {
  if (!isRecord(value)) return false
  return typeof value.name === "string" &&
    (
      value.url === undefined ||
      typeof value.url === "string"
    )
}

export function isValidKindProperties(value: unknown): boolean {
  if (!isRecord(value)) return false
switch (value.kind) {
  case "article":
    return typeof value.readingMinutes === "number"
  case "video":
    return typeof value.durationSeconds === "number"
  case "course":
    return isStringArray(value.lessons)
  case "podcast":
    return typeof value.durationSeconds === "number"
  default:
    return false
}
}

export function isResource(value: unknown): value is Resource {
  if (!isRecord(value)) return false
  return typeof value.id === "number" &&
  typeof value.title === "string" &&
  typeof value.favorite === "boolean" &&
  isStringArray(value.tags) &&
  isLevel(value.level) &&
  isNotes(value.notes) &&
  isAuthor(value.author) &&
  isValidKindProperties(value)
}

export function isResourceList(value: unknown): value is Resource[] {
  if (!Array.isArray(value)) return false
  return value.every(v => isResource(v))
}

export function testGuardFuncitons() {
    const validArticle = {
    id: 1,
    kind: "article",
    title: "Narrowing en la práctica",
    tags: ["typescript"],
    level: "basico",
    favorite: true,
    author: { name: "Ana" },
    notes: null,
    readingMinutes: 8
  };

  const validVideo = {
    id: 2,
    kind: "video",
    title: "Genéricos sin miedo",
    tags: ["typescript", "genericos"],
    level: "intermedio",
    favorite: false,
    author: { name: "Luis", url: "https://example.com" },
    notes: "Ver dos veces",
    durationSeconds: 840
  };

  const tests = [
    {
      name: "Array con un recurso válido",
      value: [validArticle],
      expected: true
    },
    {
      name: "Array con varios recursos válidos",
      value: [validArticle, validVideo],
      expected: true
    },
    {
      name: "Array vacío",
      value: [],
      expected: true
    },
    {
      name: "Array con un recurso inválido",
      value: [validArticle, { ...validVideo, id: "2" }],
      expected: false
    },
    {
      name: "Array con elementos de tipos diferentes",
      value: [validArticle, "hola", 123],
      expected: false
    },
    {
      name: "Objeto en lugar de array",
      value: validArticle,
      expected: false
    },
    {
      name: "String en lugar de array",
      value: "resources",
      expected: false
    },
    {
      name: "Null",
      value: null,
      expected: false
    }
  ];

  let passed = 0;

  tests.forEach(test => {
    const result = isResourceList(test.value);
    const success = result === test.expected;

    console.log(
      `${success ? "✅ PASS" : "❌ FAIL"} | ${test.name} | Esperado: ${test.expected} | Obtenido: ${result}`
    );

    if (success) passed++;
  });

  console.log(
    `\nResultado isResourceList: ${passed}/${tests.length} pruebas superadas.`
  );
}

/*
export function testGuardFuncitons() {
  const validArticle = {
    id: 1,
    kind: "article",
    title: "Narrowing en la práctica",
    tags: ["typescript"],
    level: "basico",
    favorite: true,
    author: { name: "Ana" },
    notes: null,
    readingMinutes: 8
  };

  const tests = [
    {
      name: "Recurso completo y válido",
      value: validArticle,
      expected: true
    },
    {
      name: "ID como string",
      value: { ...validArticle, id: "1" },
      expected: false
    },
    {
      name: "Author inválido",
      value: { ...validArticle, author: { name: 123 } },
      expected: false
    },
    {
      name: "Kind desconocido",
      value: { ...validArticle, kind: "book" },
      expected: false
    },
    {
      name: "Propiedad específica ausente",
      value: {
        id: 1,
        kind: "article",
        title: "Narrowing en la práctica",
        tags: ["typescript"],
        level: "basico",
        favorite: true,
        author: { name: "Ana" },
        notes: null
      },
      expected: false
    }
  ];

  let passed = 0;

  tests.forEach(test => {
    const result = isResource(test.value);
    const success = result === test.expected;

    console.log(
      `${success ? "✅ PASS" : "❌ FAIL"} | ${test.name} | Esperado: ${test.expected} | Obtenido: ${result}`
    );

    if (success) passed++;
  });

  console.log(`\nResultado final: ${passed}/${tests.length} pruebas superadas.`);
} */

/*export function testGuardFuncitons(){
  // isRecord
  console.log("isRecord - objeto:", isRecord({ id: 1 }));
  console.log("isRecord - null:", isRecord(null));
  console.log("isRecord - array:", isRecord([1, 2, 3]));
  console.log("isRecord - string:", isRecord("hola"));

  // isStringArray
  console.log("isStringArray - válido:", isStringArray(["react", "typescript"]));
  console.log("isStringArray - vacío:", isStringArray([]));
  console.log("isStringArray - mixto:", isStringArray(["react", 123]));
  console.log("isStringArray - string:", isStringArray("react"));

  // isLevel
  console.log("isLevel - basico:", isLevel("basico"));
  console.log("isLevel - intermedio:", isLevel("intermedio"));
  console.log("isLevel - avanzado:", isLevel("avanzado"));
  console.log("isLevel - inválido:", isLevel("experto"));

  // isNotes
  console.log("isNotes - string:", isNotes("Mis notas"));
  console.log("isNotes - null:", isNotes(null));
  console.log("isNotes - number:", isNotes(123));

  // isAuthor
  console.log("isAuthor - válido sin URL:", isAuthor({ name: "Ana" }));
  console.log("isAuthor - válido con URL:", isAuthor({ name: "Luis", url: "https://example.com" }));
  console.log("isAuthor - URL inválida:", isAuthor({ name: "Marta", url: 123 }));
  console.log("isAuthor - nombre inválido:", isAuthor({ name: 123 }));

  // isValidKindProperties
  console.log("isValidKindProperties - article:", isValidKindProperties({ kind: "article", readingMinutes: 8 }));
  console.log("isValidKindProperties - video:", isValidKindProperties({ kind: "video", durationSeconds: 840 }));
  console.log("isValidKindProperties - course:", isValidKindProperties({ kind: "course", lessons: ["JSX", "Props"] }));
  console.log("isValidKindProperties - podcast:", isValidKindProperties({ kind: "podcast", durationSeconds: 1200 }));
  console.log("isValidKindProperties - kind inválido:", isValidKindProperties({ kind: "book" }));
  console.log("isValidKindProperties - propiedad incorrecta:", isValidKindProperties({ kind: "article", readingMinutes: "8" }));
} */