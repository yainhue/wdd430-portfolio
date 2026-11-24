'use server';

import { sql } from '@vercel/postgres';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';
import { redirect } from 'next/navigation';

const ProjectFormSchema = z.object({
  title: z.string().min(2),
  description: z.string().min(10),
  technologies: z.string().min(2),
});

export async function deleteProject(id: string) {
  await sql`DELETE FROM projects WHERE id = ${id}`;
  revalidatePath('/projects');
    redirect('/projects');
}

export async function createProject(formData: FormData) {
  const raw = {
    title: formData.get('title'),
    description: formData.get('description'),
    technologies: formData.get('technologies'),
  };

  const parsed = ProjectFormSchema.safeParse(raw);
  if (!parsed.success) {
      console.log(parsed.error);
    throw new Error('Invalid project input.');
  }

  const { title, description, technologies } = parsed.data;

const technologiesArray = technologies
  .split(",")
  .map(t => t.trim())
  .filter(Boolean);

await sql.query(
  `
  INSERT INTO projects (
    title,
    description,
    technologies
  )
  VALUES ($1, $2, $3)
  `,
  [title, description, technologiesArray]
);

  revalidatePath('/projects');
  redirect('/projects');
}

export async function updateProject(
  id: number,
  formData: FormData
) {
  const raw = {
    title: formData.get("title"),
    description: formData.get("description"),
    technologies: formData.get("technologies"),
  };

  const parsed = ProjectFormSchema.safeParse(raw);

  if (!parsed.success) {
    console.log(parsed.error);
    throw new Error("Invalid project input.");
  }

  const { title, description, technologies } = parsed.data;

const technologiesArray = technologies
  .split(",")
  .map(t => t.trim())
  .filter(Boolean);

await sql.query(
  `  
  UPDATE projects
  SET
    title = $1,
    description = $2,
    technologies = $3
  WHERE id = $4
  `,
  [title, description, technologiesArray, id]
);

  revalidatePath("/projects");
  revalidatePath(`/projects/${id}`);

  redirect("/projects");
}