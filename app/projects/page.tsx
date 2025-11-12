"use client";

import Section from "@/components/Section";
import ProjectCard from "@/components/ProjectCard";
import { getProjects } from "@/content/projects";

export default function ProjectsPage() {
  const list = getProjects();
  return (
    <main className="min-h-screen bg-white text-neutral-900">
      <section className="container py-12 md:py-20">
        <h1 className="text-3xl md:text-5xl font-bold tracking-tight text-center">
          Projects
        </h1>
        <p className="mt-3 text-center text-neutral-600 max-w-2xl mx-auto">
          Selected technical, creative, and personal work.
        </p>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((p) => (
            <div
              key={p.slug}
              className="group rounded-2xl border border-neutral-200 bg-white shadow-sm hover:shadow-lg hover:-translate-y-1 transform transition-all duration-300"
            >
              <ProjectCard p={p} />
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
