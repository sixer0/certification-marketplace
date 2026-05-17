"use client";

import React, { useState } from "react";
import {
  Container,
} from "@/components/ui/layout/Container";
import {
  Sidebar,
} from "@/components/ui/layout/Sidebar";
import {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
} from "@/components/ui/display/Table";
import {
  Button,
} from "@/components/ui/form/Button";
import {
  Badge,
} from "@/components/ui/display/Badge";
import {
  Modal,
} from "@/components/ui/feedback/Modal";
import {
  Toast,
} from "@/components/ui/feedback/Toast";
import {
  Card,
} from "@/components/ui/display/Card";
import {
  Eye,
  Trash2,
  Check,
} from "lucide-react";

// Mock Data for Demonstration
const MODERATION_QUEUE = [
  {
    id: 1,
    type: "Course",
    title: "Introduction to Web Development",
    snippet: "Learn the basics of HTML, CSS, and JavaScript...",
    submittedBy: "john.doe@example.com",
    priority: "High",
    submittedAt: "2026-05-15",
    fullContent: {
      description: "This course covers the fundamentals of web development including HTML5, CSS3, and JavaScript ES6. Students will learn to create responsive websites and interactive web applications.",
      syllabus: [
        "Module 1: HTML5 Basics",
        "Module 2: CSS3 Styling",
        "Module 3: JavaScript Fundamentals",
        "Module 4: DOM Manipulation",
        "Module 5: Responsive Design"
      ],
      duration: "8 weeks",
      level: "Beginner"
    }
  },
  {
    id: 2,
    type: "Certification",
    title: "AWS Certified Solutions Architect",
    snippet: "Validate your expertise in designing distributed systems...",
    submittedBy: "jane.smith@example.com",
    priority: "Medium",
    submittedAt: "2026-05-14",
    fullContent: {
      description: "This certification validates your ability to design and deploy scalable, highly available, and fault-tolerant systems on AWS.",
      requirements: [
        "Experience with AWS services",
        "Understanding of networking concepts",
        "Ability to architect secure applications"
      ],
      examDetails: {
        format: "Multiple choice and multiple answer",
        duration: "130 minutes",
        passingScore: "720 out of 1000"
      }
    }
  },
  {
    id: 3,
    type: "Course",
    title: "Data Science Fundamentals",
    snippet: "Introduction to data analysis, statistics, and machine learning...",
    submittedBy: "alex.johnson@example.com",
    priority: "Low",
    submittedAt: "2026-05-13",
    fullContent: {
      description: "Learn the foundational skills needed for a career in data science, including statistical analysis, data visualization, and machine learning.",
      prerequisites: [
        "Basic programming knowledge",
        "Understanding of statistics",
        "Familiarity with Excel or Google Sheets"
      ],
      tools: ["Python", "R", "SQL", "Tableau"],
      projects: [
        "Exploratory Data Analysis",
        "Predictive Modeling",
        "Data Visualization Dashboard"
      ]
    }
  }
];

export default function ModerationPage() {
  const [selectedItem, setSelectedItem] = useState(null);
  const [pendingCount, setPendingCount] = useState(MODERATION_QUEUE.length);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [itemToReject, setItemToReject] = useState(null);

  const handleApprove = async (itemId: number) => {
    try {
      // In a real app: await api.post(`/moderation/${itemId}/approve`);
      setSelectedItem(null);
      setPendingCount(prev => prev - 1);
      Toast.success("Approved", "Content has been approved and published.");
    } catch (err) {
      Toast.error("Error", "Failed to approve content. Please try again.");
    }
  };

  const handleReject = (item: typeof MODERATION_QUEUE[0]) => {
    setItemToReject(item);
    setIsRejectModalOpen(true);
  };

  const handleRejectConfirm = async () => {
    if (!itemToReject) return;
    try {
      // In a real app: await api.post(`/moderation/${itemToReject.id}/reject`);
      setSelectedItem(null);
      setPendingCount(prev => prev - 1);
      setIsRejectModalOpen(false);
      Toast.success("Rejected", "Content has been rejected and removed from the queue.");
    } catch (err) {
      Toast.error("Error", "Failed to reject content. Please try again.");
    } finally {
      setItemToReject(null);
    }
  };

  const handleRejectCancel = () => {
    setIsRejectModalOpen(false);
    setItemToReject(null);
  };

  return (
    <Container className="flex h-screen">
      {/* Sidebar: Moderation Queue */}
      <Sidebar className="w-64 border-r border-slate-200">
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-slate-200 flex-shrink-0">
            <h1 className="text-2xl font-bold text-slate-900">Content Moderation</h1>
            <p className="text-slate-500 mt-1">
              {pendingCount} items pending review
            </p>
          </div>
          
          {/* Queue Table */}
          <div className="flex-1 overflow-y-auto p-4">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/4">Content Type</TableHead>
                  <TableHead className="w-1/2">Snippet</TableHead>
                  <TableHead className="w-1/6">Priority</TableHead>
                  <TableHead className="w-1/6">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {MODERATION_QUEUE.map((item) => (
                  <TableRow
                    key={item.id}
                    onClick={() => setSelectedItem(item)}
                    className="cursor-pointer hover:bg-slate-50"
                  >
                    <TableCell>
                      <span className="font-medium text-slate-900">{item.type}</span>
                    </TableCell>
                    <TableCell className="max-w-xs overflow-hidden text-ellipsis">
                      {item.snippet}
                    </TableCell>
                    <TableCell>
                      <Badge
                        variant={
                          item.priority === "High"
                            ? "error"
                            : item.priority === "Medium"
                            ? "warning"
                            : "info"
                        }
                      >
                        {item.priority}
                      </Badge>
                    </TableCell>
                    <TableCell className="text-right space-x-2">
                      <Button
                        variant="success"
                        size="sm"
                        onClick={() => handleApprove(item.id)}
                        className="p-1 px-3"
                      >
                        Approve
                      </Button>
                      <Button
                        variant="error"
                        size="sm"
                        onClick={() => handleReject(item)}
                        className="p-1 px-3"
                      >
                        Reject
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
                {MODERATION_QUEUE.length === 0 && (
                  <TableRow>
                    <TableCell colSpan={4} className="text-center py-8 text-slate-500">
                      No items pending review.
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
          </div>
          
          {/* Footer */}
          <div className="p-4 border-t border-slate-200 flex-shrink-0 text-center text-slate-500 text-sm">
            Last updated: just now
          </div>
        </div>
      </Sidebar>
      
      {/* Main Content Area */}
      <div className="flex-1 overflow-hidden">
        {selectedItem ? (
          <div className="flex h-full">
            {/* Detail Preview */}
            <div className="w-1/2 border-r border-slate-200 overflow-y-auto p-6">
              <div className="mb-4">
                <h2 className="text-xl font-bold text-slate-900">
                  {selectedItem.title}
                </h2>
                <div className="flex items-center gap-3 mt-2">
                  <span className="px-3 py-1 text-xs rounded-full bg-primary/10 text-primary">
                    {selectedItem.type}
                  </span>
                  <span className="text-slate-500">
                    Submitted by {selectedItem.submittedBy}
                  </span>
                  <span className="text-slate-500 ml-4">
                    {selectedItem.submittedAt}
                  </span>
                </div>
              </div>
              
              <Card className="mb-6">
                <h3 className="font-semibold text-slate-900 mb-3">Description</h3>
                <p className="text-slate-600">
                  {selectedItem.fullContent.description}
                </p>
              </Card>
              
              {selectedItem.type === "Course" && (
                <>
                  <Card className="mb-6">
                    <h3 className="font-semibold text-slate-900 mb-3">Syllabus</h3>
                    <ul className="list-disc list-inside space-y-2 text-slate-600">
                      {selectedItem.fullContent.syllabus.map((topic, index) => (
                        <li key={index}>{topic}</li>
                      ))}
                    </ul>
                  </Card>
                  
                  <Card>
                    <h3 className="font-semibold text-slate-900 mb-3">Details</h3>
                    <div className="grid grid-cols-2 gap-4 text-slate-600">
                      <div>
                        <span className="font-medium">Duration:</span> {selectedItem.fullContent.duration}
                      </div>
                      <div>
                        <span className="font-medium">Level:</span> {selectedItem.fullContent.level}
                      </div>
                    </div>
                  </Card>
                </>
              )}
              
              {selectedItem.type === "Certification" && (
                <>
                  <Card className="mb-6">
                    <h3 className="font-semibold text-slate-900 mb-3">Requirements</h3>
                    <ul className="list-disc list-inside space-y-2 text-slate-600">
                      {selectedItem.fullContent.requirements.map((req, index) => (
                        <li key={index}>{req}</li>
                      ))}
                    </ul>
                  </Card>
                  
                  <Card>
                    <h3 className="font-semibold text-slate-900 mb-3">Exam Details</h3>
                    <div className="grid grid-cols-2 gap-4 text-slate-600">
                      <div>
                        <span className="font-medium">Format:</span> {selectedItem.fullContent.examDetails.format}
                      </div>
                      <div>
                        <span className="font-medium">Duration:</span> {selectedItem.fullContent.examDetails.duration}
                      </div>
                      <div>
                        <span className="font-medium">Passing Score:</span> {selectedItem.fullContent.examDetails.passingScore}
                      </div>
                    </div>
                  </Card>
                </>
              )}
              
              {selectedItem.type === "Course" && selectedItem.fullContent.tools && (
                <>
                  <Card className="mb-6">
                    <h3 className="font-semibold text-slate-900 mb-3">Tools & Technologies</h3>
                    <div className="flex flex-wrap gap-2">
                      {selectedItem.fullContent.tools.map((tool, index) => (
                        <span key={index} className="px-3 py-1 text-xs rounded bg-surface-subtle">
                          {tool}
                        </span>
                      ))}
                    </div>
                  </Card>
                  
                  <Card>
                    <h3 className="font-semibold text-slate-900 mb-3">Projects</h3>
                    <ul className="list-disc list-inside space-y-2 text-slate-600">
                      {selectedItem.fullContent.projects.map((project, index) => (
                        <li key={index}>{project}</li>
                      ))}
                    </ul>
                  </Card>
                </>
              )}
            </div>
            
            {/* Actions Panel */}
            <div className="w-1/2 p-6 border-l border-slate-200 bg-slate-50">
              <div className="mb-8">
                <h3 className="text-xl font-bold text-slate-900 mb-4">Moderation Actions</h3>
                <div className="space-y-4">
                  <Button
                    variant="success"
                    onClick={() => handleApprove(selectedItem!.id)}
                    className="w-full px-6 py-3 text-left flex items-center gap-3"
                  >
                    <Check className="w-5 h-5" />
                    <span>Approve Content</span>
                  </Button>
                  <Button
                    variant="error"
                    onClick={() => handleReject(selectedItem!)}
                    className="w-full px-6 py-3 text-left flex items-center gap-3"
                  >
                    <Trash2 className="w-5 h-5" />
                    <span>Reject Content</span>
                  </Button>
                </div>
              </div>
              
              <div className="mt-auto p-4 border-t border-slate-200">
                <Button
                  variant="ghost"
                  onClick={() => setSelectedItem(null)}
                  className="w-full px-4 py-2"
                >
                  <Eye className="w-4 h-4 mr-2" />
                  Back to Queue
                </Button>
              </div>
            </div>
          </div>
        ) : (
          <div className="p-8">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">
              Content Moderation Queue
            </div>
          </div>
        )}
      </div>
    </Container>
    
    {/* Reject Confirmation Modal */}
    <Modal
      isOpen={isRejectModalOpen}
      onRequestClose={handleRejectCancel}
      title="Reject Content"
      confirmText="Reject"
      cancelText="Cancel"
      onConfirm={handleRejectConfirm}
      onCancel={handleRejectCancel}
    >
      <p className="mb-4">
        Are you sure you want to reject "{itemToReject?.title}"? This action cannot be undone.
      </p>
      <p className="text-slate-500 text-sm">
        Rejected content will be removed from the queue and the submitter will be notified.
      </p>
    </Modal>
    
    {/* Toast Container */}
    <Toast />
  );
}