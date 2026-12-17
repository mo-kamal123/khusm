"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, X } from "lucide-react";
import { useScrollLock } from "@/components/providers/SmoothScrollProvider";
import { useTranslation } from "react-i18next";

export default function ProductDetails({ product }) {
  const { t } = useTranslation();
  const dialog = useRef(null);
  const release = useRef(null);
  const lockScroll = useScrollLock();
  useEffect(() => () => release.current?.(), []);

  function openDetails() {
    dialog.current.showModal();
    release.current = lockScroll();
  }
  function closeDetails() {
    release.current?.();
    release.current = null;
  }

  return <>
    <button type="button" className="product-card__action" onClick={openDetails} aria-haspopup="dialog" aria-controls={`details-${product.id}`} aria-label={t("products.viewLabel", { name: product.name })}>{t("products.view")}<ArrowUpRight size={17} aria-hidden="true" /></button>
    <dialog ref={dialog} id={`details-${product.id}`} className="product-details" data-lenis-prevent aria-labelledby={`details-${product.id}-title`} onClose={closeDetails}>
      <button type="button" className="product-details__close" aria-label={t("products.close")} onClick={() => dialog.current.close()}><X size={22} aria-hidden="true" /></button>
      <div className="product-details__media" data-image-type={product.imageType}><Image src={product.detailImage || product.image} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" /></div>
      <div className="product-details__body">
        <p className="product-card__category">{product.category}</p>
        <h2 id={`details-${product.id}-title`}>{product.name}</h2>
        <p className="product-details__description">{product.description}</p>
        {product.features.length > 0 && <ul className="product-details__features" aria-label={t("products.features")}>{product.features.map((feature) => <li key={feature}><Check size={17} aria-hidden="true" />{feature}</li>)}</ul>}
        <a href="#contact" className="product-card__action" onClick={() => { closeDetails(); dialog.current.close(); }}>{t("products.discuss")}<ArrowUpRight size={17} aria-hidden="true" /></a>
      </div>
    </dialog>
  </>;
}
