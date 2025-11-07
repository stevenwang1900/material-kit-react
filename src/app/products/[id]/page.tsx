'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Grid from '@mui/material/Grid';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';

interface ProductDetailPageProps {
  params: { id: string };
}

// Mock data for product details
const mockProductDetails = {
  '1': {
    id: '1',
    name: 'iPhone 14 Pro',
    price: 999.99,
    marketPrice: 1099.99,
    image: '/assets/product-1.png',
    images: ['/assets/product-1.png', '/assets/product-2.png', '/assets/product-3.png'],
    description: 'The latest iPhone from Apple with A16 Bionic chip',
    specs: [
      { name: 'Screen', value: '6.1-inch Super Retina XDR display' },
      { name: 'Chip', value: 'A16 Bionic' },
      { name: 'Camera', value: '48MP main camera' },
      { name: 'Battery', value: 'Up to 23 hours video playback' },
      { name: 'Storage', value: '128GB, 256GB, 512GB, 1TB' },
    ],
  },
  '2': {
    id: '2',
    name: 'Samsung Galaxy S23',
    price: 799.99,
    marketPrice: 899.99,
    image: '/assets/product-2.png',
    images: ['/assets/product-2.png', '/assets/product-3.png', '/assets/product-4.png'],
    description: 'Flagship smartphone from Samsung with stunning display',
    specs: [
      { name: 'Screen', value: '6.1-inch Dynamic AMOLED 2X display' },
      { name: 'Chip', value: 'Snapdragon 8 Gen 2' },
      { name: 'Camera', value: '50MP main camera' },
      { name: 'Battery', value: 'Up to 22 hours video playback' },
      { name: 'Storage', value: '128GB, 256GB' },
    ],
  },
};

export default function ProductDetailPage({ params }: ProductDetailPageProps) {
  const { id } = params;
  const product = mockProductDetails[id as keyof typeof mockProductDetails];

  if (!product) {
    return (
      <Box sx={{ p: 3, textAlign: 'center' }}>
        <Typography variant="h4" sx={{ mb: 2 }}>Product Not Found</Typography>
        <Typography variant="body1">The product you are looking for does not exist.</Typography>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3, maxWidth: 1200, mx: 'auto' }}>
      <Grid container spacing={3}>
        {/* Product images */}
        <Grid item xs={12} md={6}>
          <Card>
            <CardMedia
              component="img"
              height="400"
              image={product.image}
              alt={product.name}
              sx={{ objectFit: 'contain', p: 2 }}
            />
          </Card>
          
          {/* Thumbnail images */}
          <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
            {product.images.map((img, index) => (
              <Box
                key={index}
                component="img"
                src={img}
                alt={`${product.name} - ${index + 1}`}
                sx={{ width: 80, height: 80, objectFit: 'contain', border: '1px solid #ccc', borderRadius: 1, cursor: 'pointer' }}
              />
            ))}
          </Box>
        </Grid>

        {/* Product details */}
        <Grid item xs={12} md={6}>
          <Box sx={{ mb: 3 }}>
            <Typography variant="h3" component="h1" sx={{ mb: 1 }}>
              {product.name}
            </Typography>
            
            <Box sx={{ display: 'flex', gap: 2, alignItems: 'center', mb: 2 }}>
              <Typography variant="h4" color="primary">
                ${product.price.toFixed(2)}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ textDecoration: 'line-through' }}>
                ${product.marketPrice.toFixed(2)}
              </Typography>
            </Box>

            <Divider sx={{ mb: 2 }} />

            <Typography variant="body1" sx={{ mb: 3 }}>
              {product.description}
            </Typography>

            {/* Purchase buttons */}
            <Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
              <Button variant="contained" size="large" sx={{ flex: 1 }}>
                Add to Cart
              </Button>
              <Button variant="outlined" size="large">
                Buy Now
              </Button>
            </Box>

            <Divider sx={{ mb: 2 }} />

            {/* Product specifications */}
            <Typography variant="h6" sx={{ mb: 2 }}>Specifications</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: 1 }}>
              {product.specs.map((spec, index) => (
                <React.Fragment key={index}>
                  <Typography variant="body2" color="text.secondary">
                    {spec.name}
                  </Typography>
                  <Typography variant="body2">{spec.value}</Typography>
                </React.Fragment>
              ))}
            </Box>
          </Box>
        </Grid>
      </Grid>

      {/* Product description */}
      <Box sx={{ mt: 5 }}>
        <Typography variant="h5" sx={{ mb: 2 }}>Description</Typography>
        <Typography variant="body1">
          {product.description}
        </Typography>
      </Box>
    </Box>
  );
}
