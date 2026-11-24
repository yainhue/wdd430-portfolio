import { deleteProject } from "@/app/lib/actions";

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  link?: string;
  id: number;
}
        
export default function ProjectCard({title, description, technologies, link, id}: ProjectCardProps) {
  const idString = id.toString();
  
  return (
    <article className="p-4 border-l-4 border-purple-600 bg-gray-50 rounded ">
            <div className="flex flex-row justify-between mb-5 items">
      <h2 className="text-xl font-bold text-black text-center">{title}</h2>
      <form 
      action={deleteProject.bind(null, id.toString())}
      >
  <button
    type="submit"
    className="secondary-button"
  >
    ✕
  </button>
</form>
      </div>
      <p className="text-gray-700 mb-3">{description}</p>
      <p className="text-sm text-gray-600">
        <strong>Technologies:</strong> {technologies.join(', ')}

      </p>

      {link && (
        <p className="mt-2">
          <a href={link || "example.com"}  target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">View Project</a>
        </p>
      )}
      
    </article>
  );
}