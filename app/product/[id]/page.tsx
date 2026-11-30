import { Metadata } from "next";
import { notFound } from "next/navigation";
import { INITIAL_PRODUCTS } from "../../../lib/seed-data";
import ProductClient from "./ProductClient";

export function generateStaticParams() {
  return INITIAL_PRODUCTS.map(({ id }) => ({ id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;
  const product = INITIAL_PRODUCTS.find((p) => p.id === id);

  if (!product) {
    return {
      title: "المنتج غير موجود | دبي ستور Dubai Store",
    };
  }

  const conditionLabel = product.condition === "used" ? "مستعمل كسر زيرو" : "جديد بالضمان";

  return {
    title: `${product.name} (${conditionLabel}) | دبي ستور Dubai Store`,
    description: `${product.description} - متوفر الآن بأفضل سعر رسمي في مصر ${product.price.toLocaleString()} ج.م لدى دبي ستور.`,
    openGraph: {
      title: `${product.name} | دبي ستور Dubai Store`,
      description: product.description,
      images: [
        {
          url: product.images[0],
          width: 800,
          height: 800,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = INITIAL_PRODUCTS.find((p) => p.id === id);

  if (!product) {
    notFound();
  }

  return <ProductClient productId={id} />;
}
