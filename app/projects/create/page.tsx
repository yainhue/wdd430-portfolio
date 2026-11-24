import {createProject} from "@/app/lib/actions"

export default function CreateProjectForm() {
  return (
    <form className="max-w-2xl mx-auto p-6 bg-[#161e30] rounded-xl shadow-md space-y-6 mt-15" action={createProject}>

      <h2 className="text-2xl font-bold text-[#45598f]">
        Create New Project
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
          className="w-full rounded-md border px-3 py-2"
          placeholder="My Portfolio Website"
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
          className="w-full rounded-md border px-3 py-2"
          placeholder="Describe your project..."
        />
      </div>

      {/* <div>
        <label
          htmlFor="type"
          className="block mb-2 font-medium"
        >
          Project Type
        </label>

        <select
          id="type"
          name="type"
          required
          className="w-full rounded-md border px-3 py-2"
        >
          <option value="">Select a type</option>
          <option value="school">School</option>
          <option value="opensource">Open Source</option>
        </select>
      </div> */}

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
          className="w-full rounded-md border px-3 py-2"
          placeholder="Next.js, TypeScript, PostgreSQL"
        />
      </div>

      {/* <div>
        <label
          htmlFor="link"
          className="block mb-2 font-medium"
        >
          Repository Link
        </label>

        <input
          id="link"
          name="link"
          type="url"
          className="w-full rounded-md border px-3 py-2"
          placeholder="https://github.com/username/project"
        />
      </div> */}

      <button
        type="submit"
        className="bg-[#1c398e] text-white px-5 py-3 rounded-lg hover:bg-blue-800 transition-colors"
      >
        Save Project
      </button>

    </form>
  );
}