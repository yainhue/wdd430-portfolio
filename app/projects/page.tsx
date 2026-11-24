import ProjectDisplay from "@/components/ProjectDisplay";
import Link from "next/link";

import { Suspense } from "react";

// export default async function ProjectsPage(props: {
//   searchParams?: Promise<{ query?: string; page?: string }>;
// }) {
//   const searchParams = await props.searchParams;
//   const query = searchParams?.query || '';
//   const currentPage = Number(searchParams?.page) || 1;

// const projects = await fetchFilteredProjects(query, currentPage);

export default async function ProjectsPage({
  searchParams,
}: {
  searchParams?: Promise<{
    query?: string;
    page?: string;
  }>;
}) {

  return (
    <main className="container mx-auto px-4 py-12">
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4 text-[#7073cf]">Projects Overview</h1>
        <Link href="/api/projects">API Endpoint - GET All Projects</Link>
        <ul className="m-5">
          <li><Link href="/api/projects/1">API Endpoint - GET Project ID 1</Link></li>
          <li><Link href="/api/projects/5">API Endpoint - GET Project ID 5</Link></li>
          <li><Link href="/api/projects/9">API Endpoint - GET Project ID 9</Link></li>
          </ul>
      </section>
      <div>
        <Suspense fallback={<p className="text-center text-2xl">Loading projects...</p>}>
        <ProjectDisplay searchParams={searchParams}></ProjectDisplay>
        </Suspense>
      </div>
    </main>
  );

}