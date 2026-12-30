// Checks the built site before it goes live: every page, link, picture and
// redirect. It only reads pages, and never sends the enquiry form.
import { existsSync, readFileSync } from "node:fs";
import { checkSite } from "./site.mjs";

const attribute = (tag, name) =>
  tag.match(new RegExp(`\\s${name}="([^"]*)"`))?.[1]?.replaceAll("&amp;", "&");
const tags = (html, name) => html.match(new RegExp(`<${name}\\s[^>]*>`, "g"));

await checkSite(3210, async ({ origin, paths, report }) => {
  const ids = new Map();
  const links = new Map();
  const pictures = new Map();

  for (const path of paths) {
    const response = await fetch(origin + path);
    const html = await response.text();
    if (response.status !== 200) {
      report(`${path} answers ${response.status}`);
      continue;
    }
    const metas = tags(html, "meta") ?? [];
    const meta = (key) =>
      metas.some(
        (tag) =>
          [attribute(tag, "name"), attribute(tag, "property")].includes(key) &&
          attribute(tag, "content"),
      );
    if (!/<title>[^<]+<\/title>/.test(html)) report(`${path} has no title`);
    if (!meta("description")) report(`${path} has no description`);
    if (!meta("og:image")) report(`${path} has no share image`);
    if (!/<link rel="canonical"/.test(html))
      report(`${path} has no canonical address`);
    const headings = html.match(/<h1[\s>]/g)?.length ?? 0;
    if (headings !== 1) report(`${path} has ${headings} main headings, not 1`);

    ids.set(
      path,
      new Set([...html.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1])),
    );
    for (const tag of tags(html, "a") ?? []) {
      const href = attribute(tag, "href");
      if (!href) report(`${path} has a link that goes nowhere`);
      else if (/^[/#]/.test(href))
        links.set(new URL(href, origin + path).href, path);
    }
    for (const tag of tags(html, "img") ?? []) {
      if (attribute(tag, "alt") === undefined)
        report(`${path} has a picture without alternative text`);
      const src = new URL(attribute(tag, "src"), origin);
      pictures.set(src.searchParams.get("url") ?? src.pathname, path);
    }
  }

  for (const [picture, path] of pictures)
    if (picture.startsWith("/") && !existsSync(`public${picture}`))
      report(`${path} uses a missing picture: ${picture}`);

  for (const [link, path] of links) {
    const { pathname, hash } = new URL(link);
    if (!ids.has(pathname) && (await fetch(link)).status !== 200)
      report(`${path} links to a missing page: ${pathname}`);
    if (hash && ids.has(pathname) && !ids.get(pathname).has(hash.slice(1)))
      report(`${path} links to a missing section: ${pathname}${hash}`);
  }

  const redirects = readFileSync("lib/redirects.ts", "utf8").matchAll(
    /"([^"]+\.html)": "([^"]+)"/g,
  );
  let redirectCount = 0;
  for (const [, page, destination] of redirects) {
    redirectCount++;
    const response = await fetch(`${origin}/${encodeURIComponent(page)}`, {
      redirect: "manual",
    });
    const [path, section] = destination.split("#");
    if (response.status !== 308 || !ids.has(path))
      report(`The old address /${page} does not lead to ${path}`);
    else if (section && !ids.get(path).has(section))
      report(`The old address /${page} leads to a missing section`);
  }

  if ((await fetch(`${origin}/no-such-page`)).status !== 404)
    report("A missing page does not answer 404");

  console.log(
    `Checked ${paths.length} pages, ${links.size} links, ${pictures.size} pictures and ${redirectCount} redirects.`,
  );
});
