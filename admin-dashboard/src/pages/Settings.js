import React, { useState } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  TextField,
  Button,
  Switch,
  FormControlLabel,
  Divider,
  Card,
  CardContent,
  CardActions,
  Alert,
  Tabs,
  Tab,
  Slider,
  FormControl,
  InputLabel,
  Select,
  MenuItem
} from '@mui/material';
import {
  Save as SaveIcon,
  Refresh as RefreshIcon,
  Psychology as AIIcon,
  Security as SecurityIcon,
  Notifications as NotificationIcon
} from '@mui/icons-material';
import { useNotification } from '../contexts/NotificationContext';

const Settings = () => {
  const { showNotification } = useNotification();
  const [tabValue, setTabValue] = useState(0);
  const [settings, setSettings] = useState({
    // General Settings
    platformName: 'IntelliRead',
    platformDescription: 'Intelligent Book Recommendation Platform',
    adminEmail: 'admin@intelliread.com',
    supportEmail: 'support@intelliread.com',
    maxRecommendations: 10,
    
    // AI Settings
    aiModelVersion: 'v2.1',
    recommendationThreshold: 0.7,
    enableMLOptimization: true,
    retrainFrequency: 'weekly',
    diversityWeight: 0.3,
    
    // System Settings
    enableNotifications: true,
    enableAnalytics: true,
    maintenanceMode: false,
    autoBackup: true,
    sessionTimeout: 30,
    maxConcurrentUsers: 10000,
    
    // Performance Settings
    cacheExpiration: 3600,
    enableRedisCache: true,
    dbConnectionPool: 20,
    kafkaPartitions: 6
  });

  const handleSettingChange = (field, value) => {
    setSettings(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSaveSettings = () => {
    // Simulate API call
    setTimeout(() => {
      showNotification('Settings saved successfully!', 'success');
    }, 500);
  };

  const TabPanel = ({ children, value, index }) => (
    <div hidden={value !== index}>
      {value === index && <Box sx={{ pt: 3 }}>{children}</Box>}
    </div>
  );

  return (
    <Box>
      <Typography variant="h4" gutterBottom>
        System Settings
      </Typography>

      <Box sx={{ borderBottom: 1, borderColor: 'divider', mb: 3 }}>
        <Tabs value={tabValue} onChange={(e, newValue) => setTabValue(newValue)}>
          <Tab label="General" />
          <Tab label="AI Configuration" />
          <Tab label="Performance" />
          <Tab label="Security" />
        </Tabs>
      </Box>

      <TabPanel value={tabValue} index={0}>
        <Paper sx={{ p: 3 }}>
          <Typography variant="h6" gutterBottom>
            General Settings
          </Typography>
          <Grid container spacing={3}>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Platform Name"
                value={settings.platformName}
                onChange={(e) => handleSettingChange('platformName', e.target.value)}
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Admin Email"
                type="email"
                value={settings.adminEmail}
                onChange={(e) => handleSettingChange('adminEmail', e.target.value)}
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Platform Description"
                multiline
                rows={3}
                value={settings.platformDescription}
                onChange={(e) => handleSettingChange('platformDescription', e.target.value)}
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Support Email"
                type="email"
                value={settings.supportEmail}
                onChange={(e) => handleSettingChange('supportEmail', e.target.value)}
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid item xs={12} md={6}>
              <TextField
                fullWidth
                label="Max Recommendations per User"
                type="number"
                value={settings.maxRecommendations}
                onChange={(e) => handleSettingChange('maxRecommendations', parseInt(e.target.value))}
                sx={{ mb: 2 }}
              />
            </Grid>
            <Grid item xs={12}>
              <Divider sx={{ my: 2 }} />
              <Typography variant="subtitle1" gutterBottom>
                System Toggles
              </Typography>
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.enableNotifications}
                    onChange={(e) => handleSettingChange('enableNotifications', e.target.checked)}
                  />
                }
                label="Enable Email Notifications"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.enableAnalytics}
                    onChange={(e) => handleSettingChange('enableAnalytics', e.target.checked)}
                  />
                }
                label="Enable Analytics Tracking"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.maintenanceMode}
                    onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
                  />
                }
                label="Maintenance Mode"
              />
              <FormControlLabel
                control={
                  <Switch
                    checked={settings.autoBackup}
                    onChange={(e) => handleSettingChange('autoBackup', e.target.checked)}
                  />
                }
                label="Automatic Backups"
              />
            </Grid>
          </Grid>
          <Box sx={{ mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<SaveIcon />}
              onClick={handleSaveSettings}
            >
              Save Changes
            </Button>
          </Box>
        </Paper>
      </TabPanel>

      <TabPanel value={tabValue} index={1}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <AIIcon color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">
                    AI Model Configuration
                  </Typography>
                </Box>
                
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>AI Model Version</InputLabel>
                  <Select
                    value={settings.aiModelVersion}
                    label="AI Model Version"
                    onChange={(e) => handleSettingChange('aiModelVersion', e.target.value)}
                  >
                    <MenuItem value="v1.0">v1.0 - Basic</MenuItem>
                    <MenuItem value="v2.0">v2.0 - Enhanced</MenuItem>
                    <MenuItem value="v2.1">v2.1 - Latest</MenuItem>
                  </Select>
                </FormControl>

                <Typography gutterBottom>
                  Recommendation Threshold: {settings.recommendationThreshold}
                </Typography>
                <Slider
                  value={settings.recommendationThreshold}
                  onChange={(e, value) => handleSettingChange('recommendationThreshold', value)}
                  min={0.1}
                  max={1.0}
                  step={0.1}
                  marks
                  sx={{ mb: 2 }}
                />

                <Typography gutterBottom>
                  Diversity Weight: {settings.diversityWeight}
                </Typography>
                <Slider
                  value={settings.diversityWeight}
                  onChange={(e, value) => handleSettingChange('diversityWeight', value)}
                  min={0.0}
                  max={1.0}
                  step={0.1}
                  marks
                  sx={{ mb: 2 }}
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.enableMLOptimization}
                      onChange={(e) => handleSettingChange('enableMLOptimization', e.target.checked)}
                    />
                  }
                  label="Enable ML Optimization"
                />
              </CardContent>
              <CardActions>
                <Button variant="contained" startIcon={<SaveIcon />}>
                  Update AI Settings
                </Button>
              </CardActions>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Model Training Schedule
                </Typography>
                
                <FormControl fullWidth sx={{ mb: 2 }}>
                  <InputLabel>Retrain Frequency</InputLabel>
                  <Select
                    value={settings.retrainFrequency}
                    label="Retrain Frequency"
                    onChange={(e) => handleSettingChange('retrainFrequency', e.target.value)}
                  >
                    <MenuItem value="daily">Daily</MenuItem>
                    <MenuItem value="weekly">Weekly</MenuItem>
                    <MenuItem value="monthly">Monthly</MenuItem>
                  </Select>
                </FormControl>

                <Alert severity="info" sx={{ mb: 2 }}>
                  Current model accuracy: 92.3%<br />
                  Last training: 2 days ago<br />
                  Next scheduled: Tomorrow 2:00 AM
                </Alert>

                <Button variant="outlined" fullWidth>
                  Trigger Manual Retraining
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={2}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Performance Settings
                </Typography>
                
                <TextField
                  fullWidth
                  label="Max Concurrent Users"
                  type="number"
                  value={settings.maxConcurrentUsers}
                  onChange={(e) => handleSettingChange('maxConcurrentUsers', parseInt(e.target.value))}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Session Timeout (minutes)"
                  type="number"
                  value={settings.sessionTimeout}
                  onChange={(e) => handleSettingChange('sessionTimeout', parseInt(e.target.value))}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Cache Expiration (seconds)"
                  type="number"
                  value={settings.cacheExpiration}
                  onChange={(e) => handleSettingChange('cacheExpiration', parseInt(e.target.value))}
                  sx={{ mb: 2 }}
                />

                <FormControlLabel
                  control={
                    <Switch
                      checked={settings.enableRedisCache}
                      onChange={(e) => handleSettingChange('enableRedisCache', e.target.checked)}
                    />
                  }
                  label="Enable Redis Caching"
                />
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  Database & Messaging
                </Typography>
                
                <TextField
                  fullWidth
                  label="DB Connection Pool Size"
                  type="number"
                  value={settings.dbConnectionPool}
                  onChange={(e) => handleSettingChange('dbConnectionPool', parseInt(e.target.value))}
                  sx={{ mb: 2 }}
                />

                <TextField
                  fullWidth
                  label="Kafka Partitions"
                  type="number"
                  value={settings.kafkaPartitions}
                  onChange={(e) => handleSettingChange('kafkaPartitions', parseInt(e.target.value))}
                  sx={{ mb: 2 }}
                />

                <Alert severity="success" sx={{ mb: 2 }}>
                  <Typography variant="body2">
                    <strong>Current Performance:</strong><br />
                    Response Time: 45ms<br />
                    Cache Hit Rate: 92%<br />
                    Throughput: 10K req/sec
                  </Typography>
                </Alert>

                <Button variant="outlined" fullWidth startIcon={<RefreshIcon />}>
                  Clear All Caches
                </Button>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      </TabPanel>

      <TabPanel value={tabValue} index={3}>
        <Grid container spacing={3}>
          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Box display="flex" alignItems="center" mb={2}>
                  <SecurityIcon color="primary" sx={{ mr: 1 }} />
                  <Typography variant="h6">
                    Security Configuration
                  </Typography>
                </Box>
                
                <Alert severity="warning" sx={{ mb: 2 }}>
                  Security settings require admin privileges to modify.
                </Alert>

                <Typography variant="body2" gutterBottom>
                  <strong>Current Security Status:</strong>
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • JWT Authentication: Enabled
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • Rate Limiting: 1000 req/min
                </Typography>
                <Typography variant="body2" sx={{ mb: 1 }}>
                  • HTTPS: Enforced
                </Typography>
                <Typography variant="body2" sx={{ mb: 2 }}>
                  • Data Encryption: AES-256
                </Typography>

                <Button variant="outlined" fullWidth disabled>
                  Configure Security Settings
                </Button>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12} md={6}>
            <Card>
              <CardContent>
                <Typography variant="h6" gutterBottom>
                  System Information
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Version:</strong> IntelliRead v1.0.0
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Last Backup:</strong> 2024-01-20 10:30 AM
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Uptime:</strong> 15 days, 4 hours
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Database Size:</strong> 2.4 GB
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Active Users:</strong> 2,847
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Total Books:</strong> 12,847
                </Typography>
              </CardContent>
            </Card>
          </Grid>

          <Grid item xs={12}>
            <Alert severity="info">
              <Typography variant="body2">
                <strong>Maintenance Window:</strong> System maintenance is scheduled for Sunday 2:00 AM - 4:00 AM UTC.
                During this time, some AI services may be temporarily unavailable for model retraining.
              </Typography>
            </Alert>
          </Grid>
        </Grid>
      </TabPanel>
    </Box>
  );
};

export default Settings;