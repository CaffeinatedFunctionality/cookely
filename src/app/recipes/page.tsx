import { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Button, 
  Table, 
  TableBody, 
  TableCell, 
  TableContainer, 
  TableHead, 
  TableRow, 
  Paper, 
  Typography, 
  CircularProgress,
  Container
} from '@mui/material';
import { useAuth } from '@/context/AuthContext';
import { useCollection } from '@/hooks/firestore';

export default function RecipesPage() {
  const { user } = useAuth();
  const { data: recipes, loading } = useCollection('recipes', 
    user?.id ? [['userId', '==', user.id]] : [] 
  );

  if (loading) {
    return (
      <Container sx={{ py: 8 }}>
        <Typography align="center">Loading recipes...</Typography>
        <CircularProgress />
      </Container>
    );
  }

  if (!user) {
    return (
      <Container sx={{ py: 8 }}>
        <Typography align="center">Please sign in to view your recipes</Typography>
        <Link href="/login">
          <Button variant="contained">Sign In</Button>
        </Link>
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Typography variant="h4" gutterBottom>
        My Recipes
      </Typography>
      <Button 
        variant="contained" 
        component={Link} 
        href="/recipes/new"
        sx={{ mb: 3 }}
      >
        Add New Recipe
      </Button>
      {recipes.length === 0 ? (
        <Typography align="center" color="text.secondary">
          You haven't added any recipes yet. Click "Add New Recipe" to get started!
        </Typography>
      ) : (
        <TableContainer component={Paper}>
          <Table sx={{ minWidth: 650 }} aria-label="simple table">
            <TableHead>
              <TableRow>
                <TableCell>Title</TableCell>
                <TableCell align="right">Prep Time</TableCell>
                <TableCell align="right">Cook Time</TableCell>
                <TableCell align="right">Servings</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {recipes.map((recipe) => (
                <TableRow key={recipe.id}>
                  <TableCell component={Link} href={`/recipes/${recipe.id}`}>
                    {recipe.title}
                  </TableCell>
                  <TableCell align="right">{recipe.prepTime} min</TableCell>
                  <TableCell align="right">{recipe.cookTime} min</TableCell>
                  <TableCell align="right">{recipe.servings}</TableCell>
                  <TableCell align="center">
                    <Button size="small" component={Link} href={`/recipes/${recipe.id}/edit`}>
                      Edit
                    </Button>
                    <Button 
                      size="small" 
                      variant="outlined" 
                      onClick={(e) => {
                        e.stopPropagation();
                        // TODO: Implement delete
                        alert('Delete functionality coming soon');
                      }}
                    >
                      Delete
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      )}
    </Container>
  );
}