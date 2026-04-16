import Image from "next/image";
import { BeanProduct } from "@/data/beans";
import { Button } from "./Button";

type ProductCardProps = {
  product: BeanProduct;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group flex h-full flex-col rounded-[0.6rem] border border-espresso/14 bg-paper transition duration-300 hover:-translate-y-1">
      <div className="px-3 pt-3 sm:px-4 sm:pt-4">
        <div className="relative aspect-[3/4] overflow-hidden rounded-[0.4rem] bg-warm-concrete">
          <Image
            src="/images/CoffeeBag.png"
            alt={product.imageLabel}
            fill
            className="object-contain p-3 transition duration-300 group-hover:scale-[1.02] sm:p-4"
            sizes="(min-width: 1280px) 360px, (min-width: 768px) 50vw, 100vw"
          />
        </div>
      </div>
      <div className="flex flex-1 flex-col gap-4 p-4 sm:p-6">
        <div className="space-y-2.5">
          <div className="flex items-start justify-between gap-4">
            <h3 className="font-display text-[1.42rem] leading-[0.94] tracking-[-0.025em] text-espresso sm:text-[1.55rem]">
              {product.name}
            </h3>
            <span className="pt-0.5 text-sm font-semibold text-mob-red">{product.price}</span>
          </div>
          <p className="text-[0.94rem] leading-6 text-charcoal/76">{product.descriptor}</p>
        </div>
        <div className="space-y-1.5 text-[0.92rem] leading-6 text-charcoal/78">
          <p>
            <span className="font-semibold text-espresso">Notes:</span> {product.notes}
          </p>
          <p>
            <span className="font-semibold text-espresso">Best for:</span> {product.bestFor}
          </p>
          <p>
            <span className="font-semibold text-espresso">Roast:</span> {product.roastLevel} | {product.size}
          </p>
        </div>
        <div className="mt-auto pt-2">
          <Button href="/beans" variant="text-link" withArrow>
            View Bag
          </Button>
        </div>
      </div>
    </article>
  );
}
