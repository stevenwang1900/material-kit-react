'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { paths } from '@/paths';

interface ProductEditPageProps {
  params: { id: string };
}

export default function ProductEditPage({ params }: ProductEditPageProps): React.JSX.Element {
  const { id } = params;

  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4">Edit Product</Typography>
        <Stack direction="row" spacing={2}>
          <Button variant="outlined" href={paths.dashboard.products}>
            Cancel
          </Button>
          <Button variant="contained">Save Changes</Button>
        </Stack>
      </Stack>

      {/* Product edit form will go here */}
      <Box sx={{ mt: 3 }}>
        <Typography variant="body1">Editing product with ID: {id}</Typography>
        {/* TODO: Implement product edit form */}
      </Box>
    </Box>
  );
}
