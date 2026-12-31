import { expect, test } from "bun:test";

const PAGES = { en: "src/en/index.html", fi: "src/index.html" } as const;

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
	expect(english).toMatch(/class="language"\s+href="\.\.\/"/);
	expect(finnish).toContain('<html lang="fi">');
	expect(finnish).toMatch(/class="language"\s+href="\.\/en\/"/);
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

const ADDRESSES = {
	fi: "https://finmonte.fi/",
	en: "https://finmonte.fi/en/",
} as const;

test.each([
	["fi", finnish],
	["en", english],
] as const)(
	"%s page gives search engines its own address",
	(language, html) => {
		const address = ADDRESSES[language];
		expect(html).toMatch(
			new RegExp(`rel="canonical"\\s+href="${address}"`),
		);
		expect(html).toMatch(new RegExp(`"og:url"\\s+content="${address}"`));
		for (const [code, url] of [
			...Object.entries(ADDRESSES),
			["x-default", ADDRESSES.fi],
		])
			expect(html).toMatch(
				new RegExp(`hreflang="${code}"\\s+href="${url}"`),
			);
		expect(html).not.toContain("github.io");
		expect(html).not.toContain("noindex");
	},
);

test.each([finnish, english])(
	"structured data repeats the visible company details",
	(html) => {
		const [, json = ""] =
			html.match(
				/<script type="application\/ld\+json">(.*?)<\/script>/s,
			) ?? [];
		const company = JSON.parse(json);
		const body = html.slice(html.indexOf("<body"));
		expect(body).toContain(company.taxID);
		expect(body).toContain(company.employee.name);
		expect(body).toContain(company.address.streetAddress);
		expect(contactLinks(body)).toEqual([
			`tel:${company.telephone}`,
			`mailto:${company.email}`,
		]);
	},
);

test("the sitemap lists every public page and robots.txt points to it", async () => {
	const sitemap = await Bun.file("public/sitemap.xml").text();
	const listed = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map(
		([, url]) => url,
	);
	expect(listed).toEqual(Object.values(ADDRESSES));
	expect(await Bun.file("public/robots.txt").text()).toContain(
		"Sitemap: https://finmonte.fi/sitemap.xml",
	);
});
