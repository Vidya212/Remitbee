import React from 'react';
import { Container, Box, Typography } from '@mui/material';
import UserList from './pages/UserList';

function App() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ textAlign: 'center', mt: 4, mb: 2 }}>
        <Typography variant="h4" component="h1" gutterBottom>
          RemitBee Users
        </Typography>
        <Typography variant="subtitle1" color="text.secondary">
          User list fetched from jsonplaceholder.typicode.com
        </Typography>
      </Box>

      <UserList />
      <Box sx={{ textAlign: 'center', mt: 6, mb: 4, color: 'text.secondary' }}>
        <Typography variant="caption">
          Developed By Gogula Venkata Sai Vidya
        </Typography>
      </Box>
    </Container>
  );
}

export default App;
