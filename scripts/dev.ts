import english from "../src/en/index.html";
import finnish from "../src/index.html";
import notFound from "../src/404.html";

const server = Bun.serve({
	development: true,
	port: Number(process.env.PORT ?? 3000),
	routes: { "/": finnish, "/en/": english, "/404.html": notFound },
	fetch: () => new Response("Not found", { status: 404 }),
});

console.log(server.url.href);
