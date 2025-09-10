import { Metadata } from 'next';
import { Container, Typography, Box } from '@mui/material';

import { useSimpleTodoMvpStore } from '@/store/module';

export const metadata: Metadata = {
  title: 'simple-todo-mvp',
  description: 'AI生成的simple-todo-mvp应用',
};

export default function SimpleTodoMvpPage() {
  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Typography variant="h2" component="h1" gutterBottom>
          simple-todo-mvp
        </Typography>
        
        <Typography variant="body1" color="text.secondary" paragraph>
          欢迎使用AI生成的simple-todo-mvp应用
        </Typography>
        
        
      </Box>
    </Container>
  );
}
