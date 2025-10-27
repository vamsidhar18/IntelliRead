import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Button,
  TextField,
  InputAdornment,
  Chip,
  Card,
  CardContent,
  Grid,
  Avatar,
  LinearProgress,
  IconButton,
  Tooltip
} from '@mui/material';
import {
  Search as SearchIcon,
  Psychology as AIIcon,
  TrendingUp as TrendingIcon,
  Refresh as RefreshIcon,
  Star as StarIcon,
  Person as PersonIcon,
  MenuBook as BookIcon
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

const Recommendations = () => {
  const [searchTerm, setSearchTerm] = useState('');

  // Mock recommendation data
  const [recommendations] = useState([
    {
      id: '1',
      userId: 'user_001',
      userName: 'Sarah Johnson',
      bookId: 'book_123',
      bookTitle: 'The AI Revolution',
      bookAuthor: 'Dr. Sarah Chen',
      confidence: 0.92,
      reason: 'Based on reading history in Technology genre',
      status: 'Clicked',
      generatedAt: '2024-01-20 10:30',
      clickedAt: '2024-01-20 14:15',
      genre: 'Technology'
    },
    {
      id: '2',
      userId: 'user_002',
      userName: 'Mike Chen',
      bookId: 'book_456',
      bookTitle: 'Data Science Handbook',
      bookAuthor: 'Dr. Emily Johnson',
      confidence: 0.89,
      reason: 'Similar users also liked this book',
      status: 'Pending',
      generatedAt: '2024-01-20 11:45',
      clickedAt: null,
      genre: 'Technology'
    },
    {
      id: '3',
      userId: 'user_003',
      userName: 'Emma Wilson',
      bookId: 'book_789',
      bookTitle: 'The Great Gatsby',
      bookAuthor: 'F. Scott Fitzgerald',
      confidence: 0.76,
      reason: 'High rating in Fiction category',
      status: 'Dismissed',
      generatedAt: '2024-01-20 09:20',
      clickedAt: null,
      genre: 'Fiction'
    },
    {
      id: '4',
      userId: 'user_001',
      userName: 'Sarah Johnson',
      bookId: 'book_321',
      bookTitle: 'Machine Learning Fundamentals',
      bookAuthor: 'Prof. John Smith',
      confidence: 0.94,
      reason: 'Perfect match based on AI preferences',
      status: 'Clicked',
      generatedAt: '2024-01-20 08:15',
      clickedAt: '2024-01-20 12:30',
      genre: 'Technology'
    }
  ]);

  // Mock analytics data
  const analyticsData = {
    totalRecommendations: 15847,
    clickRate: 23.4,
    avgConfidence: 0.847,
    topGenre: 'Technology'
  };

  const filteredRecommendations = recommendations.filter(rec =>
    rec.userName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rec.bookTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
    rec.bookAuthor.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      field: 'userName',
      headerName: 'User',
      width: 150,
      renderCell: (params) => (
        <Box display="flex" alignItems="center">
          <Avatar sx={{ width: 32, height: 32, mr: 1 }}>
            {params.value.split(' ').map(n => n[0]).join('')}
          </Avatar>
          <Typography variant="body2">{params.value}</Typography>
        </Box>
      )
    },
    {
      field: 'bookTitle',
      headerName: 'Recommended Book',
      width: 250,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" fontWeight="bold">
            {params.value}
          </Typography>
          <Typography variant="caption" color="textSecondary">
            by {params.row.bookAuthor}
          </Typography>
        </Box>
      )
    },
    {
      field: 'confidence',
      headerName: 'AI Confidence',
      width: 150,
      renderCell: (params) => (
        <Box>
          <Box display="flex" alignItems="center" mb={0.5}>
            <Typography variant="body2" fontWeight="bold">
              {(params.value * 100).toFixed(1)}%
            </Typography>
          </Box>
          <LinearProgress 
            variant="determinate" 
            value={params.value * 100} 
            sx={{ width: '100%' }}
            color={params.value > 0.8 ? 'success' : params.value > 0.6 ? 'primary' : 'warning'}
          />
        </Box>
      )
    },
    {
      field: 'reason',
      headerName: 'Reason',
      width: 200,
      renderCell: (params) => (
        <Tooltip title={params.value}>
          <Typography variant="body2" noWrap>
            {params.value}
          </Typography>
        </Tooltip>
      )
    },
    {
      field: 'status',
      headerName: 'Status',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={
            params.value === 'Clicked' ? 'success' :
            params.value === 'Pending' ? 'primary' : 'default'
          }
          size="small"
        />
      )
    },
    {
      field: 'genre',
      headerName: 'Genre',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          variant="outlined"
          size="small"
        />
      )
    },
    {
      field: 'generatedAt',
      headerName: 'Generated',
      width: 140
    }
  ];

  const StatCard = ({ title, value, icon, color, subtitle }) => (
    <Card>
      <CardContent>
        <Box display="flex" alignItems="center" justifyContent="space-between">
          <Box>
            <Typography color="textSecondary" gutterBottom variant="body2">
              {title}
            </Typography>
            <Typography variant="h4" component="h2">
              {value}
            </Typography>
            {subtitle && (
              <Typography variant="body2" color="textSecondary">
                {subtitle}
              </Typography>
            )}
          </Box>
          <Box
            sx={{
              backgroundColor: color,
              borderRadius: '50%',
              p: 1,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            {icon}
          </Box>
        </Box>
      </CardContent>
    </Card>
  );

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          AI Recommendations
        </Typography>
        <Button
          variant="contained"
          startIcon={<RefreshIcon />}
          onClick={() => window.location.reload()}
        >
          Refresh Data
        </Button>
      </Box>

      {/* Analytics Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Recommendations"
            value={analyticsData.totalRecommendations.toLocaleString()}
            subtitle="Generated by AI"
            icon={<AIIcon sx={{ color: 'white' }} />}
            color="primary.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Click Rate"
            value={`${analyticsData.clickRate}%`}
            subtitle="User engagement"
            icon={<TrendingIcon sx={{ color: 'white' }} />}
            color="success.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Avg Confidence"
            value={`${(analyticsData.avgConfidence * 100).toFixed(1)}%`}
            subtitle="AI accuracy"
            icon={<StarIcon sx={{ color: 'white' }} />}
            color="info.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Top Genre"
            value={analyticsData.topGenre}
            subtitle="Most recommended"
            icon={<BookIcon sx={{ color: 'white' }} />}
            color="warning.main"
          />
        </Grid>
      </Grid>

      <Paper sx={{ p: 3 }}>
        <Box mb={3}>
          <TextField
            fullWidth
            placeholder="Search recommendations by user, book, or author..."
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

        <Box sx={{ height: 600, width: '100%' }}>
          <DataGrid
            rows={filteredRecommendations}
            columns={columns}
            pageSize={10}
            rowsPerPageOptions={[10, 25, 50]}
            checkboxSelection
            disableSelectionOnClick
            sx={{
              '& .MuiDataGrid-cell:hover': {
                color: 'primary.main',
              },
            }}
          />
        </Box>
      </Paper>
    </Box>
  );
};

export default Recommendations;