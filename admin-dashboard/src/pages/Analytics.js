import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Tabs,
  Tab
} from '@mui/material';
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
  Area,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar
} from 'recharts';

const Analytics = () => {
  const [timeRange, setTimeRange] = useState('7days');
  const [tabValue, setTabValue] = useState(0);

  // Mock analytics data
  const readingTrends = [
    { date: '2024-01-14', books: 1200, users: 450, recommendations: 3400, accuracy: 85 },
    { date: '2024-01-15', books: 1350, users: 520, recommendations: 3800, accuracy: 87 },
    { date: '2024-01-16', books: 1500, users: 680, recommendations: 4200, accuracy: 89 },
    { date: '2024-01-17', books: 1400, users: 720, recommendations: 4600, accuracy: 86 },
    { date: '2024-01-18', books: 1800, users: 850, recommendations: 5200, accuracy: 91 },
    { date: '2024-01-19', books: 1650, users: 920, recommendations: 5800, accuracy: 88 },
    { date: '2024-01-20', books: 1900, users: 1050, recommendations: 6200, accuracy: 92 }
  ];

  const genrePopularity = [
    { name: 'Technology', value: 35, growth: 15 },
    { name: 'Fiction', value: 28, growth: 8 },
    { name: 'Science', value: 18, growth: 12 },
    { name: 'Biography', value: 12, growth: -2 },
    { name: 'History', value: 7, growth: 5 }
  ];

  const userEngagement = [
    { month: 'Jul', newUsers: 120, activeUsers: 1200, retention: 78 },
    { month: 'Aug', newUsers: 150, activeUsers: 1350, retention: 82 },
    { month: 'Sep', newUsers: 180, activeUsers: 1530, retention: 85 },
    { month: 'Oct', newUsers: 200, activeUsers: 1730, retention: 87 },
    { month: 'Nov', newUsers: 250, activeUsers: 1980, retention: 89 },
    { month: 'Dec', newUsers: 300, activeUsers: 2280, retention: 91 },
    { month: 'Jan', newUsers: 350, activeUsers: 2630, retention: 93 }
  ];

  const aiPerformance = [
    { metric: 'Accuracy', value: 92, fullMark: 100 },
    { metric: 'Speed', value: 95, fullMark: 100 },
    { metric: 'Relevance', value: 88, fullMark: 100 },
    { metric: 'Diversity', value: 85, fullMark: 100 },
    { metric: 'Coverage', value: 90, fullMark: 100 },
    { metric: 'Novelty', value: 82, fullMark: 100 }
  ];

  const readingPatterns = [
    { hour: '6AM', fiction: 20, nonFiction: 15, technology: 5 },
    { hour: '9AM', fiction: 35, nonFiction: 45, technology: 25 },
    { hour: '12PM', fiction: 50, nonFiction: 40, technology: 30 },
    { hour: '3PM', fiction: 45, nonFiction: 35, technology: 40 },
    { hour: '6PM', fiction: 60, nonFiction: 25, technology: 35 },
    { hour: '9PM', fiction: 80, nonFiction: 20, technology: 15 },
    { hour: '12AM', fiction: 40, nonFiction: 10, technology: 8 }
  ];

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  const StatCard = ({ title, value, change, color }) => (
    <Card>
      <CardContent>
        <Typography color="textSecondary" gutterBottom variant="body2">
          {title}
        </Typography>
        <Typography variant="h4" component="h2" sx={{ color }}>
          {value}
        </Typography>
        <Typography variant="body2" sx={{ color: change > 0 ? 'success.main' : 'error.main' }}>
          {change > 0 ? '+' : ''}{change}% vs last period
        </Typography>
      </CardContent>
    </Card>
  );

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4">
          Analytics & Insights
        </Typography>
        <FormControl sx={{ minWidth: 120 }}>
          <InputLabel>Time Range</InputLabel>
          <Select
            value={timeRange}
            label="Time Range"
            onChange={(e) => setTimeRange(e.target.value)}
          >
            <MenuItem value="7days">Last 7 Days</MenuItem>
            <MenuItem value="30days">Last 30 Days</MenuItem>
            <MenuItem value="90days">Last 90 Days</MenuItem>
            <MenuItem value="1year">Last Year</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Key Metrics */}
      <Grid container spacing={3} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Total Books Read"
            value="47,293"
            change={18.5}
            color="primary.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="AI Recommendations"
            value="156,847"
            change={25.3}
            color="success.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="Recommendation Accuracy"
            value="92.3%"
            change={5.7}
            color="info.main"
          />
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <StatCard
            title="User Engagement"
            value="87.4%"
            change={12.1}
            color="warning.main"
          />
        </Grid>
      </Grid>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="Reading Analytics" />
          <Tab label="AI Performance" />
          <Tab label="User Behavior" />
          <Tab label="Content Analytics" />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        <Grid container spacing={3}>
          {/* Reading Trends */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Reading Trends & AI Recommendations
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={readingTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Area 
                    type="monotone" 
                    dataKey="recommendations" 
                    stackId="1"
                    stroke="#1976d2" 
                    fill="#1976d2" 
                    fillOpacity={0.6}
                    name="AI Recommendations"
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
                    data={genrePopularity}
                    cx="50%"
                    cy="50%"
                    outerRadius={80}
                    dataKey="value"
                    label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  >
                    {genrePopularity.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Reading Patterns */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Daily Reading Patterns by Genre
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={readingPatterns}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="hour" />
                  <YAxis />
                  <Tooltip />
                  <Area type="monotone" dataKey="fiction" stackId="1" stroke="#8884d8" fill="#8884d8" name="Fiction" />
                  <Area type="monotone" dataKey="nonFiction" stackId="1" stroke="#82ca9d" fill="#82ca9d" name="Non-Fiction" />
                  <Area type="monotone" dataKey="technology" stackId="1" stroke="#ffc658" fill="#ffc658" name="Technology" />
                </AreaChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Grid container spacing={3}>
          {/* AI Performance Radar */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                AI Model Performance Metrics
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <RadarChart data={aiPerformance}>
                  <PolarGrid />
                  <PolarAngleAxis dataKey="metric" />
                  <PolarRadiusAxis angle={90} domain={[0, 100]} />
                  <Radar
                    name="Performance"
                    dataKey="value"
                    stroke="#1976d2"
                    fill="#1976d2"
                    fillOpacity={0.3}
                  />
                  <Tooltip />
                </RadarChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Accuracy Trends */}
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                AI Accuracy Over Time
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={readingTrends}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis domain={[80, 95]} />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="accuracy" 
                    stroke="#00C49F" 
                    strokeWidth={3}
                    name="Accuracy %"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <Grid container spacing={3}>
          {/* User Growth */}
          <Grid item xs={12} md={8}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                User Growth & Retention
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={userEngagement}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Line 
                    type="monotone" 
                    dataKey="newUsers" 
                    stroke="#1976d2" 
                    strokeWidth={2}
                    name="New Users"
                  />
                  <Line 
                    type="monotone" 
                    dataKey="activeUsers" 
                    stroke="#dc004e" 
                    strokeWidth={2}
                    name="Active Users"
                  />
                </LineChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>

          {/* Retention Rate */}
          <Grid item xs={12} md={4}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                User Retention Rate
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={userEngagement}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="retention" fill="#00C49F" name="Retention %" />
                </BarChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Grid container spacing={3}>
          {/* Genre Growth */}
          <Grid item xs={12}>
            <Paper sx={{ p: 3 }}>
              <Typography variant="h6" gutterBottom>
                Genre Popularity & Growth
              </Typography>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={genrePopularity}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#1976d2" name="Popularity %" />
                  <Bar dataKey="growth" fill="#00C49F" name="Growth %" />
                </BarChart>
              </ResponsiveContainer>
            </Paper>
          </Grid>
        </Grid>
      </TabPanel>
    </Box>
  );
};

export default Analytics;