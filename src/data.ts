// Loads and sorts the content collections once, for all pages.
import { getCollection } from 'astro:content';
import { existsSync } from 'node:fs';

const idNum = (id: string) => Number(id.replace(/\D/g, ''));
const typeOrder = { journal: 0, proceedings: 1, preprint: 2 } as const;

export async function getPublications() {
  const all = await getCollection('publications');
  return all.sort(
      (a, b) =>
        b.data.year - a.data.year ||
        typeOrder[a.data.type] - typeOrder[b.data.type] ||
        idNum(b.id) - idNum(a.id),
    );
}

export async function getLectures() {
  const all = await getCollection('lectures');
  return all.sort((a, b) => b.data.date.localeCompare(a.data.date) || b.id.localeCompare(a.id));
}

export async function getProjects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

export async function getSkills() {
  return getCollection('skills');
}

export async function getRankings() {
  return (await getCollection('rankings')).sort((a, b) => a.data.rank - b.data.rank || b.data.docs - a.data.docs);
}

export async function getSongs() {
  const all = await getCollection('songs');
  return all.sort((a, b) => b.data.date.localeCompare(a.data.date) || b.id.localeCompare(a.id));
}

export async function getMedia() {
  const all = await getCollection('media');
  return all.sort((a, b) => b.data.date.localeCompare(a.data.date) || b.id.localeCompare(a.id));
}

// Illustration for a paper, if one was made: public/images/papers/<id>.webp (paths are relative to the project root).
export function paperImage(id: string) {
  return existsSync(`public/images/papers/${id}.webp`) ? `/images/papers/${id}.webp` : undefined;
}

export function pubLink(p: { doi?: string; url?: string }) {
  return p.doi ? `https://doi.org/${p.doi}` : p.url;
}

// Places the user spoke in, international first (for the marquee).
const COUNTRY = /^(Spain|Argentina|Germany|UK|France|Italy|Switzerland|USA|Texas|Hungary|Israel|New Mexico|Czech Republic|Portugal|Latvia|Sweden|Mexico)$/;
const INSTITUTION = /(University|Faculty|Network|College|Institute|Hospital|Center|Centre|Hotel|Virtual|Ltd)/;
export function places(talks: Awaited<ReturnType<typeof getLectures>>) {
  const out: string[] = [];
  const ordered = [...talks].sort((a, b) => (a.data.scope === b.data.scope ? 0 : a.data.scope === 'international' ? -1 : 1));
  for (const x of ordered) {
    const parts = x.data.location.split(',').map((s) => s.replace(/\(.*?\)/g, '').trim()).filter(Boolean);
    if (parts.every((p) => /Virtual/.test(p))) continue;
    const city = parts.filter((p) => !COUNTRY.test(p) && !INSTITUTION.test(p)).at(-1) ?? parts[0];
    if (!out.includes(city)) out.push(city);
  }
  return out;
}

// Short label for a media/talk date: "2026-03" -> "03.2026", "2026" -> "2026".
export function fmtDate(d: string) {
  const [y, m, day] = d.split('-');
  return [day, m, y].filter(Boolean).join('.');
}
