import type { ImgHTMLAttributes } from 'react';
import { shopifyImage } from '../data';

const WIDTHS = [165, 360, 533, 720, 940, 1066];

interface ImgProps extends ImgHTMLAttributes<HTMLImageElement> {
  src: string;
  alt: string;
  widths?: number[];
  defaultWidth?: number;
}

export default function Img({
  src,
  alt,
  widths = WIDTHS,
  defaultWidth = 720,
  sizes = '(min-width:1100px) 535px, (min-width:750px) calc((100vw - 130px)/2), calc((100vw - 50px)/2)',
  loading = 'lazy',
  ...rest
}: ImgProps) {
  const isShopify = src.includes('cdn.shopify.com') || src.includes('redflame.in/cdn/');
  const srcSet = isShopify
    ? widths.map((w) => `${shopifyImage(src, w)} ${w}w`).join(', ')
    : undefined;
  const resolvedSrc = isShopify ? shopifyImage(src, defaultWidth) : src;

  return (
    <img
      src={resolvedSrc}
      srcSet={srcSet}
      sizes={srcSet ? sizes : undefined}
      alt={alt}
      loading={loading}
      {...rest}
    />
  );
}
