import { Project, allProjects } from 'contentlayer/generated'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { useMDXComponent } from 'next-contentlayer/hooks'
import { MDXComponents } from 'mdx/types'
import Image from 'next/image'

// Gets the post for the current page slug
// Renders the 404 page if the post does not exist. See https://beta.nextjs.org/docs/api-reference/notfound
function getProject(slug: string): Project {
  const project = allProjects.find((p) => p.slug === slug)
  // console.log("This is the slug: " + slug);
  if (!project) notFound()
  return project
}

// Statically generates all post pages
// See https://beta.nextjs.org/docs/api-reference/generate-static-params
export function generateStaticParams() {
  return allProjects.map((project) => ({ slug: project.slug }))
}

// Generates page metadata for the current post
// See https://beta.nextjs.org/docs/api-reference/metadata#generatemetadata-function
export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const post = getProject(params.slug)
  return { title: post.title, description: post.description }
}

// Add your custom React components here to use them in your MDX files
const mdxComponents: MDXComponents = {}

export default function Project({ params }: { params: { slug: string } }) {
  const project = getProject(params.slug)
  const MDXContent = useMDXComponent(project.body.code)

  return (
    <main className=" min-h-screen mx-auto max-w-2xl py-16 text-center">
      <article className="mx-auto max-w-3xl">
        <header className="flex flex-col">
          <h1 className="text-3xl">{project.title}</h1>
          <Image src={project.imageUrl} alt={project.title} width={500} height={500} />
        </header>

        <div className="prose mt-16">
          <MDXContent components={mdxComponents} />
        </div>
      </article>
    </main>
  )
}