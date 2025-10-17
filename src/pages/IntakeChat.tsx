import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import {
  Send,
  Bot,
  User,
  Loader2,
  CheckCircle,
  FileText,
  DollarSign,
  Calendar,
  Users,
  Zap,
  ArrowRight,
  MessageSquare,
} from "lucide-react";

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
  isTyping?: boolean;
}

interface LeadSummary {
  company_name: string;
  contact_name: string;
  email: string;
  phone?: string;
  project_type: string;
  budget_range: string;
  timeline: string;
  requirements: string;
  estimated_value: number;
  qualification_score: number;
}

const mockBotResponses = [
  "Great! I'd love to learn more about your project. What type of technical service are you looking for?",
  "That sounds interesting! What's your estimated timeline for this project?",
  "Perfect! What's your budget range for this project?",
  "Excellent! Can you tell me more about your specific requirements?",
  "Thank you for that information! Let me gather a few more details about your company and contact information.",
  "Based on what you've told me, I can see this is a great fit for our services. Let me create a proposal for you.",
];

export default function IntakeChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "bot",
      content: "Hello! I'm the OpsCrew.ai Intake Agent. I'm here to help you get started with your technical service project. What can I help you with today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [leadSummary, setLeadSummary] = useState<LeadSummary | null>(null);
  const [showProposal, setShowProposal] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const steps = [
    "Project Type",
    "Timeline",
    "Budget",
    "Requirements",
    "Company Info",
    "Proposal",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue("");
    setIsTyping(true);

    // Simulate bot response
    setTimeout(() => {
      const botResponse: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: mockBotResponses[currentStep] || "Thank you for that information! Let me process this and create a proposal for you.",
        timestamp: new Date(),
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1));

      // Show proposal after last step
      if (currentStep >= steps.length - 1) {
        setTimeout(() => {
          setLeadSummary({
            company_name: "Acme Corporation",
            contact_name: "John Doe",
            email: "john@acme.com",
            phone: "+1 (555) 123-4567",
            project_type: "E-commerce Platform",
            budget_range: "$50,000 - $75,000",
            timeline: "3-4 months",
            requirements: "Full-stack e-commerce platform with payment integration, inventory management, and admin dashboard",
            estimated_value: 65000,
            qualification_score: 85,
          });
          setShowProposal(true);
        }, 2000);
      }
    }, 1500);
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleStartProject = () => {
    // Redirect to signup or dashboard
    window.location.href = "/signup";
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b border-border bg-card">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">OpsCrew.ai</span>
            </div>
            <Badge variant="outline" className="bg-primary/10 text-primary border-primary/20">
              AI Intake Agent
            </Badge>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Chat Interface */}
          <div className="lg:col-span-2">
            <Card className="h-[600px] flex flex-col">
              <CardHeader className="pb-4">
                <CardTitle className="flex items-center space-x-2">
                  <MessageSquare className="w-5 h-5" />
                  <span>Project Intake Chat</span>
                </CardTitle>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-muted-foreground">AI Agent Online</span>
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Step {currentStep + 1} of {steps.length}: {steps[currentStep]}
                  </div>
                </div>
                <Progress value={(currentStep / steps.length) * 100} className="h-2" />
              </CardHeader>
              
              <CardContent className="flex-1 flex flex-col">
                {/* Messages */}
                <div className="flex-1 overflow-y-auto space-y-4 mb-4">
                  <AnimatePresence>
                    {messages.map((message) => (
                      <motion.div
                        key={message.id}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ duration: 0.3 }}
                        className={`flex ${message.type === "user" ? "justify-end" : "justify-start"}`}
                      >
                        <div className={`flex items-start space-x-2 max-w-[80%] ${message.type === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                          <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                            message.type === "user" 
                              ? "bg-primary text-primary-foreground" 
                              : "bg-muted text-muted-foreground"
                          }`}>
                            {message.type === "user" ? (
                              <User className="w-4 h-4" />
                            ) : (
                              <Bot className="w-4 h-4" />
                            )}
                          </div>
                          <div className={`rounded-lg px-4 py-2 ${
                            message.type === "user"
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-foreground"
                          }`}>
                            <p className="text-sm">{message.content}</p>
                            <p className="text-xs opacity-70 mt-1">
                              {message.timestamp.toLocaleTimeString()}
                            </p>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                  
                  {isTyping && (
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="flex justify-start"
                    >
                      <div className="flex items-start space-x-2">
                        <div className="w-8 h-8 rounded-full bg-muted text-muted-foreground flex items-center justify-center">
                          <Bot className="w-4 h-4" />
                        </div>
                        <div className="bg-muted text-foreground rounded-lg px-4 py-2">
                          <div className="flex items-center space-x-1">
                            <Loader2 className="w-4 h-4 animate-spin" />
                            <span className="text-sm">AI is typing...</span>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                  <div ref={messagesEndRef} />
                </div>

                {/* Input */}
                <div className="flex space-x-2">
                  <Input
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={handleKeyPress}
                    placeholder="Type your message..."
                    disabled={isTyping}
                    className="flex-1"
                  />
                  <Button
                    onClick={handleSendMessage}
                    disabled={!inputValue.trim() || isTyping}
                    size="sm"
                  >
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Lead Summary & Proposal */}
          <div className="space-y-6">
            {/* Progress Card */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Intake Progress</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {steps.map((step, index) => (
                    <div
                      key={step}
                      className={`flex items-center space-x-2 ${
                        index <= currentStep ? "text-foreground" : "text-muted-foreground"
                      }`}
                    >
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${
                        index < currentStep 
                          ? "bg-green-500 text-white" 
                          : index === currentStep 
                          ? "bg-primary text-primary-foreground" 
                          : "bg-muted text-muted-foreground"
                      }`}>
                        {index < currentStep ? (
                          <CheckCircle className="w-3 h-3" />
                        ) : (
                          index + 1
                        )}
                      </div>
                      <span className="text-sm">{step}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Lead Summary */}
            {leadSummary && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <Card>
                  <CardHeader>
                    <CardTitle className="text-lg">Lead Summary</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <h4 className="font-medium">{leadSummary.company_name}</h4>
                      <p className="text-sm text-muted-foreground">{leadSummary.contact_name}</p>
                      <p className="text-sm text-muted-foreground">{leadSummary.email}</p>
                    </div>
                    
                    <Separator />
                    
                    <div className="space-y-2">
                      <div className="flex items-center space-x-2">
                        <FileText className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Project:</span>
                        <span className="text-sm">{leadSummary.project_type}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <DollarSign className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Budget:</span>
                        <span className="text-sm">{leadSummary.budget_range}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="w-4 h-4 text-muted-foreground" />
                        <span className="text-sm font-medium">Timeline:</span>
                        <span className="text-sm">{leadSummary.timeline}</span>
                      </div>
                    </div>
                    
                    <div className="pt-2">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium">Qualification Score</span>
                        <span className="text-sm font-bold text-green-600">{leadSummary.qualification_score}%</span>
                      </div>
                      <Progress value={leadSummary.qualification_score} className="h-2" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {/* Proposal Preview */}
            {showProposal && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
              >
                <Card className="border-primary">
                  <CardHeader>
                    <CardTitle className="text-lg text-primary">Proposal Ready</CardTitle>
                    <p className="text-sm text-muted-foreground">
                      Your personalized proposal has been generated
                    </p>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="bg-muted/50 p-4 rounded-lg">
                      <h4 className="font-medium mb-2">E-commerce Platform Development</h4>
                      <p className="text-sm text-muted-foreground mb-3">
                        Full-stack e-commerce solution with modern UI/UX, payment integration, and admin dashboard.
                      </p>
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold">${leadSummary?.estimated_value.toLocaleString()}</span>
                        <Badge variant="outline" className="text-green-600 border-green-600">
                          High Priority
                        </Badge>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Button className="w-full">
                        View Full Proposal
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </Button>
                      <Button variant="outline" className="w-full" onClick={handleStartProject}>
                        Start Project
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}