export const instant = false;

import { updateProject } from "@/app/lib/actions";
import { getProjectById } from "@/app/lib/projects-db";

export default async function Page(props: {
  params: Promise<{ id: string }>;
}) {
  const params = await props.params;
  const id = Number(params.id);

  const project = await getProjectById(id);

  if (!project) {
    return (
      <div className="text-center mt-15">
        <h1>Project not found</h1>
      </div>
    );
  }

  return (
    <form
      action={updateProject.bind(null, id)}
      className="max-w-2xl mx-auto p-6 bg-[#161e30] rounded-xl shadow-md space-y-6 mt-15"
    >
      <h2 className="text-2xl font-bold text-[#45598f]">
        Edit Project
      </h2>

      <div>
        <label
          htmlFor="title"
          className="block mb-2 font-medium"
        >
          Project Title
        </label>

        <input
          id="title"
          name="title"
          type="text"
          required
          defaultValue={project.title}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <div>
        <label
          htmlFor="description"
          className="block mb-2 font-medium"
        >
          Description
        </label>

        <textarea
          id="description"
          name="description"
          rows={4}
          required
          defaultValue={project.description}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <div>
        <label
          htmlFor="technologies"
          className="block mb-2 font-medium"
        >
          Technologies
        </label>

        <input
          id="technologies"
          name="technologies"
          type="text"
          defaultValue={project.technologies.join(", ")}
          className="w-full rounded-md border px-3 py-2"
        />
      </div>

      <button
        type="submit"
        className="bg-[#1c398e] text-white px-5 py-3 rounded-lg hover:bg-blue-800 transition-colors"
      >
        Update Project
      </button>
    </form>
  );
}