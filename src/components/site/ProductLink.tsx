import type { ComponentPropsWithoutRef } from 'react';
import { Link } from 'react-router-dom';
import type { CatalogProduct } from '@/data/catalog';

type ProductLinkProps = Omit<ComponentPropsWithoutRef<'a'>, 'href'> & { product: CatalogProduct };

/** Opens a product: its own address in a new tab, or a page of this site in place. */
const ProductLink = ({ product, children, ...props }: ProductLinkProps) =>
  product.internal ? (
    <Link to={product.url} {...props}>
      {children}
    </Link>
  ) : (
    <a href={product.url} target="_blank" rel="noopener noreferrer" {...props}>
      {children}
    </a>
  );

export default ProductLink;
