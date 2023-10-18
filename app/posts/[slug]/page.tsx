import { Post, allPosts } from 'contentlayer/generated'
import { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { useMDXComponent } from 'next-contentlayer/hooks'
import { MDXComponents } from 'mdx/types'

// Gets the post for the current page slug
// Renders the 404 page if the post does not exist. See https://beta.nextjs.org/docs/api-reference/notfound
function getPost(slug: string): Post {
  const post = allPosts.find((p) => p.slug === slug)
  if (!post) notFound()
  return post
}

// Statically generates all post pages
// See https://beta.nextjs.org/docs/api-reference/generate-static-params
export function generateStaticParams() {
  return allPosts.map((post) => ({ slug: post.slug }))
}

// Generates page metadata for the current post
// See https://beta.nextjs.org/docs/api-reference/metadata#generatemetadata-function
export function generateMetadata({
  params,
}: {
  params: { slug: string }
}): Metadata {
  const post = getPost(params.slug)
  return { title: post.title }
}

// Add your custom React components here to use them in your MDX files
const mdxComponents: MDXComponents = {}

export default function Post({ params }: { params: { slug: string } }) {
  const post = getPost(params.slug)
  const MDXContent = useMDXComponent(post.body.code)

  return (
    <main className=" min-h-screen mx-auto max-w-2xl py-16 text-center">
      <article className="mx-auto max-w-3xl">
        <header className="flex flex-col">
          <h1 className="text-3xl">{post.title}</h1>
          <time
            className="order-first mb-4 text-sm text-slate-600"
            dateTime={post.date}
          >
            {new Date(post.date).toLocaleDateString()}
          </time>
        </header>

        <div className="prose mt-16">
          <MDXContent components={mdxComponents} />
        </div>
      </article>
    </main>
  )
}