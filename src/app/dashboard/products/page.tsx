'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus';
import { paths } from '@/paths';

// Mock data for products
const mockProducts = [
  {
    id: '1',
    name: 'iPhone 14 Pro',
    category: 'Electronics > Mobile Phones',
    brand: 'Apple',
    mainImage: '/assets/product-1.png',
    minPrice: 999.99,
    totalStock: 100,
    status: 'active',
    updatedAt: new Date('2023-10-15T10:30:00'),
  },
  {
    id: '2',
    name: 'Samsung Galaxy S23',
    category: 'Electronics > Mobile Phones',
    brand: 'Samsung',
    mainImage: '/assets/product-2.png',
    minPrice: 799.99,
    totalStock: 50,
    status: 'inactive',
    updatedAt: new Date('2023-10-14T15:45:00'),
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5',
    category: 'Electronics > Headphones',
    brand: 'Sony',
    mainImage: '/assets/product-3.png',
    minPrice: 399.99,
    totalStock: 200,
    status: 'active',
    updatedAt: new Date('2023-10-13T09:15:00'),
  },
];

export default function ProductsPage(): React.JSX.Element {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4">Products</Typography>
        <Button
          variant="contained"
          startIcon={<PlusIcon />}
          href={paths.dashboard.productCreate}
        >
          Create Product
        </Button>
      </Stack>

      {/* Product table will go here */}
      <Box sx={{ mt: 3 }}>
        <Typography variant="body1">Product list goes here</Typography>
        {/* TODO: Implement product table */}
      </Box>
    </Box>
  );
}
