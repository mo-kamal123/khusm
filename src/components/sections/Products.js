import Image from "next/image";
import { ArrowDown } from "lucide-react";
import Container from "@/components/ui/Container";
import ProductsMotion from "@/components/animations/ProductsMotion";
import ProductDetails from "@/components/ui/ProductDetails";
import { products as productAssets } from "@/constants/products";
import { inter, spaceGrotesk } from "@/lib/fonts";

export default function Products({ t }) {
  const productsContent = t("products", { returnObjects: true });
  const products = productAssets.map((item) => ({ ...item, ...productsContent.items[item.id] }));
  const total = String(products.length).padStart(2, "0");
  return (
    <ProductsMotion className={`${spaceGrotesk.variable} ${inter.variable}`}>
      <div className="products__viewport">
        <Container className="products__heading">
          <div><p className="products__eyebrow">{productsContent.eyebrow}</p><h2 id="products-title">{productsContent.title}</h2></div>
          <p className="products__introduction">{productsContent.description}</p>
        </Container>
        <div className="products__window">
          <div className="products__rail">
            {products.map((product, index) => (
              <article key={product.id} className="product-card" data-image-type={product.imageType} data-long-name={product.name.length > 18} aria-labelledby={`product-${product.id}-title`}>
                <div className="product-card__media">
                  <Image src={product.image} alt="" fill sizes="(min-width: 1024px) 72vw, (min-width: 768px) 50vw, 100vw" className="product-card__image" />
                  <span className="product-card__number">{String(index + 1).padStart(2, "0")} / {total}</span>
                </div>
                <div className="product-card__information">
                  <div className="product-card__identity"><p className="product-card__category">{product.category}</p><h3 id={`product-${product.id}-title`}>{product.name}</h3></div>
                  <div className="product-card__details">
                    <p className="product-card__description">{product.description}</p>
                    <ProductDetails product={product} />
                  </div>
                </div>
              </article>     
            ))}
          </div>
        </div>
        <Container className="products__footer">
          <p className="products__hint"><ArrowDown size={15} aria-hidden="true" /><span>{productsContent.scroll}</span></p>
          <div className="products__progress" aria-hidden="true"><span /></div>
          <p className="products__counter" aria-hidden="true"><span className="products__current">01</span><span>/ {total}</span></p>
          <p className="products__fallback-note">{productsContent.note}</p>
        </Container>
      </div>
    </ProductsMotion>
  );
}
