import { Link } from 'react-router-dom';
import { Button, Typography, Container, Stack, Card, CardContent, TextField } from '@mui/material';

export default function Home() {
  return (
    <Container sx={{ py: 8 }}>
      <Stack spacing={4} alignItems="center" textAlign="center">
        <Typography variant="h3" component="h1">
          Cookely
        </Typography>
        <Typography variant="h5" color="text.secondary">
          Privacy-first, offline recipe app with meal planning
        </Typography>
        <Card sx={{ maxWidth: 400, width: '100%' }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Get started
            </Typography>
            <Stack spacing={2}>
              <Link href="/login" underline="none">
                <Button variant="contained" size="large">
                  Sign In
                </Button>
              </Link>
              <Link href="/signup" underline="none">
                <Button variant="outlined" size="large">
                  Create Account
                </Button>
              </Link>
            </Stack>
          </CardContent>
        </Card>
        <Typography variant="body2" color="text.secondary">
          Built with Next.js, Firebase, and Capacitor
        </Typography>
      </Stack>
    </Container>
  );
}