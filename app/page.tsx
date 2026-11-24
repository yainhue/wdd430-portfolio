
import CatGetter from '@/components/CatGetter';


// artificial delay
async function delay(ms: number) {
  return new Promise(resolve => setTimeout(resolve, ms));
}

export default async function Home() { 
    // await delay(4000);

  // since this returns a promise, it must have an "await"
  // const projects = await getProjects();
  
  return (
    <main className="container mx-auto px-4 py-12">
      <section className="text-center py-12">
        <h1 className="text-4xl font-bold mb-4 text-[#7073cf]">My Portfolio</h1>
        <p className="text-lg text-[#b5bdf7]">
          I'm a full-stack developer learning Next.js and React. Here are some of my recent projects.
        </p>
      </section>
      <div className='flex flex-wrap gap-4 justify-center'>
      <CatGetter width={300}height={450}/>
      </div>
    </main>
  );
}