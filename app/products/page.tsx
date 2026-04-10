import ProductsList from "@/components/ProductsList";
import { productsData } from "@/data/products";
export default function ProductsPage() {
  return (
    <div>
      <h1>Tất cả sản phẩm</h1>
      <ProductsList data={productsData} />
    </div>
  );
}