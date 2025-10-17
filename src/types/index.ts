// Base types
export interface BaseEntity {
  id: string;
  created_at: string;
  updated_at: string;
}

// User types
export interface User extends BaseEntity {
  email: string;
  full_name?: string;
  avatar_url?: string;
  role: UserRole;
  organization_id: string;
  is_verified: boolean;
  last_login_at?: string;
}

export const UserRole = {
  ADMIN: 'admin',
  PM: 'pm',
  DEVELOPER: 'developer',
  STAKEHOLDER: 'stakeholder',
  SUPPORT: 'support',
  VIEWER: 'viewer'
} as const;

export type UserRole = typeof UserRole[keyof typeof UserRole];

// Organization types
export interface Organization extends BaseEntity {
  name: string;
  domain?: string;
  logo_url?: string;
  settings: OrganizationSettings;
  subscription: Subscription;
}

export interface OrganizationSettings {
  timezone: string;
  working_hours: WorkingHours;
  notifications: NotificationSettings;
  integrations: IntegrationSettings;
}

export interface WorkingHours {
  start: string; // "09:00"
  end: string; // "17:00"
  timezone: string;
  working_days: number[]; // [1,2,3,4,5] for Mon-Fri
}

export interface NotificationSettings {
  email: boolean;
  slack: boolean;
  webhook: boolean;
  channels: string[];
}

export interface IntegrationSettings {
  github?: GitHubIntegration;
  slack?: SlackIntegration;
  zoom?: ZoomIntegration;
  calendly?: CalendlyIntegration;
  docusign?: DocuSignIntegration;
}

// Integration types
export interface GitHubIntegration {
  enabled: boolean;
  access_token: string;
  refresh_token: string;
  expires_at: string;
  scope: string[];
  repositories: string[];
}

export interface SlackIntegration {
  enabled: boolean;
  bot_token: string;
  team_id: string;
  channels: string[];
}

export interface ZoomIntegration {
  enabled: boolean;
  access_token: string;
  refresh_token: string;
  expires_at: string;
  account_id: string;
}

export interface CalendlyIntegration {
  enabled: boolean;
  access_token: string;
  refresh_token: string;
  expires_at: string;
  user_uri: string;
}

export interface DocuSignIntegration {
  enabled: boolean;
  access_token: string;
  refresh_token: string;
  expires_at: string;
  account_id: string;
  base_url: string;
}

// Subscription types
export interface Subscription {
  plan: SubscriptionPlan;
  status: SubscriptionStatus;
  current_period_start: string;
  current_period_end: string;
  cancel_at_period_end: boolean;
  usage: UsageMetrics;
}

export const SubscriptionPlan = {
  STARTER: 'starter',
  PROFESSIONAL: 'professional',
  ENTERPRISE: 'enterprise'
} as const;

export type SubscriptionPlan = typeof SubscriptionPlan[keyof typeof SubscriptionPlan];

export enum SubscriptionStatus {
  ACTIVE = 'active',
  CANCELED = 'canceled',
  PAST_DUE = 'past_due',
  INCOMPLETE = 'incomplete'
}

export interface UsageMetrics {
  projects: number;
  agents: number;
  storage_gb: number;
  api_calls: number;
  meeting_minutes: number;
}

// Lead types
export interface Lead extends BaseEntity {
  organization_id: string;
  contact_email: string;
  contact_name?: string;
  company_name?: string;
  phone?: string;
  status: LeadStatus;
  source: LeadSource;
  qualification_score: number;
  estimated_value: number;
  currency: string;
  requirements: string;
  timeline: string;
  budget_range: BudgetRange;
  conversation_transcript?: string;
  proposal_draft?: string;
  proposal_signed?: boolean;
  assigned_to?: string;
  notes?: string;
}

export enum LeadStatus {
  NEW = 'new',
  QUALIFIED = 'qualified',
  PROPOSAL_SENT = 'proposal_sent',
  PROPOSAL_SIGNED = 'proposal_signed',
  CONVERTED = 'converted',
  LOST = 'lost'
}

export enum LeadSource {
  WEBSITE = 'website',
  REFERRAL = 'referral',
  SOCIAL = 'social',
  EMAIL = 'email',
  PHONE = 'phone',
  OTHER = 'other'
}

export enum BudgetRange {
  UNDER_10K = 'under_10k',
  TEN_TO_25K = '10k_to_25k',
  TWENTY_FIVE_TO_50K = '25k_to_50k',
  FIFTY_TO_100K = '50k_to_100k',
  OVER_100K = 'over_100k'
}

// Project types
export interface Project extends BaseEntity {
  organization_id: string;
  lead_id?: string;
  name: string;
  description: string;
  status: ProjectStatus;
  priority: ProjectPriority;
  start_date?: string;
  end_date?: string;
  budget: number;
  currency: string;
  client_contact: ClientContact;
  team_members: ProjectMember[];
  settings: ProjectSettings;
  repositories: Repository[];
  environments: Environment[];
  milestones: Milestone[];
}

export enum ProjectStatus {
  PLANNING = 'planning',
  ACTIVE = 'active',
  ON_HOLD = 'on_hold',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export enum ProjectPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export interface ClientContact {
  name: string;
  email: string;
  phone?: string;
  role: string;
  company: string;
}

export interface ProjectMember {
  user_id: string;
  role: ProjectRole;
  permissions: ProjectPermission[];
  joined_at: string;
}

export enum ProjectRole {
  PROJECT_MANAGER = 'project_manager',
  DEVELOPER = 'developer',
  DESIGNER = 'designer',
  QA = 'qa',
  CLIENT = 'client',
  STAKEHOLDER = 'stakeholder'
}

export enum ProjectPermission {
  READ = 'read',
  WRITE = 'write',
  ADMIN = 'admin',
  BILLING = 'billing',
  SETTINGS = 'settings'
}

export interface ProjectSettings {
  timezone: string;
  working_hours: WorkingHours;
  notifications: NotificationSettings;
  integrations: ProjectIntegrationSettings;
  branding: BrandingSettings;
}

export interface ProjectIntegrationSettings {
  github_repo?: string;
  slack_channel?: string;
  zoom_meeting?: string;
  calendly_link?: string;
}

export interface BrandingSettings {
  logo_url?: string;
  primary_color: string;
  secondary_color: string;
  font_family: string;
}

// Repository types
export interface Repository extends BaseEntity {
  project_id: string;
  name: string;
  full_name: string;
  url: string;
  provider: RepositoryProvider;
  is_private: boolean;
  default_branch: string;
  last_commit_at?: string;
  webhook_url?: string;
  webhook_secret?: string;
}

export enum RepositoryProvider {
  GITHUB = 'github',
  GITLAB = 'gitlab',
  BITBUCKET = 'bitbucket'
}

// Environment types
export interface Environment extends BaseEntity {
  project_id: string;
  name: string;
  type: EnvironmentType;
  url?: string;
  status: EnvironmentStatus;
  last_deployed_at?: string;
  deployment_logs: DeploymentLog[];
}

export enum EnvironmentType {
  DEVELOPMENT = 'development',
  STAGING = 'staging',
  PRODUCTION = 'production'
}

export enum EnvironmentStatus {
  HEALTHY = 'healthy',
  DEGRADED = 'degraded',
  DOWN = 'down',
  DEPLOYING = 'deploying'
}

export interface DeploymentLog {
  id: string;
  environment_id: string;
  commit_sha: string;
  status: DeploymentStatus;
  started_at: string;
  completed_at?: string;
  logs: string;
  triggered_by: string;
}

export enum DeploymentStatus {
  PENDING = 'pending',
  RUNNING = 'running',
  SUCCESS = 'success',
  FAILED = 'failed',
  CANCELLED = 'cancelled'
}

// Milestone types
export interface Milestone extends BaseEntity {
  project_id: string;
  name: string;
  description?: string;
  due_date: string;
  status: MilestoneStatus;
  tasks: Task[];
}

export enum MilestoneStatus {
  NOT_STARTED = 'not_started',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  OVERDUE = 'overdue'
}

// Task types
export interface Task extends BaseEntity {
  project_id: string;
  milestone_id?: string;
  sprint_id?: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  type: TaskType;
  assignee_id?: string;
  reporter_id: string;
  estimate?: number; // in story points or hours
  actual_time?: number; // in hours
  acceptance_criteria: string[];
  tags: string[];
  dependencies: string[]; // task IDs
  blockers: Blocker[];
  comments: TaskComment[];
  attachments: TaskAttachment[];
}

export enum TaskStatus {
  BACKLOG = 'backlog',
  TODO = 'todo',
  IN_PROGRESS = 'in_progress',
  IN_REVIEW = 'in_review',
  DONE = 'done',
  CANCELLED = 'cancelled'
}

export enum TaskPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent'
}

export enum TaskType {
  FEATURE = 'feature',
  BUG = 'bug',
  IMPROVEMENT = 'improvement',
  DOCUMENTATION = 'documentation',
  TEST = 'test',
  MAINTENANCE = 'maintenance'
}

export interface Blocker {
  id: string;
  task_id: string;
  description: string;
  status: BlockerStatus;
  created_by: string;
  resolved_by?: string;
  resolved_at?: string;
  escalated: boolean;
}

export enum BlockerStatus {
  ACTIVE = 'active',
  RESOLVED = 'resolved',
  ESCALATED = 'escalated'
}

export interface TaskComment {
  id: string;
  task_id: string;
  user_id: string;
  content: string;
  created_at: string;
  updated_at: string;
}

export interface TaskAttachment {
  id: string;
  task_id: string;
  filename: string;
  url: string;
  size: number;
  mime_type: string;
  uploaded_by: string;
  uploaded_at: string;
}

// Sprint types
export interface Sprint extends BaseEntity {
  project_id: string;
  name: string;
  goal?: string;
  start_date: string;
  end_date: string;
  status: SprintStatus;
  velocity: number;
  capacity: number;
  tasks: Task[];
  retrospective?: SprintRetrospective;
}

export enum SprintStatus {
  PLANNING = 'planning',
  ACTIVE = 'active',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export interface SprintRetrospective {
  id: string;
  sprint_id: string;
  what_went_well: string[];
  what_could_improve: string[];
  action_items: string[];
  created_by: string;
  created_at: string;
}

export interface SprintCreateForm {
  name: string;
  goal?: string;
  start_date: string;
  end_date: string;
  velocity?: number;
  capacity?: number;
}

// Meeting types
export interface Meeting extends BaseEntity {
  project_id: string;
  title: string;
  description?: string;
  start_time: string;
  end_time: string;
  status: MeetingStatus;
  meeting_url?: string;
  recording_url?: string;
  transcript?: string;
  attendees: MeetingAttendee[];
  summary?: MeetingSummary;
  action_items: ActionItem[];
}

export enum MeetingStatus {
  SCHEDULED = 'scheduled',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

export interface MeetingAttendee {
  user_id: string;
  name: string;
  email: string;
  status: AttendeeStatus;
  joined_at?: string;
  left_at?: string;
}

export enum AttendeeStatus {
  INVITED = 'invited',
  ACCEPTED = 'accepted',
  DECLINED = 'declined',
  ATTENDED = 'attended',
  NO_SHOW = 'no_show'
}

export interface MeetingSummary {
  id: string;
  meeting_id: string;
  summary: string;
  key_points: string[];
  decisions: string[];
  next_steps: string[];
  confidence_score: number;
  generated_at: string;
}

export interface ActionItem {
  id: string;
  meeting_id: string;
  task_id?: string;
  description: string;
  assignee_id?: string;
  due_date?: string;
  status: ActionItemStatus;
  created_at: string;
}

export enum ActionItemStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in_progress',
  COMPLETED = 'completed',
  CANCELLED = 'cancelled'
}

// Support types
export interface SupportTicket extends BaseEntity {
  organization_id: string;
  project_id?: string;
  title: string;
  description: string;
  status: TicketStatus;
  priority: TicketPriority;
  category: TicketCategory;
  assignee_id?: string;
  reporter_id: string;
  sla_deadline: string;
  resolution?: string;
  comments: TicketComment[];
  attachments: TicketAttachment[];
}

export enum TicketStatus {
  OPEN = 'open',
  IN_PROGRESS = 'in_progress',
  WAITING_FOR_CUSTOMER = 'waiting_for_customer',
  RESOLVED = 'resolved',
  CLOSED = 'closed'
}

export enum TicketPriority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  URGENT = 'urgent',
  CRITICAL = 'critical'
}

export enum TicketCategory {
  TECHNICAL = 'technical',
  BILLING = 'billing',
  FEATURE_REQUEST = 'feature_request',
  BUG_REPORT = 'bug_report',
  GENERAL = 'general'
}

export interface TicketComment {
  id: string;
  ticket_id: string;
  user_id: string;
  content: string;
  is_internal: boolean;
  created_at: string;
}

export interface TicketAttachment {
  id: string;
  ticket_id: string;
  filename: string;
  url: string;
  size: number;
  mime_type: string;
  uploaded_by: string;
  uploaded_at: string;
}

// API types
export interface ApiResponse<T> {
  data: T;
  message?: string;
  success: boolean;
}

export interface PaginatedResponse<T> {
  data: T[];
  pagination: Pagination;
}

export interface Pagination {
  page: number;
  limit: number;
  total: number;
  total_pages: number;
}

export interface ApiError {
  message: string;
  code: string;
  status: number;
  details?: Record<string, any>;
}

// Form types
export interface LoginForm {
  email: string;
  password: string;
  remember_me?: boolean;
}

export interface SignupForm {
  email: string;
  password: string;
  full_name: string;
  organization_name: string;
  accept_terms: boolean;
}

export interface PasswordResetForm {
  email: string;
}

export interface NewPasswordForm {
  token: string;
  password: string;
  confirm_password: string;
}

export interface ProjectCreateForm {
  name: string;
  description: string;
  client_contact: ClientContact;
  budget: number;
  currency: string;
  start_date?: string;
  end_date?: string;
}

export interface TaskCreateForm {
  title: string;
  description: string;
  type: TaskType;
  priority: TaskPriority;
  assignee_id?: string;
  estimate?: number;
  acceptance_criteria: string[];
  tags: string[];
}

// Agent types
export interface Agent {
  id: string;
  name: string;
  type: AgentType;
  status: AgentStatus;
  capabilities: AgentCapability[];
  settings: AgentSettings;
  last_active_at?: string;
}

export enum AgentType {
  INTAKE = 'intake',
  SPIN_UP = 'spin_up',
  PM = 'pm',
  COMMS = 'comms',
  RESEARCH = 'research',
  LAUNCH = 'launch',
  HANDOVER = 'handover',
  SUPPORT = 'support'
}

export enum AgentStatus {
  ACTIVE = 'active',
  INACTIVE = 'inactive',
  MAINTENANCE = 'maintenance',
  ERROR = 'error'
}

export interface AgentCapability {
  name: string;
  description: string;
  enabled: boolean;
  settings: Record<string, any>;
}

export interface AgentSettings {
  model: string;
  temperature: number;
  max_tokens: number;
  system_prompt: string;
  tools: string[];
}

// Notification types
export interface Notification extends BaseEntity {
  user_id: string;
  type: NotificationType;
  title: string;
  message: string;
  data?: Record<string, any>;
  read: boolean;
  read_at?: string;
  action_url?: string;
}

export enum NotificationType {
  TASK_ASSIGNED = 'task_assigned',
  TASK_UPDATED = 'task_updated',
  TASK_COMPLETED = 'task_completed',
  MEETING_SCHEDULED = 'meeting_scheduled',
  MEETING_REMINDER = 'meeting_reminder',
  PROJECT_UPDATED = 'project_updated',
  MILESTONE_DUE = 'milestone_due',
  TICKET_CREATED = 'ticket_created',
  TICKET_UPDATED = 'ticket_updated',
  SYSTEM_ALERT = 'system_alert'
}

// Dashboard types
export interface DashboardStats {
  active_projects: number;
  open_leads: number;
  sla_breaches: number;
  completed_tasks: number;
  upcoming_milestones: number;
  team_velocity: number;
  monthly_revenue: number;
  customer_satisfaction: number;
}

export interface ActivityFeedItem {
  id: string;
  type: ActivityType;
  title: string;
  description: string;
  user: {
    id: string;
    name: string;
    avatar_url?: string;
  };
  timestamp: string;
  metadata?: Record<string, any>;
}

export enum ActivityType {
  PROJECT_CREATED = 'project_created',
  PROJECT_UPDATED = 'project_updated',
  TASK_CREATED = 'task_created',
  TASK_UPDATED = 'task_updated',
  TASK_COMPLETED = 'task_completed',
  MEETING_SCHEDULED = 'meeting_scheduled',
  MEETING_COMPLETED = 'meeting_completed',
  MILESTONE_REACHED = 'milestone_reached',
  TICKET_CREATED = 'ticket_created',
  TICKET_RESOLVED = 'ticket_resolved',
  USER_JOINED = 'user_joined',
  INTEGRATION_CONNECTED = 'integration_connected'
}