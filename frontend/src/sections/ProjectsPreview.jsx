import React from "react";
import SectionTitle from "../components/ui/SectionTitle";
import { FeaturedProjectCard, ProjectCard } from "../components/projects/ProjectCard";
import { projects } from "../lib/projectsMeta";

const ProjectsPreview = () => {
  const featured = projects.filter((p) => p.featured);
  const rest = projects.filter((p) => !p.featured);

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 text-left">
      <SectionTitle title="Featured Projects" />

      {/* Featured projects */}
      <div className="max-w-6xl mx-auto mt-6 space-y-6">
        {featured.map((project, index) => (
          <FeaturedProjectCard
            key={project.slug}
            project={project}
            index={index}
          />
        ))}
      </div>

      {/* Rest of projects */}
      {rest.length > 0 && (
        <div className="max-w-6xl mx-auto mt-14">
          <h3 className="text-sm font-semibold uppercase tracking-[0.18em] text-lightText/50 mb-4">
            Other Projects
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {rest.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsPreview;
