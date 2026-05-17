import { Container } from '@/src/components/ui/layout/Container';
import { Card } from '@/src/components/ui/display/Card';
import { Table } from '@/src/components/ui/display/Table';
import { Badge } from '@/src/components/ui/display/Badge';
import { Input, Button, Label } from '@/src/components/ui/form';
import { Toast } from '@/src/components/ui/feedback/Toast';
import { useState } from 'react';

// Mock data for KPIs
const kpis = [
  { label: 'Course Completion Rate', value: '78%', icon: '📈' },
  { label: 'Average Score', value: '84/100', icon: '📊' },
  { label: 'Avg. Time Spent', value: '12h 30m', icon: '⏱️' },
];

// Mock data for charts (placeholders)
const chartPlaceholders = [
  { title: 'Enrollment Growth (Line Chart)', description: 'Shows user enrollment trends over time' },
  { title: 'Category Distribution (Pie Chart)', description: 'Distribution of users across course categories' },
];

// Mock data for user progress table
const userProgressData = [
  {
    user: 'John Doe',
    course: 'Web Development Fundamentals',
    progress: 75,
    lastActive: '2026-05-15',
    status: 'active',
  },
  {
    user: 'Jane Smith',
    course: 'Data Science Essentials',
    progress: 92,
    lastActive: '2026-05-16',
    status: 'completed',
  },
  {
    user: 'Bob Johnson',
    course: 'UX/UI Design Principles',
    progress: 45,
    lastActive: '2026-05-14',
    status: 'active',
  },
  {
    user: 'Alice Brown',
    course: 'Project Management Basics',
    progress: 60,
    lastActive: '2026-05-13',
    status: 'at-risk',
  },
];

export default function AdminAnalyticsPage() {
  const [startDate, setStartDate] = useState('');
  const [endDate, setEndDate] = useState('');
  const [showToast, setShowToast] = useState(false);

  const handleExport = () => {
    // In a real app, this would trigger data export
    setShowToast(true);
    setTimeout(() => setShowToast(false), 3000);
  };

  return (
    <Container>
      {/* Header with KPIs */}
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-primary mb-4">User Analytics Dashboard</h1>
        <div className="grid gap-4 md:grid-cols-3">
          {kpis.map((kpi, index) => (
            <Card key={index} className="p-4">
              <div className="flex items-center">
                <div className="text-primary text-3xl mr-3">{kpi.icon}</div>
                <div>
                  <p className="text-sm text-muted">{kpi.label}</p>
                  <p className="text-xl font-semibold">{kpi.value}</p>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Filter Section */}
      <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between">
        <div className="mb-4 md:mb-0">
          <Label htmlFor="startDate">Start Date</Label>
          <Input
            id="startDate"
            type="date"
            value={startDate}
            onChange={(e) => setStartDate(e.target.value)}
            className="w-full"
          />
        </div>
        <div className="mb-4 md:mb-0">
          <Label htmlFor="endDate">End Date</Label>
          <Input
            id="endDate"
            type="date"
            value={endDate}
            onChange={(e) => setEndDate(e.target.value)}
            className="w-full"
          />
        </div>
        <Button onClick={handleExport} variant="primary">
          Export Data
        </Button>
      </div>

      {/* Data Visualization Section */}
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-4">Data Visualization</h2>
        <div className="grid gap-4 md:grid-cols-2">
          {chartPlaceholders.map((chart, index) => (
            <Card key={index} className="h-64 flex flex-col items-center justify-center">
              <h3 className="text-lg font-semibold mb-2">{chart.title}</h3>
              <p className="text-muted text-center">{chart.description}</p>
              <div className="mt-4 w-full h-12 bg-muted/20 rounded flex items-center justify-center">
                Chart Placeholder
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Detailed Logs Section */}
      <div className="mb-6">
        <h2 className="text-xl font-bold mb-4">User Progress Logs</h2>
        <Table>
          <thead>
            <tr>
              <th>User</th>
              <th>Course</th>
              <th>Progress (%)</th>
              <th>Last Active</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {userProgressData.map((row, index) => (
              <tr key={index}>
                <td>{row.user}</td>
                <td>{row.course}</td>
                <td>{row.progress}%</td>
                <td>{row.lastActive}</td>
                <td>
                  <Badge
                    variant={row.status === 'active' ? 'secondary' : row.status === 'completed' ? 'success' : 'destructive'}
                  >
                    {row.status.charAt(0).toUpperCase() + row.status.slice(1)}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </div>

      {/* Toast Notification */}
      {showToast && (
        <Toast>
          Data exported successfully!
        </Toast>
      )}
    </Container>
  );
}