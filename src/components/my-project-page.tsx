import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Input } from "./ui/input";
import { Textarea } from "./ui/textarea";
import { Separator } from "./ui/separator";
import { CheckCircle, Clock, FileText, MessageSquare, Calendar, DollarSign, AlertCircle, PartyPopper, Upload, Edit, Star, RefreshCw, Download, X } from "lucide-react";
import { motion } from "motion/react";
import { useState } from "react";

interface MyProjectPageProps {
  userType?: 'client' | 'freelancer';
}

export function MyProjectPage({ userType = 'client' }: MyProjectPageProps) {
  const [activeTab, setActiveTab] = useState('all');
  const [showRevisionModal, setShowRevisionModal] = useState(false);
  const [revisionText, setRevisionText] = useState('');
  const projects = [
    {
      id: 1,
      title: "E-commerce Website Redesign",
      freelancer: "Sarah Anderson",
      freelancerAvatar: "https://images.unsplash.com/photo-1602465750834-d43bfa8bbb6d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBmcmVlbGFuY2VyJTIwcG9ydHJhaXR8ZW58MXx8fHwxNzU4NDczOTAzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      status: "completed",
      progress: 100,
      budget: "Rp 15.000.000",
      deadline: "Dec 15, 2024",
      lastUpdate: "Project completed successfully! 🎉"
    },
    {
      id: 2,
      title: "Mobile App UI Design",
      freelancer: "Alex Chen",
      freelancerAvatar: "",
      status: "in-progress",
      progress: 75,
      budget: "Rp 12.000.000",
      deadline: "Jan 20, 2025",
      lastUpdate: "Working on final screens revision"
    },
    {
      id: 3,
      title: "Brand Identity Package",
      freelancer: "Maria Rodriguez",
      freelancerAvatar: "",
      status: "negotiation",
      progress: 0,
      budget: "Rp 8.000.000",
      deadline: "Feb 10, 2025",
      lastUpdate: "Waiting for proposal acceptance"
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "bg-green-100 text-green-700 border-green-200";
      case "in-progress":
        return "bg-blue-100 text-blue-700 border-blue-200";
      case "negotiation":
        return "bg-orange-100 text-orange-700 border-orange-200";
      default:
        return "bg-gray-100 text-gray-700 border-gray-200";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return <CheckCircle className="w-4 h-4" />;
      case "in-progress":
        return <Clock className="w-4 h-4" />;
      case "negotiation":
        return <AlertCircle className="w-4 h-4" />;
      default:
        return <Clock className="w-4 h-4" />;
    }
  };

  const renderProgressTracker = (status: string, progress: number) => {
    const steps = ["negotiation", "in-progress", "completed"];
    const currentStep = steps.indexOf(status);

    return (
      <div className="flex items-center justify-between mb-4">
        {steps.map((step, index) => (
          <div key={step} className="flex items-center">
            <div
              className={`w-8 h-8 rounded-full flex items-center justify-center ${
                index <= currentStep
                  ? "bg-blue-600 text-white"
                  : "bg-gray-200 text-gray-500"
              }`}
            >
              {index < currentStep ? (
                <CheckCircle className="w-4 h-4" />
              ) : index === currentStep ? (
                <Clock className="w-4 h-4" />
              ) : (
                index + 1
              )}
            </div>
            <span className="ml-2 text-sm font-medium capitalize">
              {step === "in-progress" ? "In Progress" : step}
            </span>
            {index < steps.length - 1 && (
              <div
                className={`w-16 h-1 mx-4 ${
                  index < currentStep ? "bg-blue-600" : "bg-gray-200"
                }`}
              />
            )}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2">My Projects</h1>
          <p className="text-muted-foreground">
            Track and manage your ongoing projects
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Projects</p>
                  <p className="text-2xl font-bold text-blue-600">2</p>
                </div>
                <Clock className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed</p>
                  <p className="text-2xl font-bold text-green-600">1</p>
                </div>
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Budget</p>
                  <p className="text-2xl font-bold text-orange-500">Rp 35.000.000</p>
                </div>
                <DollarSign className="w-8 h-8 text-orange-500" />
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Success Rate</p>
                  <p className="text-2xl font-bold text-green-600">100%</p>
                </div>
                <PartyPopper className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Project Tabs */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="mb-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="all">All Projects</TabsTrigger>
            <TabsTrigger value="active">Active</TabsTrigger>
            <TabsTrigger value="pending">Pending</TabsTrigger>
            <TabsTrigger value="completed">Completed</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Projects List */}
        <div className="space-y-6">
          {projects.map((project) => (
            <Card key={project.id} className="overflow-hidden">
              <CardHeader>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <CardTitle className="flex items-center gap-2">
                      {project.title}
                      <Badge className={getStatusColor(project.status)}>
                        {getStatusIcon(project.status)}
                        <span className="ml-1 capitalize">
                          {project.status === "in-progress" ? "In Progress" : project.status}
                        </span>
                      </Badge>
                    </CardTitle>
                    <CardDescription className="flex items-center gap-2 mt-2">
                      <Avatar className="w-6 h-6">
                        <AvatarImage src={project.freelancerAvatar} />
                        <AvatarFallback>
                          {project.freelancer.split(" ").map(n => n[0]).join("")}
                        </AvatarFallback>
                      </Avatar>
                      {userType === 'client' ? `Freelancer: ${project.freelancer}` : `Client: ${project.freelancer}`}
                    </CardDescription>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold">{project.budget}</p>
                    <p className="text-sm text-muted-foreground">
                      Due: {project.deadline}
                    </p>
                  </div>
                </div>
              </CardHeader>
              
              <CardContent className="space-y-4">
                {/* Progress Tracker */}
                {renderProgressTracker(project.status, project.progress)}
                
                {/* Progress Bar */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Project Progress</span>
                    <span className="font-medium">{project.progress}%</span>
                  </div>
                  <Progress value={project.progress} className="h-2" />
                </div>

                {/* Timer/Delivery Tracker for Active Projects */}
                {project.status === 'in-progress' && (
                  <div className="bg-orange-50 p-3 rounded-lg">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Clock className="w-4 h-4 text-orange-600" />
                        <span className="text-sm font-medium text-orange-900">Delivery Countdown</span>
                      </div>
                      <span className="text-sm font-bold text-orange-600">5 days remaining</span>
                    </div>
                  </div>
                )}

                {/* File Upload Progress (for Freelancer) */}
                {userType === 'freelancer' && project.status === 'in-progress' && (
                  <div className="bg-blue-50 p-3 rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <Upload className="w-4 h-4 text-blue-600" />
                      <span className="text-sm font-medium text-blue-900">Progress Files</span>
                    </div>
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline">
                        <Upload className="w-3 h-3 mr-1" />
                        Upload File
                      </Button>
                      <Button size="sm" variant="outline">
                        <FileText className="w-3 h-3 mr-1" />
                        Screenshot
                      </Button>
                    </div>
                  </div>
                )}

                {/* Last Update with Emotional Notification */}
                <div className="bg-muted/50 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <MessageSquare className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium">Latest Update</span>
                  </div>
                  {project.status === "completed" ? (
                    <motion.div
                      initial={{ scale: 0.95, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      className="flex items-center gap-2"
                    >
                      <PartyPopper className="w-5 h-5 text-green-600" />
                      <p className="text-sm text-green-700 font-medium">
                        Selamat 🎉 projectmu sudah 100% selesai!
                      </p>
                    </motion.div>
                  ) : (
                    <p className="text-sm text-muted-foreground">
                      {project.lastUpdate}
                    </p>
                  )}
                </div>

                {/* Action Buttons based on User Type */}
                <div className="flex flex-wrap gap-2 pt-2">
                  <Button variant="outline" size="sm">
                    <MessageSquare className="w-4 h-4 mr-2" />
                    Message
                  </Button>
                  <Button variant="outline" size="sm">
                    <FileText className="w-4 h-4 mr-2" />
                    View Details
                  </Button>
                  
                  {/* Client Actions */}
                  {userType === 'client' && (
                    <>
                      {project.status === 'negotiation' && (
                        <>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <CheckCircle className="w-4 h-4 mr-2" />
                            Accept Proposal
                          </Button>
                          <Button variant="outline" size="sm">
                            <Edit className="w-4 h-4 mr-2" />
                            Counter Offer
                          </Button>
                        </>
                      )}
                      {project.status === 'in-progress' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          onClick={() => setShowRevisionModal(true)}
                        >
                          <RefreshCw className="w-4 h-4 mr-2" />
                          Request Revision
                        </Button>
                      )}
                      {project.status === 'completed' && (
                        <>
                          <Button size="sm" className="bg-green-600 hover:bg-green-700">
                            <Star className="w-4 h-4 mr-2" />
                            Rate Freelancer
                          </Button>
                          <Button variant="outline" size="sm">
                            <Download className="w-4 h-4 mr-2" />
                            Download Files
                          </Button>
                        </>
                      )}
                    </>
                  )}

                  {/* Freelancer Actions */}
                  {userType === 'freelancer' && (
                    <>
                      {project.status === 'in-progress' && (
                        <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                          <CheckCircle className="w-4 h-4 mr-2" />
                          Mark Complete
                        </Button>
                      )}
                      {project.status === 'completed' && (
                        <Button size="sm" className="bg-green-600 hover:bg-green-700">
                          <Star className="w-4 h-4 mr-2" />
                          Rate Client
                        </Button>
                      )}
                      {project.status === 'negotiation' && (
                        <Button variant="outline" size="sm">
                          <Edit className="w-4 h-4 mr-2" />
                          Adjust Price
                        </Button>
                      )}
                    </>
                  )}
                </div>

                {/* Payment History for Completed Projects */}
                {project.status === 'completed' && (
                  <div className="border-t pt-4">
                    <div className="text-sm text-muted-foreground mb-2">Payment History</div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm">Final Payment</span>
                      <div className="flex items-center gap-2">
                        <Badge variant="outline" className="text-green-600">Paid</Badge>
                        <Button variant="ghost" size="sm">
                          <Download className="w-3 h-3 mr-1" />
                          Invoice
                        </Button>
                      </div>
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Revision Modal */}
        {showRevisionModal && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="bg-white rounded-lg p-6 max-w-md w-full mx-4"
            >
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold">Request Revision</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowRevisionModal(false)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="text-sm font-medium">Revision Notes</label>
                  <Textarea
                    placeholder="Jelaskan revisi yang dibutuhkan..."
                    value={revisionText}
                    onChange={(e) => setRevisionText(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div className="flex gap-2">
                  <Button 
                    className="flex-1"
                    onClick={() => setShowRevisionModal(false)}
                  >
                    Submit Revision
                  </Button>
                  <Button 
                    variant="outline"
                    onClick={() => setShowRevisionModal(false)}
                  >
                    Cancel
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}