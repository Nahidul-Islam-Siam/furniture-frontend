"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { Building2, Calendar, MapPin, ArrowRight, X } from "lucide-react";
import { useGetSettingPageQuery } from "@/redux/service/settingsApi";
import {
  CompletedProjectItem,
  parseCompletedProjects,
} from "@/lib/completedProjectsConfig";

export default function CompletedProjectsPage() {
  const { data: dbProjects, isLoading } =
    useGetSettingPageQuery("completed-projects");

  const projects = useMemo(
    () => parseCompletedProjects(dbProjects?.data?.htmlContent),
    [dbProjects]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [activeProject, setActiveProject] =
    useState<CompletedProjectItem | null>(null);
  const [activePhotoIndex, setActivePhotoIndex] = useState(0);

  const categories = useMemo(() => {
    const unique = Array.from(
      new Set(projects.map((p) => p.category).filter(Boolean))
    );
    return ["All", ...unique];
  }, [projects]);

  const filteredProjects = useMemo(() => {
    if (selectedCategory === "All") return projects;
    return projects.filter((p) => p.category === selectedCategory);
  }, [projects, selectedCategory]);

  return (
    <div className="min-h-screen bg-[#fcfbf9] text-neutral-900">
      {/* Header */}
      <section className="border-b border-stone-200 bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-700">
            UEF Engineering Portfolio
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-neutral-900 sm:text-4xl">
            Completed Projects
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-stone-600 sm:text-base">
            Explore our delivered laser-cut CNC gates, staircase railings,
            rooftop pergolas, showroom displays, and custom steel-wood furniture
            across Bangladesh.
          </p>

          {categories.length > 1 && (
            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition cursor-pointer ${
                    selectedCategory === cat
                      ? "bg-neutral-900 text-white"
                      : "border border-stone-200 bg-white text-stone-700 hover:border-stone-400"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        {isLoading ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-2xl border border-stone-200 bg-stone-100"
              />
            ))}
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-2xl border border-stone-200 bg-white p-12 text-center">
            <h2 className="text-lg font-semibold text-neutral-900">
              Completed projects showcase is being updated
            </h2>
            <p className="mt-2 text-sm text-stone-600">
              Need a custom CNC gate, railing, or furniture quote? Reach out to
              our engineering team.
            </p>
            <Link
              href="/contact"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-neutral-900 px-6 py-3 text-sm font-semibold text-white hover:bg-neutral-800"
            >
              Request Custom Order <ArrowRight className="size-4" />
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => {
                  setActiveProject(project);
                  setActivePhotoIndex(0);
                }}
                className="group cursor-pointer overflow-hidden rounded-2xl border border-stone-200 bg-white transition hover:-translate-y-0.5 hover:shadow-lg"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-stone-100">
                  {project.images?.[0] ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={project.images[0]}
                      alt={project.title}
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center text-xs text-stone-400">
                      No image
                    </div>
                  )}
                  {project.category && (
                    <span className="absolute left-3 top-3 rounded-full bg-black/75 px-3 py-1 text-[11px] font-semibold text-white">
                      {project.category}
                    </span>
                  )}
                </div>

                <div className="space-y-2 p-5">
                  <h2 className="line-clamp-2 text-base font-bold text-neutral-900">
                    {project.title}
                  </h2>
                  {project.description && (
                    <p className="line-clamp-2 text-xs leading-relaxed text-stone-600">
                      {project.description}
                    </p>
                  )}
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-2 text-[11px] text-stone-500">
                    {project.location && (
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="size-3.5" />
                        {project.location}
                      </span>
                    )}
                    {project.clientName && (
                      <span className="inline-flex items-center gap-1">
                        <Building2 className="size-3.5" />
                        {project.clientName}
                      </span>
                    )}
                    {project.completedDate && (
                      <span className="inline-flex items-center gap-1">
                        <Calendar className="size-3.5" />
                        {project.completedDate}
                      </span>
                    )}
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl bg-white p-5 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveProject(null)}
              aria-label="Close modal"
              className="absolute right-4 top-4 rounded-full bg-stone-100 p-2 text-stone-700 hover:bg-stone-200 cursor-pointer"
            >
              <X className="size-4" />
            </button>

            <span className="text-xs font-semibold uppercase tracking-wider text-amber-700">
              {activeProject.category}
            </span>
            <h2 className="mt-1 pr-8 text-xl font-bold text-neutral-900">
              {activeProject.title}
            </h2>

            {activeProject.images.length > 0 && (
              <div className="mt-4 space-y-3">
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-stone-100">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={
                      activeProject.images[activePhotoIndex] ||
                      activeProject.images[0]
                    }
                    alt={activeProject.title}
                    className="h-full w-full object-contain"
                  />
                </div>
                {activeProject.images.length > 1 && (
                  <div className="flex gap-2 overflow-x-auto pb-1">
                    {activeProject.images.map((img, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setActivePhotoIndex(idx)}
                        className={`h-16 w-20 shrink-0 overflow-hidden rounded-lg border-2 cursor-pointer ${
                          activePhotoIndex === idx
                            ? "border-neutral-900"
                            : "border-transparent opacity-70"
                        }`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img}
                          alt=""
                          className="h-full w-full object-cover"
                        />
                      </button>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeProject.description && (
              <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-stone-700">
                {activeProject.description}
              </p>
            )}

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 pt-4 text-xs text-stone-600">
              <div className="flex flex-wrap gap-4">
                {activeProject.location && (
                  <span>Location: {activeProject.location}</span>
                )}
                {activeProject.clientName && (
                  <span>Client: {activeProject.clientName}</span>
                )}
                {activeProject.completedDate && (
                  <span>Completed: {activeProject.completedDate}</span>
                )}
              </div>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-900 px-4 py-2 font-semibold text-white hover:bg-neutral-800"
              >
                Order Similar Design <ArrowRight className="size-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
