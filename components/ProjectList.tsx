
import React from 'react';
import type { Project, ProjectStatus } from '../types';
import { ProjectCard } from './ProjectCard';
import { PROJECT_STATUS_ORDER, statusStyles } from '../constants';


interface ProjectListProps {
  projects: Project[];
  onEditProject: (project: Project) => void;
}

const ProjectColumn: React.FC<{
  status: ProjectStatus;
  projects: Project[];
  onEditProject: (project: Project) => void;
}> = ({ status, projects, onEditProject }) => {
  const style = statusStyles[status];

  return (
    <div className="flex-shrink-0 w-80">
      <div className="flex flex-col h-full bg-slate-100 rounded-xl">
        <div className={`flex items-center justify-between p-3 rounded-t-xl sticky top-0 bg-slate-100 z-10`}>
          <div className="flex items-center">
            <span className={`w-3 h-3 mr-2 rounded-full ${style.dot}`}></span>
            <h2 className={`text-sm font-bold ${style.text}`}>{status.replace('_', ' ')}</h2>
          </div>
          <span className={`px-2 py-0.5 text-xs font-semibold rounded-full ${style.bg} ${style.text}`}>
            {projects.length}
          </span>
        </div>
        <div className="p-3 space-y-4 overflow-y-auto">
          {projects.length > 0 ? (
            projects.map(project => (
              <ProjectCard key={project.id} project={project} onEdit={() => onEditProject(project)} />
            ))
          ) : (
            <div className="text-center text-sm text-slate-500 p-4 border-2 border-dashed border-slate-300 rounded-lg">
              Nenhuma obra nesta etapa.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};


export const ProjectList: React.FC<ProjectListProps> = ({ projects, onEditProject }) => {
  const projectsByStatus = React.useMemo(() => {
    return projects.reduce((acc, project) => {
      const { status } = project;
      if (!acc[status]) {
        acc[status] = [];
      }
      acc[status].push(project);
      return acc;
    }, {} as Record<ProjectStatus, Project[]>);
  }, [projects]);


  return (
    <div className="flex flex-col h-full overflow-hidden">
      <div className="flex-grow overflow-x-auto pb-4">
        <div className="flex space-x-4 h-full">
          {PROJECT_STATUS_ORDER.map(status => (
            <ProjectColumn
              key={status}
              status={status}
              projects={projectsByStatus[status] || []}
              onEditProject={onEditProject}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
