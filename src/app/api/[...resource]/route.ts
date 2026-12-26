import { categories, findProducts, products } from "@/lib/store";

export async function GET(request: Request, { params }: RouteContext<"/api/[...resource]">) {
  const { resource } = await params;
  const route = resource.join("/");
  const query = new URL(request.url).searchParams;
  if (route === "health") return Response.json({ status: "ok", catalogSource: "sample" });
  if (route === "categories") return Response.json({ data: categories });
  if (route === "products" || route === "search") return Response.json({ data: findProducts(query, query.get("category") ?? ""), source: "sample" });
  if (resource[0] === "products" && resource.length === 2) {
    const item = products.find((product) => product.slug === resource[1]);
    if (item) return Response.json({ data: item, source: "sample" });
  }
  return Response.json({ error: "Resource not found" }, { status: 404 });
}
