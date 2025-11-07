'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardActionArea from '@mui/material/CardActionArea';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';

// Mock data for C端商品展示
const mockProducts = [
  {
    id: '1',
    name: 'iPhone 14 Pro',
    price: 999.99,
    image: '/assets/product-1.png',
    description: 'The latest iPhone from Apple with A16 Bionic chip',
  },
  {
    id: '2',
    name: 'Samsung Galaxy S23',
    price: 799.99,
    image: '/assets/product-2.png',
    description: 'Flagship smartphone from Samsung with stunning display',
  },
  {
    id: '3',
    name: 'Sony WH-1000XM5',
    price: 399.99,
    image: '/assets/product-3.png',
    description: 'Premium noise-canceling headphones with exceptional sound quality',
  },
  {
    id: '4',
    name: 'MacBook Pro 14',
    price: 1999.99,
    image: '/assets/product-4.png',
    description: 'Powerful laptop for professionals with M2 Pro chip',
  },
];

export default function ProductsPage(): React.JSX.Element {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h3" component="h1" sx={{ mb: 4, textAlign: 'center' }}>
        Our Products
      </Typography>
      
      <Grid container spacing={3} sx={{ maxWidth: 1200, mx: 'auto' }}>
        {mockProducts.map((product) => (
          <Grid item xs={12} sm={6} md={4} key={product.id}>
            <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
              <CardActionArea sx={{ flex: 1 }}>
                <CardMedia
                  component="img"
                  height="200"
                  image={product.image}
                  alt={product.name}
                  sx={{ objectFit: 'contain', p: 2 }}
                />
                <CardContent>
                  <Typography gutterBottom variant="h6" component="div">
                    {product.name}
                  </Typography>
                  <Typography variant="h5" color="primary" sx={{ mb: 1 }}>
                    ${product.price.toFixed(2)}
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {product.description}
                  </Typography>
                </CardContent>
              </CardActionArea>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}
