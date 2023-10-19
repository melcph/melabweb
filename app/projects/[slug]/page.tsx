import { Project, allProjects } from "contentlayer/generated";
import { Metadata } from "next";
import { notFound } from "next/navigation";
import { useMDXComponent } from "next-contentlayer/hooks";
import { MDXComponents } from "mdx/types";
import Image from "next/image";
import Navigation from "@/app/components/nav";
import Footer from "@/app/footer/footer";

// Gets the post for the current page slug
// Renders the 404 page if the post does not exist. See https://beta.nextjs.org/docs/api-reference/notfound
function getProject(slug: string): Project {
  const project = allProjects.find((p) => p.slug === slug);
  // console.log("This is the slug: " + slug);
  if (!project) notFound();
  return project;
}

// Statically generates all post pages
// See https://beta.nextjs.org/docs/api-reference/generate-static-params
export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }));
}

// Generates page metadata for the current post
// See https://beta.nextjs.org/docs/api-reference/metadata#generatemetadata-function
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const post = getProject(params.slug);
  return { title: post.title, description: post.description };
}

// Add your custom React components here to use them in your MDX files
const mdxComponents: MDXComponents = {};

export default function Project({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug);
  const MDXContent = useMDXComponent(project.body.code);

  return (
    <>
      <Navigation />
      <div className=" bg-black bg-opacity-70 min-h-screen">
        <main className="mt-16 mx-auto  py-16 ">
          <article className="mx-auto max-w-5xl">
            <header className="flex flex-col p-6 rounded-lg bg-black bg-opacity-30">
              <h1 className=" text-4xl">
                {project.title}: {project.description}
              </h1>

              {/* Image Section */}
              <div className="relative h-40 md:h-60 lg:h-96 mt-6 shadow-lg">
                <Image
                  src={project.imageUrl}
                  alt={project.title}
                  fill={true}
                  objectFit="cover"
                />
              </div>
            </header>

            <div className="prose m-6 mt-16 lg:prose-lg dark:text-white dark:prose-headings:text-white dark:prose-a:text-white">
              <MDXContent components={mdxComponents} />
            </div>
          </article>
        </main>
      </div>

      <Footer />
    </>
  );
}
