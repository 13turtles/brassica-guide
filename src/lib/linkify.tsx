import { Fragment, type ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { vegetables } from "@/data/vegetables";

/**
 * Regex source for the ways each vegetable is named in running text (slug -> pattern).
 * Longer / more specific names must be able to win over shorter ones ("napa cabbage" vs
 * "cabbage"); that works because the regex engine takes the leftmost match, and a specific
 * name always starts at or before its generic tail.
 */
const NAMES: Record<string, string> = {
  turnips: "turnips?",
  radishes: "radish(?:es)?",
  broccoli: "broccoli",
  "brussels-sprouts": "brussels sprouts?",
  cabbage: "cabbages?",
  cauliflower: "cauliflowers?",
  kale: "kale",
  arugula: "arugula|rocket|rucola",
  "bok-choy": "bok choy|pak choi",
  horseradish: "horseradish",
  watercress: "watercress",
  "mustard-greens": "mustard greens",
  daikon: "daikon|mooli",
  "napa-cabbage": "napa cabbage",
  kohlrabi: "kohlrabi",
  romanesco: "romanesco",
  wasabi: "wasabi",
  mizuna: "mizuna",
  tatsoi: "tatsoi",
  "collard-greens": "collard greens|collards",
  rutabaga: "rutabagas?|swedes?",
  "kai-lan": "kai-lan",
  "choy-sum": "choy sum",
  komatsuna: "komatsuna",
};

const known = new Set(vegetables.map((v) => v.slug));
const entries = Object.entries(NAMES).filter(([slug]) => known.has(slug));
const lookup = entries.map(([slug, src]) => ({ slug, re: new RegExp(`^(?:${src})$`, "i") }));
const matcher = new RegExp(`\\b(?:${entries.map(([, src]) => `(?:${src})`).join("|")})\\b`, "gi");

/**
 * Renders plain text, turning the FIRST mention of each vegetable into a link to its page.
 * `exclude` skips vegetables that should not link (e.g. the page's own subject).
 */
export function LinkedText({ text, exclude = [] }: { text: string; exclude?: string[] }) {
  const nodes: ReactNode[] = [];
  const linked = new Set(exclude);
  let last = 0;
  matcher.lastIndex = 0;
  for (let m = matcher.exec(text); m; m = matcher.exec(text)) {
    const slug = lookup.find((l) => l.re.test(m![0]))?.slug;
    if (!slug || linked.has(slug)) continue;
    linked.add(slug);
    if (m.index > last) nodes.push(text.slice(last, m.index));
    nodes.push(
      <Link
        key={`${slug}-${m.index}`}
        to="/vegetables/$slug"
        params={{ slug }}
        className="underline decoration-primary/40 underline-offset-2 transition-colors hover:text-primary hover:decoration-primary"
      >
        {m[0]}
      </Link>,
    );
    last = m.index + m[0].length;
  }
  if (last === 0) return <>{text}</>;
  if (last < text.length) nodes.push(text.slice(last));
  return (
    <>
      {nodes.map((n, i) => (
        <Fragment key={i}>{n}</Fragment>
      ))}
    </>
  );
}
