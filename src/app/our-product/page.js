import ProductsPageContent from "@/components/ProductsPageContent";
import { connectDB } from "@/lib/db";
import { getPageMetadata } from "@/lib/meta";
import { ProductIntro } from "../../../server/models/ProductIntro";
import { Product } from "../../../server/models/Product";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export async function generateMetadata() {
  return getPageMetadata("products", {
    title: "Our Products | PRECI-MAC ENGINEERING ENTERPRISES",
    description:
      "Precision machined components, hydraulic gear pump end covers, castings, forgings, and special alloy components.",
  });
}

async function getProductsPageData() {
  try {
    await connectDB();
    const [introDoc, productDocs] = await Promise.all([
      ProductIntro.findOne({ key: "product-intro" }).lean(),
      Product.find({ isActive: { $ne: false } })
        .sort({ sortOrder: 1, createdAt: -1 })
        .lean(),
    ]);

    return {
      intro: introDoc ? JSON.parse(JSON.stringify(introDoc)) : null,
      products: productDocs ? JSON.parse(JSON.stringify(productDocs)) : [],
    };
  } catch (error) {
    console.error("[ProductsPage] Failed to load products data:", error);
    return { intro: null, products: [] };
  }
}

export default async function ProductsPage() {
  const { intro, products } = await getProductsPageData();

  return <ProductsPageContent introData={intro} productsData={products} />;
}
