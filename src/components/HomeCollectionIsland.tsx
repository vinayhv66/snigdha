'use client';

import React, { useState } from 'react';
import { SignatureCollection } from '@/components/SignatureCollection';
import { QuickViewModal } from '@/components/QuickViewModal';
import { Product } from '@/data/products';

export const HomeCollectionIsland: React.FC = () => {
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  return (
    <>
      <SignatureCollection onQuickView={(prod) => setQuickViewProduct(prod)} />
      {quickViewProduct && (
        <QuickViewModal
          key={quickViewProduct.id}
          product={quickViewProduct}
          onClose={() => setQuickViewProduct(null)}
        />
      )}
    </>
  );
};
