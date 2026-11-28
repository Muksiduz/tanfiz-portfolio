// src/store/useProjectStore.js

import { create } from "zustand";
import { getProjectBySlug, listProjects } from "../api/projectsApi";

let activeListRequest = null;

export const useProjectStore = create((set, get) => ({
  projects: [],
  projectsBySlug: {},
  currentProject: null,
  loadingList: false,
  loadingDetail: false,
  hasFetchedList: false,
  errorList: null,
  errorDetail: null,

  fetchProjects: async ({ force = false } = {}) => {
    const { hasFetchedList } = get();

    if (!force && hasFetchedList) {
      return get().projects;
    }

    if (activeListRequest && !force) {
      return activeListRequest;
    }

    set({ loadingList: true, errorList: null });

    activeListRequest = listProjects()
      .then((projects) => {
        const nextBySlug = { ...get().projectsBySlug };
        for (const project of projects) {
          if (project?.slug) {
            nextBySlug[project.slug] = project;
          }
        }

        set({
          projects,
          projectsBySlug: nextBySlug,
          loadingList: false,
          hasFetchedList: true,
          errorList: null,
        });

        return projects;
      })
      .catch((error) => {
        set({
          loadingList: false,
          errorList: error?.message || "Failed to load projects.",
        });
        return [];
      })
      .finally(() => {
        activeListRequest = null;
      });

    return activeListRequest;
  },

  fetchProjectBySlug: async (slug) => {
    if (!slug) {
      set({
        currentProject: null,
        loadingDetail: false,
        errorDetail: "Project not found.",
      });
      return null;
    }

    const { projectsBySlug, projects } = get();
    const cached =
      projectsBySlug[slug] || projects.find((item) => item.slug === slug) || null;

    set({
      currentProject: cached,
      loadingDetail: !cached,
      errorDetail: null,
    });

    try {
      const project = await getProjectBySlug(slug);

      set((state) => ({
        currentProject: project,
        projectsBySlug: {
          ...state.projectsBySlug,
          [slug]: project,
        },
        projects: state.projects.some((item) => item.slug === slug)
          ? state.projects.map((item) => (item.slug === slug ? project : item))
          : state.projects,
        loadingDetail: false,
        errorDetail: null,
      }));

      return project;
    } catch (error) {
      set((state) => ({
        currentProject: cached ? state.currentProject : null,
        loadingDetail: false,
        errorDetail: cached
          ? null
          : error?.message || "Project could not be loaded.",
      }));
      return cached;
    }
  },
}));

