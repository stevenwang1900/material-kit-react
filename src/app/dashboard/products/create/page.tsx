'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { paths } from '@/paths';

export default function ProductCreatePage(): React.JSX.Element {
  return (
    <Box sx={{ p: 3 }}>
      <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 3 }}>
        <Typography variant="h4">Create Product</Typography>
        <Button variant="outlined" href={paths.dashboard.products}>
          Cancel
        </Button>
      </Stack>

      {/* Product creation form will go here */}
      <Box sx={{ mt: 3 }}>
        <Typography variant="body1">Product creation form goes here</Typography>
        {/* TODO: Implement product creation form */}
      </Box>
    </Box>
  );
}
