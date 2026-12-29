import { expect, test } from "bun:test";

const PAGES = { en: "src/index.html", fi: "src/fi/index.html" } as const;

const english = await Bun.file(PAGES.en).text();
const finnish = await Bun.file(PAGES.fi).text();

/** Tags with their classes and ids, without the parts that differ by language. */
function outline(html: string): string[] {
	const body = html.slice(html.indexOf("<body"));
	return [...body.matchAll(/<([a-z]\w*)([^>]*)>/g)].map(
		([, tag, attributes = ""]) => {
			const names = [
				...attributes.matchAll(/\b(?:class|id)="[^"]*"/g),
			].map(([name]) => name);
			return [tag, ...names].join(" ");
		},
	);
}

function contactLinks(html: string): string[] {
	return [...html.matchAll(/href="((?:tel|mailto):[^"]*)"/g)].map(
		([, href = ""]) => href,
	);
}

test("both languages have the same structure and contact details", () => {
	expect(outline(finnish)).toEqual(outline(english));
	expect(contactLinks(english)).toHaveLength(2);
	expect(contactLinks(finnish)).toEqual(contactLinks(english));
});

test("each page declares its language and links to the other", () => {
	expect(english).toContain('<html lang="en">');
	expect(english).toMatch(/class="language"\s+href="\.\/fi\/"/);
	expect(finnish).toContain('<html lang="fi">');
	expect(finnish).toMatch(/class="language"\s+href="\.\.\/"/);
});

test.each([english, finnish])(
	"in-page links have a target and images have alt text",
	(html) => {
		for (const [, id] of html.matchAll(/href="#([^"]+)"/g))
			expect(html).toContain(`id="${id}"`);
		for (const [image] of html.matchAll(/<img[^>]*>/g))
			expect(image).toMatch(/alt="[^"]+"/);
	},
);
