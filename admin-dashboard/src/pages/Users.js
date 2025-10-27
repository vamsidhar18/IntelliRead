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
  Avatar,
  LinearProgress
} from '@mui/material';
import {
  Search as SearchIcon,
  Add as AddIcon,
  Edit as EditIcon,
  Delete as DeleteIcon,
  Block as BlockIcon,
  Person as PersonIcon
} from '@mui/icons-material';
import { DataGrid } from '@mui/x-data-grid';

const Users = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [openDialog, setOpenDialog] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);

  // Mock user data with reading preferences
  const [users, setUsers] = useState([
    {
      id: '1',
      username: 'bookworm_sarah',
      email: 'sarah@example.com',
      firstName: 'Sarah',
      lastName: 'Johnson',
      role: 'Reader',
      active: true,
      joinDate: '2023-01-15',
      booksRead: 47,
      favoriteGenres: ['Fiction', 'Mystery'],
      readingStreak: 23,
      avatar: 'https://via.placeholder.com/40x40?text=SJ'
    },
    {
      id: '2',
      username: 'tech_reader_mike',
      email: 'mike@example.com',
      firstName: 'Mike',
      lastName: 'Chen',
      role: 'Reader',
      active: true,
      joinDate: '2023-02-20',
      booksRead: 32,
      favoriteGenres: ['Technology', 'Science'],
      readingStreak: 15,
      avatar: 'https://via.placeholder.com/40x40?text=MC'
    },
    {
      id: '3',
      username: 'librarian_emma',
      email: 'emma@intelliread.com',
      firstName: 'Emma',
      lastName: 'Wilson',
      role: 'Librarian',
      active: true,
      joinDate: '2022-11-10',
      booksRead: 156,
      favoriteGenres: ['Biography', 'History', 'Fiction'],
      readingStreak: 89,
      avatar: 'https://via.placeholder.com/40x40?text=EW'
    },
    {
      id: '4',
      username: 'casual_reader_bob',
      email: 'bob@example.com',
      firstName: 'Bob',
      lastName: 'Smith',
      role: 'Reader',
      active: false,
      joinDate: '2023-05-12',
      booksRead: 8,
      favoriteGenres: ['Fiction'],
      readingStreak: 0,
      avatar: 'https://via.placeholder.com/40x40?text=BS'
    }
  ]);

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setOpenDialog(true);
  };

  const handleToggleUserStatus = (userId) => {
    setUsers(users.map(user => 
      user.id === userId ? { ...user, active: !user.active } : user
    ));
  };

  const handleDeleteUser = (userId) => {
    setUsers(users.filter(user => user.id !== userId));
  };

  const filteredUsers = users.filter(user =>
    user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    user.lastName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const columns = [
    {
      field: 'avatar',
      headerName: 'Avatar',
      width: 80,
      renderCell: (params) => (
        <Avatar src={params.value} sx={{ width: 40, height: 40 }}>
          {params.row.firstName[0]}{params.row.lastName[0]}
        </Avatar>
      )
    },
    {
      field: 'username',
      headerName: 'Username',
      width: 180,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2" fontWeight="bold">
            {params.value}
          </Typography>
          <Typography variant="caption" color="textSecondary">
            {params.row.firstName} {params.row.lastName}
          </Typography>
        </Box>
      )
    },
    {
      field: 'email',
      headerName: 'Email',
      width: 200
    },
    {
      field: 'role',
      headerName: 'Role',
      width: 120,
      renderCell: (params) => (
        <Chip
          label={params.value}
          color={params.value === 'Librarian' ? 'primary' : 'default'}
          size="small"
        />
      )
    },
    {
      field: 'booksRead',
      headerName: 'Books Read',
      width: 100,
      renderCell: (params) => (
        <Typography variant="body2" fontWeight="bold">
          {params.value}
        </Typography>
      )
    },
    {
      field: 'readingStreak',
      headerName: 'Streak',
      width: 100,
      renderCell: (params) => (
        <Box>
          <Typography variant="body2">{params.value} days</Typography>
          <LinearProgress 
            variant="determinate" 
            value={Math.min(params.value, 100)} 
            sx={{ width: '100%', mt: 0.5 }}
            color={params.value > 30 ? 'success' : 'primary'}
          />
        </Box>
      )
    },
    {
      field: 'favoriteGenres',
      headerName: 'Favorite Genres',
      width: 200,
      renderCell: (params) => (
        <Box>
          {params.value.slice(0, 2).map((genre, index) => (
            <Chip
              key={index}
              label={genre}
              size="small"
              variant="outlined"
              sx={{ mr: 0.5, mb: 0.5 }}
            />
          ))}
          {params.value.length > 2 && (
            <Typography variant="caption" color="textSecondary">
              +{params.value.length - 2} more
            </Typography>
          )}
        </Box>
      )
    },
    {
      field: 'active',
      headerName: 'Status',
      width: 100,
      renderCell: (params) => (
        <Chip
          label={params.value ? 'Active' : 'Inactive'}
          color={params.value ? 'success' : 'default'}
          size="small"
        />
      )
    },
    {
      field: 'joinDate',
      headerName: 'Joined',
      width: 120
    },
    {
      field: 'actions',
      headerName: 'Actions',
      width: 150,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <IconButton
            size="small"
            onClick={() => handleEditUser(params.row)}
            color="primary"
          >
            <EditIcon />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => handleToggleUserStatus(params.row.id)}
            color={params.row.active ? 'warning' : 'success'}
          >
            <BlockIcon />
          </IconButton>
          <IconButton
            size="small"
            onClick={() => handleDeleteUser(params.row.id)}
            color="error"
          >
            <DeleteIcon />
          </IconButton>
        </Box>
      )
    }
  ];

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          User Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => {
            setSelectedUser(null);
            setOpenDialog(true);
          }}
        >
          Add User
        </Button>
      </Box>

      <Paper sx={{ p: 3 }}>
        <Box mb={3}>
          <TextField
            fullWidth
            placeholder="Search users by username, email, or name..."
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
            rows={filteredUsers}
            columns={columns}
            pageSize={10}
            rowsPerPageOptions={[10, 25, 50]}
            checkboxSelection
            disableSelectionOnClick
            rowHeight={80}
            sx={{
              '& .MuiDataGrid-cell:hover': {
                color: 'primary.main',
              },
            }}
          />
        </Box>
      </Paper>

      {/* User Dialog */}
      <Dialog open={openDialog} onClose={() => setOpenDialog(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedUser ? 'Edit User' : 'Add New User'}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ pt: 2 }}>
            <TextField
              fullWidth
              label="Username"
              defaultValue={selectedUser?.username || ''}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Email"
              type="email"
              defaultValue={selectedUser?.email || ''}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="First Name"
              defaultValue={selectedUser?.firstName || ''}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Last Name"
              defaultValue={selectedUser?.lastName || ''}
              sx={{ mb: 2 }}
            />
            <TextField
              fullWidth
              label="Role"
              defaultValue={selectedUser?.role || 'Reader'}
              sx={{ mb: 2 }}
            />
            {!selectedUser && (
              <TextField
                fullWidth
                label="Password"
                type="password"
                sx={{ mb: 2 }}
              />
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpenDialog(false)}>
            Cancel
          </Button>
          <Button variant="contained" onClick={() => setOpenDialog(false)}>
            {selectedUser ? 'Update' : 'Create'}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Users;