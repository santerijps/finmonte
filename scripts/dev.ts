import english from "../src/index.html";
import finnish from "../src/fi/index.html";

const server = Bun.serve({
	development: true,
	port: Number(process.env.PORT ?? 3000),
	routes: { "/": english, "/fi/": finnish },
	fetch: () => new Response("Not found", { status: 404 }),
});

console.log(server.url.href);
