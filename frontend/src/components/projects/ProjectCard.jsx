import React from "react";
import { motion } from "framer-motion";
import { FiGithub, FiExternalLink } from "react-icons/fi";

const badgeClass =
  "inline-flex items-center rounded-full border border-accent/40 px-2.5 py-0.5 text-[11px] font-medium text-accent/90 bg-accent/5";

export const FeaturedProjectCard = ({ project, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.08, duration: 0.5, ease: "easeOut" }}
      className="group relative overflow-hidden rounded-2xl border border-gray-800/80 bg-gradient-to-br from-gray-900/80 via-gray-900/60 to-gray-900/20 shadow-soft hover:shadow-accent/30 hover:-translate-y-1.5 transition-all duration-300"
    >
      <div className="grid grid-cols-1 md:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] gap-6 p-6 md:p-8">
        {/* Text content */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-accent/80">
              Featured Project
            </span>
          </div>

          <h3 className="text-xl md:text-2xl font-semibold text-lightText">
            {project.title}
          </h3>

          {project.problem && (
            <p className="text-sm text-lightText/70 leading-relaxed">
              <span className="font-medium text-lightText/90">Problem: </span>
              {project.problem}
            </p>
          )}

          {project.architecture && (
            <p className="text-sm text-lightText/65 leading-relaxed">
              <span className="font-medium text-lightText/85">
                Architecture:
              </span>{" "}
              {project.architecture}
            </p>
          )}

          {project.challenges && project.challenges.length > 0 && (
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-lightText/50">
                Key Challenges
              </p>
              <ul className="space-y-1.5 text-sm text-lightText/70 list-disc list-inside">
                {project.challenges.slice(0, 3).map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          )}

          {project.tech && project.tech.length > 0 && (
            <div className="flex flex-wrap gap-1.5 pt-1">
              {project.tech.map((t) => (
                <span key={t} className={badgeClass}>
                  {t}
                </span>
              ))}
            </div>
          )}

          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.githubUrl && (
              <button
                type="button"
                onClick={() => window.open(project.githubUrl, "_blank")}
                className="inline-flex items-center gap-1.5 text-xs text-lightText/80 hover:text-accent transition-colors"
              >
                <FiGithub className="h-4 w-4" />
                <span>View code</span>
              </button>
            )}
            {project.liveUrl || project.link ? (
              <button
                type="button"
                onClick={() =>
                  window.open(project.liveUrl || project.link, "_blank")
                }
                className="inline-flex items-center gap-1.5 text-xs text-lightText/80 hover:text-accent transition-colors"
              >
                <FiExternalLink className="h-4 w-4" />
                <span>Live demo</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Thumbnail */}
        <div className="relative">
          {project.image && (
            <div className="relative h-40 md:h-full rounded-xl overflow-hidden border border-gray-800/70 bg-gray-900/60">
              <img
                src={`http://localhost:5000${project.image}`}
                alt={project.title}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </div>
          )}

          {/* Subtle gradient overlay for visual depth */}
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-accent/5 via-transparent to-accent/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        </div>
      </div>
    </motion.article>
  );
};

export const ProjectCard = ({ project, index }) => {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ delay: index * 0.04, duration: 0.4, ease: "easeOut" }}
      className="group flex flex-col rounded-xl border border-gray-800/80 bg-gray-900/60 p-5 hover:border-accent/50 hover:-translate-y-1 hover:shadow-accent/20 transition-all duration-300"
    >
      {project.image && (
        <div className="mb-4 overflow-hidden rounded-lg border border-gray-800/70">
          <img
            src={`http://localhost:5000${project.image}`}
            alt={project.title}
            loading="lazy"
            className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </div>
      )}

      <h3 className="text-base md:text-lg font-semibold text-lightText">
        {project.title}
      </h3>
      <p className="mt-1 text-sm text-lightText/70 line-clamp-3">
        {project.description}
      </p>

      {project.tech && project.tech.length > 0 && (
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 6).map((t) => (
            <span key={t} className={badgeClass}>
              {t}
            </span>
          ))}
        </div>
      )}

      <div className="mt-4 flex flex-wrap items-center gap-3 text-xs text-lightText/70">
        {project.githubUrl && (
          <button
            type="button"
            onClick={() => window.open(project.githubUrl, "_blank")}
            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
          >
            <FiGithub className="h-4 w-4" />
            <span>Code</span>
          </button>
        )}
        {(project.liveUrl || project.link) && (
          <button
            type="button"
            onClick={() =>
              window.open(project.liveUrl || project.link, "_blank")
            }
            className="inline-flex items-center gap-1 hover:text-accent transition-colors"
          >
            <FiExternalLink className="h-4 w-4" />
            <span>Live</span>
          </button>
        )}
      </div>
    </motion.article>
  );
};

