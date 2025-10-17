import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '@/lib/api';
import { toast } from 'sonner';
import type { Project, ProjectCreateForm, Task, TaskCreateForm, Sprint, SprintCreateForm } from '@/types';

// Query keys
export const projectKeys = {
  all: ['projects'] as const,
  lists: () => [...projectKeys.all, 'list'] as const,
  list: (filters: string) => [...projectKeys.lists(), { filters }] as const,
  details: () => [...projectKeys.all, 'detail'] as const,
  detail: (id: string) => [...projectKeys.details(), id] as const,
  tasks: (projectId: string) => [...projectKeys.detail(projectId), 'tasks'] as const,
  sprints: (projectId: string) => [...projectKeys.detail(projectId), 'sprints'] as const,
};

// Get all projects
export const useProjects = (filters?: Record<string, any>) => {
  return useQuery({
    queryKey: projectKeys.list(JSON.stringify(filters || {})),
    queryFn: async () => {
      const response = await api.get<Project[]>('/projects');
      return response.data.data;
    },
    staleTime: 1000 * 60 * 5, // 5 minutes
  });
};

// Get project by ID
export const useProject = (id: string) => {
  return useQuery({
    queryKey: projectKeys.detail(id),
    queryFn: async () => {
      const response = await api.get<Project>(`/projects/${id}`);
      return response.data.data;
    },
    enabled: !!id,
  });
};

// Create project mutation
export const useCreateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (project: ProjectCreateForm) => {
      const response = await api.post<Project>('/projects', project);
      return response.data.data;
    },
    onSuccess: (newProject) => {
      // Invalidate and refetch projects list
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      
      // Add the new project to the cache
      queryClient.setQueryData(projectKeys.detail(newProject.id), newProject);
      
      toast.success('Project created successfully!');
    },
    onError: (error: any) => {
      toast.error(`Failed to create project: ${error.response?.data?.message || error.message}`);
    },
  });
};

// Update project mutation
export const useUpdateProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, updates }: { id: string; updates: Partial<Project> }) => {
      const response = await api.put<Project>(`/projects/${id}`, updates);
      return response.data.data;
    },
    onSuccess: (updatedProject) => {
      // Update the project in the cache
      queryClient.setQueryData(projectKeys.detail(updatedProject.id), updatedProject);
      
      // Invalidate projects list to ensure consistency
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      
      toast.success('Project updated successfully!');
    },
    onError: (error: any) => {
      toast.error(`Failed to update project: ${error.response?.data?.message || error.message}`);
    },
  });
};

// Delete project mutation
export const useDeleteProject = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: string) => {
      await api.delete(`/projects/${id}`);
    },
    onSuccess: (_, deletedId) => {
      // Remove the project from the cache
      queryClient.removeQueries({ queryKey: projectKeys.detail(deletedId) });
      
      // Invalidate projects list
      queryClient.invalidateQueries({ queryKey: projectKeys.lists() });
      
      toast.success('Project deleted successfully!');
    },
    onError: (error: any) => {
      toast.error(`Failed to delete project: ${error.response?.data?.message || error.message}`);
    },
  });
};

// Get project tasks
export const useProjectTasks = (projectId: string) => {
  return useQuery({
    queryKey: projectKeys.tasks(projectId),
    queryFn: async () => {
      const response = await api.get<Task[]>(`/projects/${projectId}/tasks`);
      return response.data.data;
    },
    enabled: !!projectId,
  });
};

// Create task mutation
export const useCreateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, task }: { projectId: string; task: TaskCreateForm }) => {
      const response = await api.post<Task>(`/projects/${projectId}/tasks`, task);
      return response.data.data;
    },
    onSuccess: (newTask, { projectId }) => {
      // Invalidate project tasks
      queryClient.invalidateQueries({ queryKey: projectKeys.tasks(projectId) });
      
      toast.success('Task created successfully!');
    },
    onError: (error: any) => {
      toast.error(`Failed to create task: ${error.response?.data?.message || error.message}`);
    },
  });
};

// Update task mutation
export const useUpdateTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, taskId, updates }: { 
      projectId: string; 
      taskId: string; 
      updates: Partial<Task> 
    }) => {
      const response = await api.put<Task>(`/projects/${projectId}/tasks/${taskId}`, updates);
      return response.data.data;
    },
    onSuccess: (updatedTask, { projectId }) => {
      // Invalidate project tasks
      queryClient.invalidateQueries({ queryKey: projectKeys.tasks(projectId) });
      
      toast.success('Task updated successfully!');
    },
    onError: (error: any) => {
      toast.error(`Failed to update task: ${error.response?.data?.message || error.message}`);
    },
  });
};

// Delete task mutation
export const useDeleteTask = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, taskId }: { projectId: string; taskId: string }) => {
      await api.delete(`/projects/${projectId}/tasks/${taskId}`);
    },
    onSuccess: (_, { projectId }) => {
      // Invalidate project tasks
      queryClient.invalidateQueries({ queryKey: projectKeys.tasks(projectId) });
      
      toast.success('Task deleted successfully!');
    },
    onError: (error: any) => {
      toast.error(`Failed to delete task: ${error.response?.data?.message || error.message}`);
    },
  });
};

// Get project sprints
export const useProjectSprints = (projectId: string) => {
  return useQuery({
    queryKey: projectKeys.sprints(projectId),
    queryFn: async () => {
      const response = await api.get<Sprint[]>(`/projects/${projectId}/sprints`);
      return response.data.data;
    },
    enabled: !!projectId,
  });
};

// Create sprint mutation
export const useCreateSprint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, sprint }: { projectId: string; sprint: SprintCreateForm }) => {
      const response = await api.post<Sprint>(`/projects/${projectId}/sprints`, sprint);
      return response.data.data;
    },
    onSuccess: (newSprint, { projectId }) => {
      // Invalidate project sprints
      queryClient.invalidateQueries({ queryKey: projectKeys.sprints(projectId) });
      
      toast.success('Sprint created successfully!');
    },
    onError: (error: any) => {
      toast.error(`Failed to create sprint: ${error.response?.data?.message || error.message}`);
    },
  });
};

// Update sprint mutation
export const useUpdateSprint = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ projectId, sprintId, updates }: { 
      projectId: string; 
      sprintId: string; 
      updates: Partial<Sprint> 
    }) => {
      const response = await api.put<Sprint>(`/projects/${projectId}/sprints/${sprintId}`, updates);
      return response.data.data;
    },
    onSuccess: (updatedSprint, { projectId }) => {
      // Invalidate project sprints
      queryClient.invalidateQueries({ queryKey: projectKeys.sprints(projectId) });
      
      toast.success('Sprint updated successfully!');
    },
    onError: (error: any) => {
      toast.error(`Failed to update sprint: ${error.response?.data?.message || error.message}`);
    },
  });
};