// Assigns every built page to exactly one template family and prints the counts.
// Usage: node docs/branding/tools/inventory-check.mjs dist
// Exits 1 if any page is unassigned, or if English and Spanish counts differ.
import fs from "node:fs";
import path from "node:path";

const dist = process.argv[2] || "dist";
const walk = (d, out = []) => {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) walk(p, out);
    else if (e.name === "index.html" || (d === dist && e.name === "404.html")) out.push(p);
  }
  return out;
};

// Spanish folder names mapped to their English twins so one rule set serves both.
const twin = {
  categoria: "category",
  clases: "classes",
  curso: "course",
  cursos: "courses",
  guia: "guide",
  "indice-del-sitio": "site-index",
  "ingles-para-empresas-guadalajara": "corporate-english-training-guadalajara",
  "para-rh": "for-hr-managers",
  recursos: "resources",
  reservar: "book",
  servicios: "services",
  testimonios: "testimonials",
};
const corporateService = new Set(["corporate-package", "paquete-corporativo"]);

function family(parts) {
  const [a, b, c] = parts;
  const top = twin[a] || a;
  if (!a) return "01 Homepage";
  if (top === "services")
    return corporateService.has(b) ? "03 Corporate pages" : "02 Coaching service pages";
  if (["for-hr-managers", "corporate-english-training-guadalajara", "guide"].includes(top))
    return "03 Corporate pages";
  if (["book", "contact", "thank-you"].includes(top)) return "04 Booking and contact";
  if (top === "about") return "05 About";
  if (top === "testimonials") return "06 Testimonials";
  if (top === "faqs") return "07 FAQ";
  if (top === "courses" || top === "classes") return "08 Course libraries";
  if (top === "course") {
    if (!c) return "09 Course overviews";
    if (/exam|examen/.test(parts.slice(2).join("/"))) return "11 Final exams";
    return "10 Lessons, scenarios, drills and references";
  }
  if (top === "assessments") return "12 Quiz and assessment landings";
  if (top === "quiz") {
    if (parts.includes("question") || parts.includes("pregunta")) return "13 Quiz question screens";
    if (parts.some((p) => /^(results|resultados|report|reporte)$/.test(p)))
      return "14 Quiz results and reports";
    return "12 Quiz and assessment landings";
  }
  if (top === "blog")
    return !b || /^\d+$/.test(b) ? "15 Blog lists and categories" : "16 Blog articles";
  if (top === "category") return "15 Blog lists and categories";
  if (top === "resources") return b ? "18 Free resource pages" : "17 Free resource directory";
  if (top === "legal") return "19 Legal";
  if (["site-index", "404", "chat", "chat-test"].includes(top)) return "20 Utility";
  if (top === "meme-portfolio") return "21 Meme gallery";
  return null;
}

const counts = {};
const loose = [];
for (const f of walk(dist)) {
  const rel = path
    .relative(dist, f)
    .replace(/\\/g, "/")
    .replace(/\/?index\.html$/, "");
  const parts = rel.split("/").filter(Boolean);
  const lang = parts[0];
  let fam;
  if (lang === "en" || lang === "es") fam = family(parts.slice(1));
  else
    fam =
      parts[0] === "dev"
        ? "90 Internal developer pages"
        : parts[0] === "print"
          ? "91 Print sheets"
          : rel === "404.html"
            ? "92 Root not-found page"
            : null;
  if (!fam) {
    loose.push(rel);
    continue;
  }
  const key = lang === "en" || lang === "es" ? lang : "other";
  counts[fam] ??= { en: 0, es: 0, other: 0 };
  counts[fam][key]++;
}

let total = 0,
  bad = loose.length;
for (const k of Object.keys(counts).sort()) {
  const { en, es, other } = counts[k];
  total += en + es + other;
  const flag = en !== es ? "  <-- languages differ" : "";
  if (en !== es) bad++;
  console.log(
    `${k.padEnd(48)} en ${String(en).padStart(3)}  es ${String(es).padStart(3)}  other ${String(other).padStart(2)}${flag}`,
  );
}
console.log(`TOTAL ${total}  unassigned ${loose.length}`);
for (const l of loose) console.log("  unassigned:", l);
process.exit(bad ? 1 : 0);
