import React from 'react';
import {
  Box,
  Grid,
  Paper,
  Typography,
  Card,
  CardContent,
  LinearProgress
} from '@mui/material';
import {
  MenuBook,
  People,
  Recommend,
  TrendingUp,
  Psychology
} from '@mui/icons-material';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area
} from 'recharts';

const Dashboard = () => {
  // Mock data for charts
  const readingTrends = [
    { month: 'Jan', books: 1200, users: 450, recommendations: 3400 },
    { month: 'Feb', books: 1350, users: 520, recommendations: 3800 },
    { month: 'Mar', books: 1500, users: 680, recommendations: 4200 },
    { month: 'Apr', books: 1400, users: 720, recommendations: 4600 },
    { month: 'May', books: 1800, users: 850, recommendations: 5200 },
    { month: 'Jun', books: 1650, users: 920, recommendations: 5800 },
  ];

  const genreData = [
    { name: 'Fiction', value: 35, color: '#0088FE' },
    { name: 'Non-Fiction', value: 25, color: '#00C49F' },
    { name: 'Science', value: 20, color: '#FFBB28' },
    { name: 'Biography', value: 12, color: '#FF8042' },
    { name: 'Others', value: 8, color: '#8884d8' },
  ];

  const recentActivity = [
    { id: '1', action: 'New book added', book: 'The AI Revolution', time: '2 min ago' },
    { id: '2', action: 'Recommendation generated', user: 'John Doe', time: '5 min ago' },
    { id: '3', action: 'User registered', user: 'Jane Smith', time: '8 min ago' },
    { id: '4', action: 'Book reviewed', book: 'Machine Learning Basics', time: '12 min ago' },
  ];

  const StatCard = ({ title, value, icon, color, change, subtitle }) => (
    <Card sx={{ height: '100%' }}>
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
            <Typography variant="body2" sx={{ color: change > 0 ? 'success.main' : 'error.main' }}>
              {change > 0 ? '+' : ''}{change}% from last month
            </Typography>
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
      <Typography variant="h4" gutterBottom>
        IntelliRead Dashboard
      </Typography>
      
      {/* Stats Cards */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Books"
            value="12,847"
            subtitle="Active catalog"
            icon={<MenuBook sx={{ color: 'white' }} />}
            color="primary.main"
            change={8.2}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Active Users"
            value="3,429"
            subtitle="Reading community"
            icon={<People sx={{ color: 'white' }} />}
            color="success.main"
            change={15.3}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Recommendations"
            value="28,394"
            subtitle="AI-generated"
            icon={<Recommend sx={{ color: 'white' }} />}
            color="info.main"
            change={23.1}
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Accuracy Rate"
            value="87.3%"
            subtitle="ML model performance"
            icon={<Psychology sx={{ color: 'white' }} />}
            color="warning.main"
            change={5.7}
          />
        </Grid>
      </Grid>

      <Grid container spacing={3}>
        {/* Reading Trends */}
        <Grid item xs={12} md={8}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Reading Trends & AI Performance
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={readingTrends}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Area 
                  type="monotone" 
                  dataKey="recommendations" 
                  stackId="1"
                  stroke="#1976d2" 
                  fill="#1976d2" 
                  fillOpacity={0.6}
                  name="Recommendations"
                />
                <Area 
                  type="monotone" 
                  dataKey="books" 
                  stackId="2"
                  stroke="#dc004e" 
                  fill="#dc004e" 
                  fillOpacity={0.6}
                  name="Books Read"
                />
              </AreaChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Genre Distribution */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Popular Genres
            </Typography>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={genreData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {genreData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </Paper>
        </Grid>

        {/* Recent Activity */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              Recent Activity
            </Typography>
            <Box>
              {recentActivity.map((activity) => (
                <Box
                  key={activity.id}
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    py: 1,
                    borderBottom: '1px solid #eee'
                  }}
                >
                  <Box>
                    <Typography variant="body2" fontWeight="bold">
                      {activity.action}
                    </Typography>
                    <Typography variant="caption" color="textSecondary">
                      {activity.book || activity.user}
                    </Typography>
                  </Box>
                  <Typography variant="caption" color="textSecondary">
                    {activity.time}
                  </Typography>
                </Box>
              ))}
            </Box>
          </Paper>
        </Grid>

        {/* System Performance */}
        <Grid item xs={12} md={6}>
          <Paper sx={{ p: 3 }}>
            <Typography variant="h6" gutterBottom>
              AI Model Performance
            </Typography>
            <Box sx={{ mb: 2 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="body2">Recommendation Accuracy</Typography>
                <Typography variant="body2">87%</Typography>
              </Box>
              <LinearProgress variant="determinate" value={87} sx={{ mt: 1 }} color="success" />
            </Box>
            <Box sx={{ mb: 2 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="body2">Response Time</Typography>
                <Typography variant="body2">45ms</Typography>
              </Box>
              <LinearProgress variant="determinate" value={85} sx={{ mt: 1 }} color="primary" />
            </Box>
            <Box sx={{ mb: 2 }}>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="body2">Cache Hit Rate</Typography>
                <Typography variant="body2">92%</Typography>
              </Box>
              <LinearProgress variant="determinate" value={92} sx={{ mt: 1 }} color="info" />
            </Box>
            <Box>
              <Box display="flex" justifyContent="space-between" alignItems="center">
                <Typography variant="body2">User Satisfaction</Typography>
                <Typography variant="body2">94%</Typography>
              </Box>
              <LinearProgress variant="determinate" value={94} sx={{ mt: 1 }} color="success" />
            </Box>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default Dashboard;