import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@shared/schema";
import { AlternatingText } from "./AlternatingText";

interface ProjectModalProps {
  project: Project | null;
  isOpen: boolean;
  onClose: () => void;
}

export function ProjectModal({ project, isOpen, onClose }: ProjectModalProps) {
  if (!project) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="max-w-4xl max-h-[90vh] overflow-y-auto" data-testid={`modal-project-${project.id}`}>
        <DialogHeader>
          <DialogTitle className="text-4xl mb-4">
            <AlternatingText text={project.title} />
          </DialogTitle>
        </DialogHeader>

        <div className="space-y-6">
          <div className="aspect-video w-full overflow-hidden rounded-md border border-card-border">
            <img
              src={project.imageUrl}
              alt={project.title}
              className="w-full h-full object-cover"
              data-testid={`img-project-${project.id}`}
            />
          </div>

          <div className="space-y-4">
            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">Technologies</h3>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech, index) => (
                  <Badge
                    key={index}
                    variant="secondary"
                    className={index % 2 === 0 ? "bg-primary/10 text-primary border-primary/20" : "bg-accent/10 text-accent border-accent/20"}
                    data-testid={`badge-tech-${index}`}
                  >
                    {tech}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <h3 className="text-sm font-semibold text-muted-foreground mb-2">Description</h3>
              <p className="text-foreground leading-relaxed" data-testid="text-project-description">
                {project.description}
              </p>
            </div>

            <div className="flex flex-wrap gap-3 pt-4">
              {project.liveUrl && (
                <Button asChild variant="default" className="bg-accent hover:bg-accent" data-testid="button-view-live">
                  <a href={project.liveUrl} target="_blank" rel="noopener noreferrer">
                    <ExternalLink className="h-4 w-4 mr-2" />
                    View Live
                  </a>
                </Button>
              )}
              {project.githubUrl && (
                <Button asChild variant="outline" className="border-primary text-primary hover:bg-primary/10" data-testid="button-view-github">
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                    <Github className="h-4 w-4 mr-2" />
                    GitHub
                  </a>
                </Button>
              )}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
