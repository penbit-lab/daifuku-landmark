import Image from "next/image";
import type { BoothProduct } from "@daihuku/shared-types";

function ProductCard({ product }: { product: BoothProduct }) {
  return (
    <a
      href={product.url}
      className="w-48 flex-shrink-0 rounded-2xl border border-brand-pink/50 bg-white p-3 shadow-sm transition-shadow hover:shadow-md sm:w-56"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl bg-brand-pink/20">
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
      <p className="mt-3 text-sm text-brand-charcoal">{product.title}</p>
      <p className="text-sm font-bold text-brand-pink-deep">{product.price}</p>
    </a>
  );
}

// カード1枚分の目安幅+gap(sm:224px+16px)を基準に、画面に収まりきる件数までは
// ループ演出なしで静的表示する(件数が少ないと同じ商品が2回流れて見えるため)
const MARQUEE_MIN_PRODUCTS = 6;

export default function BoothCarousel({
  products,
}: {
  products: BoothProduct[];
}) {
  const shouldLoop = products.length > MARQUEE_MIN_PRODUCTS;
  // 継ぎ目なくループさせるため、商品リストを2連結してtranslateXで-50%まで流す
  const duration = `${Math.max(products.length * 4, 20)}s`;

  return (
    <section id="products" className="bg-brand-pink/25 py-24">
      <div className="mx-auto w-full max-w-5xl px-4">
        <p className="font-[family-name:var(--font-rounded)] text-sm sm:text-base font-bold tracking-widest text-brand-pink-deep">
          PRODUCTS
        </p>
        <h2 className="mt-2 font-[family-name:var(--font-rounded)] text-3xl font-black text-brand-charcoal sm:text-4xl md:text-5xl">
          商品紹介
        </h2>
      </div>
      {products.length === 0 ? (
        <p className="mt-6 px-4 text-brand-charcoal/60">
          商品データなし(準備中)
        </p>
      ) : shouldLoop ? (
        <div className="mt-8 overflow-hidden">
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
      ) : (
        <div className="mx-auto mt-8 flex w-full max-w-5xl flex-wrap justify-center gap-4 px-4">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
