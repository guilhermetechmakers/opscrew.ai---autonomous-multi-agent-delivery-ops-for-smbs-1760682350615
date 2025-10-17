import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import {
  LayoutDashboard,
  FolderOpen,
  Users,
  MessageSquare,
  Search,
  Rocket,
  Archive,
  Headphones,
  CreditCard,
  Settings,
  ChevronLeft,
  ChevronRight,
  Bot,
  Zap,
  HelpCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";

const navigation = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
  },
  {
    name: "Projects",
    href: "/projects",
    icon: FolderOpen,
    children: [
      { name: "All Projects", href: "/projects" },
      { name: "Active", href: "/projects?status=active" },
      { name: "Planning", href: "/projects?status=planning" },
      { name: "Completed", href: "/projects?status=completed" },
    ],
  },
  {
    name: "Agents",
    href: "#",
    icon: Bot,
    children: [
      { name: "Intake Agent", href: "/intake" },
      { name: "PM Agent", href: "/sprints" },
      { name: "Comms Agent", href: "/comms" },
      { name: "Research Agent", href: "/research" },
      { name: "Launch Agent", href: "/launch" },
      { name: "Handover Agent", href: "/handover" },
      { name: "Support Agent", href: "/support" },
    ],
  },
  {
    name: "Team",
    href: "/team",
    icon: Users,
  },
  {
    name: "Meetings",
    href: "/meetings",
    icon: MessageSquare,
  },
  {
    name: "Research",
    href: "/research",
    icon: Search,
  },
  {
    name: "Launch",
    href: "/launch",
    icon: Rocket,
  },
  {
    name: "Handover",
    href: "/handover",
    icon: Archive,
  },
  {
    name: "Support",
    href: "/support",
    icon: Headphones,
  },
];

const bottomNavigation = [
  {
    name: "Billing",
    href: "/billing",
    icon: CreditCard,
  },
  {
    name: "Settings",
    href: "/settings",
    icon: Settings,
  },
  {
    name: "Help",
    href: "/help",
    icon: HelpCircle,
  },
];

interface SidebarProps {
  isCollapsed: boolean;
  onToggle: () => void;
}

export function Sidebar({ isCollapsed, onToggle }: SidebarProps) {
  const location = useLocation();
  const [expandedItems, setExpandedItems] = useState<string[]>([]);

  const toggleExpanded = (itemName: string) => {
    setExpandedItems(prev =>
      prev.includes(itemName)
        ? prev.filter(name => name !== itemName)
        : [...prev, itemName]
    );
  };

  const isActive = (href: string) => {
    if (href === "/dashboard") {
      return location.pathname === "/dashboard";
    }
    if (href.startsWith("/projects")) {
      return location.pathname.startsWith("/projects");
    }
    return location.pathname === href;
  };

  return (
    <motion.div
      initial={false}
      animate={{ width: isCollapsed ? 64 : 240 }}
      transition={{ duration: 0.2, ease: "easeInOut" }}
      className="flex flex-col h-full bg-card border-r border-border"
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-border">
        <AnimatePresence>
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
              className="flex items-center space-x-2"
            >
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Zap className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg">OpsCrew.ai</span>
            </motion.div>
          )}
        </AnimatePresence>
        
        <Button
          variant="ghost"
          size="sm"
          onClick={onToggle}
          className="h-8 w-8 p-0"
        >
          {isCollapsed ? (
            <ChevronRight className="w-4 h-4" />
          ) : (
            <ChevronLeft className="w-4 h-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-2">
          {navigation.map((item) => (
            <div key={item.name}>
              {item.children ? (
                <div>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start h-10 px-3",
                      isCollapsed && "px-2"
                    )}
                    onClick={() => toggleExpanded(item.name)}
                  >
                    <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
                    <AnimatePresence>
                      {!isCollapsed && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                          className="flex-1 text-left"
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                    <AnimatePresence>
                      {!isCollapsed && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {expandedItems.includes(item.name) ? (
                            <ChevronRight className="w-4 h-4 rotate-90" />
                          ) : (
                            <ChevronRight className="w-4 h-4" />
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </Button>
                  
                  <AnimatePresence>
                    {!isCollapsed && expandedItems.includes(item.name) && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.2 }}
                        className="ml-6 space-y-1 mt-1"
                      >
                        {item.children.map((child) => (
                          <Link
                            key={child.name}
                            to={child.href}
                            className={cn(
                              "block px-3 py-2 text-sm rounded-md transition-colors",
                              isActive(child.href)
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:text-foreground hover:bg-muted"
                            )}
                          >
                            {child.name}
                          </Link>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ) : (
                <Link to={item.href}>
                  <Button
                    variant="ghost"
                    className={cn(
                      "w-full justify-start h-10 px-3",
                      isActive(item.href) && "bg-primary text-primary-foreground",
                      isCollapsed && "px-2"
                    )}
                  >
                    <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
                    <AnimatePresence>
                      {!isCollapsed && (
                        <motion.span
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          transition={{ duration: 0.2 }}
                        >
                          {item.name}
                        </motion.span>
                      )}
                    </AnimatePresence>
                  </Button>
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>

      {/* Bottom Navigation */}
      <div className="border-t border-border p-2">
        <nav className="space-y-1">
          {bottomNavigation.map((item) => (
            <Link key={item.name} to={item.href}>
              <Button
                variant="ghost"
                className={cn(
                  "w-full justify-start h-10 px-3",
                  isActive(item.href) && "bg-primary text-primary-foreground",
                  isCollapsed && "px-2"
                )}
              >
                <item.icon className="w-5 h-5 mr-3 flex-shrink-0" />
                <AnimatePresence>
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -10 }}
                      transition={{ duration: 0.2 }}
                    >
                      {item.name}
                    </motion.span>
                  )}
                </AnimatePresence>
              </Button>
            </Link>
          ))}
        </nav>
      </div>
    </motion.div>
  );
}