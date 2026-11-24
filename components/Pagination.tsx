'use client';

import Link from 'next/link';
import { useSearchParams, usePathname, useRouter } from 'next/navigation';

// interface Project {
//   totalPages: string;
// }

export function Pagination() {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const params = new URLSearchParams(searchParams);
  let currentPage = Number(params.get("page")) || 1

function createPageURL(pageNumber: number) {
  const newPage = Math.max(1, pageNumber);

  params.set("page", newPage.toString());

  return `${pathname}?${params.toString()}`;
}
  return (
    <div className="p-4 bg-gray-800 rounded my-15 text-black flex justify-center gap-10">
    <Link className=" bg-gray-600 p-6 text-xl hover:bg-gray-500 cursor-pointer w-50" href={createPageURL(currentPage - 1)}>Previous Page</Link>
    <Link className=" bg-gray-600 p-6 text-xl hover:bg-gray-500 cursor-pointer w-50" href={createPageURL(currentPage + 1)}>Next Page</Link>
    </div>
  );
}