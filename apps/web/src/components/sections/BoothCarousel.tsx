import Image from "next/image";
import type { BoothProduct } from "@daihuku/shared-types";

function ProductCard({ product }: { product: BoothProduct }) {
  return (
    <a href={product.url} className="w-48 flex-shrink-0 border p-2 sm:w-56">
      <div className="relative aspect-square bg-gray-100">
        {product.image && (
          <Image
            src={product.image}
            alt={product.title}
            fill
            sizes="(min-width: 640px) 224px, 192px"
            className="object-cover"
          />
        )}
      </div>
      <p className="mt-2 text-sm">{product.title}</p>
      <p className="text-sm text-gray-500">{product.price}</p>
    </a>
  );
}

export default function BoothCarousel({
  products,
}: {
  products: BoothProduct[];
}) {
  // 継ぎ目なくループさせるため、商品リストを2連結してtranslateXで-50%まで流す
  const duration = `${Math.max(products.length * 4, 20)}s`;

  return (
    <section className="flex min-h-full snap-start flex-col justify-center py-16">
      <div className="mx-auto w-full max-w-5xl px-4">
        <h2 className="text-2xl font-bold">BOOTH商品</h2>
      </div>
      {products.length === 0 ? (
        <p className="mt-4 px-4 text-gray-500">商品データなし(API未接続 / 準備中)</p>
      ) : (
        <div className="mt-4 overflow-hidden">
          <div
            className="marquee-track flex w-max gap-4 px-4"
            style={{ animationDuration: duration }}
          >
            {products.map((product) => (
              <ProductCard key={`a-${product.id}`} product={product} />
            ))}
            {products.map((product) => (
              <ProductCard key={`b-${product.id}`} product={product} />
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
