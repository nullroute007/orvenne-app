import CategoryPage from "@/components/product/product-card";
import { item } from "@/config/catalog";

export default function Page() {
  return <CategoryPage title="Apparel" items={[
    ...[0, 1, 3].map((n) => item("Jacket", n)),
    ...[0, 2, 5].map((n) => item("Trousers", n)),
  ]} />;
}