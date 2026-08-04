import type { BoothProduct } from "@daihuku/shared-types";

export default function BoothCarousel({
  products,
}: {
  products: BoothProduct[];
}) {
  return (
    <section className="flex min-h-full snap-start flex-col justify-center px-4 py-16">
      <div className="mx-auto w-full max-w-5xl">
        <h2 className="text-2xl font-bold">BOOTH商品</h2>
        {products.length === 0 ? (
          <p className="mt-4 text-gray-500">商品データなし(API未接続 / 準備中)</p>
        ) : (
          <div className="mt-4 flex gap-4 overflow-x-auto">
            {products.map((product) => (
              <a
                key={product.id}
                href={product.url}
                className="w-48 flex-shrink-0 border p-2"
              >
                <div className="aspect-square bg-gray-100" />
                <p className="mt-2 text-sm">{product.title}</p>
                <p className="text-sm text-gray-500">{product.price}</p>
              </a>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
