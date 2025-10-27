import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Rating
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Visibility as ViewIcon,
  GridView as GridViewIcon,
  List as ListViewIcon,
  MenuBook as BookIcon
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

const Books = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [viewMode, setViewMode] = useState('grid');

  // Mock book data
  const [books, setBooks] = useState([
    {
      id: '1',
      title: 'The AI Revolution',
      author: 'Dr. Sarah Chen',
      isbn: '978-0123456789',
      genre: 'Technology',
      rating: 4.5,
      reviews: 234,
      status: 'Available',
      image: 'https://via.placeholder.com/200x300?text=AI+Revolution',
      description: 'A comprehensive guide to artificial intelligence and its impact on society.',
      publishedDate: '2023-01-15',
      pages: 320
    },
    {
      id: '2',
      title: 'Machine Learning Fundamentals',
      author: 'Prof. John Smith',
      isbn: '978-0987654321',
      genre: 'Technology',
      rating: 4.2,
      reviews: 189,
      status: 'Available',
      image: 'https://via.placeholder.com/200x300?text=ML+Fundamentals',
      description: 'Learn the basics of machine learning with practical examples.',
      publishedDate: '2023-03-20',
      pages: 450
    },
    {
      id: '3',
      title: 'The Great Gatsby',
      author: 'F. Scott Fitzgerald',
      isbn: '978-0743273565',
      genre: 'Fiction',
      rating: 4.0,
      reviews: 1205,
      status: 'Available',
      image: 'https://via.placeholder.com/200x300?text=Great+Gatsby',
      description: 'A classic American novel set in the Jazz Age.',
      publishedDate: '1925-04-10',
      pages: 180
    },
    {
      id: '4',
      title: 'Data Science Handbook',
      author: 'Dr. Emily Johnson',
      isbn: '978-1234567890',
      genre: 'Technology',
      rating: 4.7,
      reviews: 456,
      status: 'Low Stock',
      image: 'https://via.placeholder.com/200x300?text=Data+Science',
      description: 'Complete guide to data science methodologies and tools.',
      publishedDate: '2023-06-12',
      pages: 520
    }
  ]);

  const handleEditBook = (book) => {
    setSelectedBook(book);
    setOpenDialog(true);
  };

  const handleDeleteBook = (bookId) => {
    setBooks(books.filter(book => book.id !== bookId));
  };

  const filteredBooks = books.filter(book =>
    book.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.author.toLowerCase().includes(searchTerm.toLowerCase()) ||
    book.genre.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      field: 'image',
      headerName: 'Cover',
      width: 80,
      renderCell: (params) => (
        <img
          src={params.value}
          alt={params.row.title}
          style={{ width: 40, height: 60, objectFit: 'cover', borderRadius: 4 }}
        />
      )
    },
    {
      field: 'title',
      headerName: 'Title',
      width: 250,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" fontWeight="bold">
            {params.value}
          </Typography>
          <Typography variant="caption" color="textSecondary">
            by {params.row.author}
          </Typography>
        </Box>
      )
    },
    {
      field: 'genre',
      headerName: 'Genre',
      width: 120
    },
    {
      field: 'rating',
      headerName: 'Rating',
      width: 120,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <Rating value={params.value} readOnly size="small" />
          <Typography variant="caption" sx={{ ml: 1 }}>
            ({params.row.reviews})
          </Typography>
        </Box>
      )
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={params.value === 'Available' ? 'success' : 'warning'}
          size="small"
        />
      )
    },
    {
      field: 'publishedDate',
      headerName: 'Published',
      width: 120
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 120,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <IconButton
            size="small"
            onClick={() => handleEditBook(params.row)}
            color="primary"
          >
            <EditIcon />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => handleDeleteBook(params.row.id)}
            color="error"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      )
    }
  ];

  const BookCard = ({ book }) => (
    <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <CardMedia
        component="img"
        height="200"
        image={book.image}
        alt={book.title}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Typography gutterBottom variant="h6" component="div" noWrap>
          {book.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
          by {book.author}
        </Typography>
        <Box display="flex" alignItems="center" sx={{ mb: 1 }}>
          <Rating value={book.rating} readOnly size="small" />
          <Typography variant="caption" sx={{ ml: 1 }}>
            ({book.reviews})
          </Typography>
        </Box>
        <Chip
          label={book.genre}
          size="small"
          variant="outlined"
          sx={{ mb: 1 }}
        />
        <Typography variant="body2" color="text.secondary" noWrap>
          {book.description}
        </Typography>
      </CardContent>
      <CardActions>
        <IconButton
          size="small"
          onClick={() => handleEditBook(book)}
          color="primary"
        >
          <EditIcon />
        </IconButton>
        <IconButton
          size="small"
          onClick={() => handleDeleteBook(book.id)}
          color="error"
        >
          <DeleteIcon />
        </IconButton>
        <Chip
          label={book.status}
          color={book.status === 'Available' ? 'success' : 'warning'}
          size="small"
        />
      </CardActions>
    </Card>
  );

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          Book Management
        </Typography>
        <Box display="flex" gap={1}>
          <IconButton
            onClick={() => setViewMode('grid')}
            color={viewMode === 'grid' ? 'primary' : 'default'}
          >
            <GridViewIcon />
          </IconButton>
          <IconButton
            onClick={() => setViewMode('table')}
            color={viewMode === 'table' ? 'primary' : 'default'}
          >
            <ListViewIcon />
          </IconButton>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={() => {
              setSelectedBook(null);
              setOpenDialog(true);
            }}
          >
            Add Book
          </Button>
        </Box>
      </Box>

      <Paper sx={{ p: 3 }}>
        <Box mb={3}>
          <TextField
            fullWidth
            placeholder="Search books by title, author, or genre..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
        </Box>

        {viewMode === 'table' ? (
          <Box sx={{ height: 600, width: '100%' }}>
            <DataGrid
              rows={filteredBooks}
              columns={columns}
              pageSize={10}
              rowsPerPageOptions={[10, 25, 50]}
              checkboxSelection
              disableSelectionOnClick
              rowHeight={80}
            />
          </Box>
        ) : (
          <Grid container spacing={3}>
            {filteredBooks.map((book) => (
              <Grid item xs={12} sm={6} md={4} lg={3} key={book.id}>
                <BookCard book={book} />
              </Grid>
            ))}
          </Grid>
        )}
      </Paper>

      {/* Book Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {selectedBook ? 'Edit Book' : 'Add New Book'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <Grid container spacing={2}>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Title"
                  defaultValue={selectedBook?.title || ''}
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Author"
                  defaultValue={selectedBook?.author || ''}
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="ISBN"
                  defaultValue={selectedBook?.isbn || ''}
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Genre</InputLabel>
                  <Select
                    defaultValue={selectedBook?.genre || 'Fiction'}
                    label="Genre"
                  >
                    <MenuItem value="Fiction">Fiction</MenuItem>
                    <MenuItem value="Technology">Technology</MenuItem>
                    <MenuItem value="Science">Science</MenuItem>
                    <MenuItem value="Biography">Biography</MenuItem>
                    <MenuItem value="History">History</MenuItem>
                  </Select>
                </FormControl>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Description"
                  multiline
                  rows={3}
                  defaultValue={selectedBook?.description || ''}
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Pages"
                  type="number"
                  defaultValue={selectedBook?.pages || ''}
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Published Date"
                  type="date"
                  defaultValue={selectedBook?.publishedDate || ''}
                  InputLabelProps={{ shrink: true }}
                  sx={{ mb: 2 }}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Cover Image URL"
                  defaultValue={selectedBook?.image || ''}
                  sx={{ mb: 2 }}
                />
              </Grid>
            </Grid>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>
            Cancel
          </Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            {selectedBook ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Books;