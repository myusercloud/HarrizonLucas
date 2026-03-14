import React, { useEffect, useMemo, useState } from "react";
import SectionTitle from "../components/ui/SectionTitle";
import { FeaturedProjectCard, ProjectCard } from "../components/projects/ProjectCard";
import { projectsMetaBySlug } from "../lib/projectsMeta";
import { APP_CONFIG } from "../lib/config";

const ProjectsPreview = () => {
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Optimised fetch
  const loadProjects = async () => {
    try {
      const res = await fetch(`${APP_CONFIG.apiBaseUrl}/api/projects`);
      if (!res.ok) throw new Error("Failed to load projects");

      const data = await res.json();
      setProjects(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const { featured, rest } = useMemo(() => {
    if (!projects || projects.length === 0) {
      return { featured: [], rest: [] };
    }
    const enriched = projects.map((p) => {
      const meta = projectsMetaBySlug[p.slug] || {};
      return { ...p, ...meta };
    });
    return {
      featured: enriched.filter((p) => p.featured),
      rest: enriched.filter((p) => !p.featured),
    };
  }, [projects]);

  if (loading)
    return (
      <section className="py-20 px-4 sm:px-6">
        <SectionTitle title="Projects" />
        <div className="max-w-6xl mx-auto mt-10 grid grid-cols-1 sm:grid-cols-2 gap-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="animate-pulse h-32 bg-gray-800/80 rounded-xl"
            ></div>
          ))}
        </div>
      </section>
    );

  if (error)
    return (
      <p className="text-center mt-12 text-red-500 font-medium">{error}</p>
    );

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 text-left">
      <SectionTitle title="Featured Projects" />

      {/* Featured projects */}
      <div className="max-w-6xl mx-auto mt-6 space-y-6">
        {featured.length === 0 && (
          <p className="text-sm text-lightText/60">
            Projects are loading from the backend. Mark a few key projects as
            featured in <code>projectsMetaBySlug</code> to highlight them here.
          </p>
        )}
        {featured.map((project, index) => (
          <FeaturedProjectCard key={project.id || project.slug || index} project={project} index={index} />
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
                key={project.id || project.slug || index}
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

