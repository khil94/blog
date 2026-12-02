import { getAllVibeProjects, getVibeProjectById } from "@/constants/vibe-projects";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { VibeGallery } from "../_components/vibe-gallery";

type ProjectPageProps = { params: Promise<{ projectId: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllVibeProjects().map(({ id }) => ({ projectId: id }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const project = getVibeProjectById((await params).projectId);
  if (!project) notFound();

  return {
    title: `${project.title} | Vibe Coding Exhibition`,
    description: project.subtitle,
  };
}

export default async function ExhibitPage({ params }: ProjectPageProps) {
  const project = getVibeProjectById((await params).projectId);
  if (!project) notFound();

  return <VibeGallery key={project.id} selectedProject={project} />;
}
