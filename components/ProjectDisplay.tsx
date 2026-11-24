import {Pagination} from '@/components/Pagination';
import {fetchFilteredProjects} from "@/app/lib/projects-db"
import ProjectList from '@/components/ProjectList';
import {ProjectSearch} from '@/components/ProjectSearch';


export default async function ProjectDisplay(props: {
  searchParams?: Promise<{ query?: string; page?: string }>;
}) {
  const searchParams = await props.searchParams;
  const query = searchParams?.query || '';
  const currentPage = Number(searchParams?.page) || 1;
  
  const projects = await fetchFilteredProjects(query, currentPage);

    return(
    <div>
            <div className="p-4 border-l-4 border-purple-600 bg-gray-50 rounded my-15 text-black">
            <ProjectSearch></ProjectSearch>
            </div>
            <div>
            <ProjectList projects={projects} />
          </div>
          <Pagination></Pagination>
    </div>
        );

}
