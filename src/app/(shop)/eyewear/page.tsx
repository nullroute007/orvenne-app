import CategoryPage from "@/components/product/product-card";
import { item } from "@/config/catalog";

export default function Page() {
  return <CategoryPage title="Eyewear" items={[0, 1, 2].map((n) => item("Glasses", n))} />;
}