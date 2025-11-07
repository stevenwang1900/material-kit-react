'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Grid from '@mui/material/Grid';
import Link from 'next/link';

// Mock data for featured products
const featuredProducts = [
  {
    id: '1',
    name: 'iPhone 14 Pro',
    price: 999.99,
    image: '/assets/product-1.png',
  },
  {
    id: '2',
    name: 'Samsung Galaxy S23',
    price: 799.99,
    image: '/assets/product-2.png',
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5',
    price: 399.99,
    image: '/assets/product-3.png',
  },
];

export default function HomePage(): React.JSX.Element {
  return (
    <Box sx={{ minHeight: '100vh' }}>
      {/* Hero section */}
      <Box sx={{ bgcolor: 'primary.light', py: 8, px: 2, textAlign: 'center' }}>
        <Typography variant="h2" component="h1" sx={{ mb: 2, color: 'white' }}>
          Welcome to Our E-Commerce Store
        </Typography>
        <Typography variant="h5" sx={{ mb: 4, color: 'white' }}>
          Discover the best products at unbeatable prices
        </Typography>
        <Button variant="contained" size="large" href="/products" sx={{ mr: 2 }}>
          Browse Products
        </Button>
        <Button variant="outlined" size="large" href="/dashboard" sx={{ color: 'white', borderColor: 'white' }}>
          Dashboard
        </Button>
      </Box>

      {/* Featured products section */}
      <Box sx={{ py: 8, px: 2 }}>
        <Box sx={{ maxWidth: 1200, mx: 'auto' }}>
          <Typography variant="h3" component="h2" sx={{ mb: 4, textAlign: 'center' }}>
            Featured Products
          </Typography>
          
          <Grid container spacing={3}>
            {featuredProducts.map((product) => (
              <Grid item xs={12} sm={6} md={4} key={product.id}>
                <Link href={`/products/${product.id}`} style={{ textDecoration: 'none' }}>
                  <Box
                    sx={{
                      border: '1px solid #eee',
                      borderRadius: 2,
                      padding: 2,
                      textAlign: 'center',
                      transition: 'all 0.3s',
                      '&:hover': {
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
                      },
                    }}
                  >
                    <Box
                      component="img"
                      src={product.image}
                      alt={product.name}
                      sx={{ height: 200, objectFit: 'contain', mb: 2 }}
                    />
                    <Typography variant="h6" sx={{ mb: 1, color: 'text.primary' }}>
                      {product.name}
                    </Typography>
                    <Typography variant="h5" color="primary">
                      ${product.price.toFixed(2)}
                    </Typography>
                  </Box>
                </Link>
              </Grid>
            ))}
          </Grid>

          {/* View all products button */}
          <Box sx={{ mt: 6, textAlign: 'center' }}>
            <Button variant="contained" size="large" href="/products">
              View All Products
            </Button>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
