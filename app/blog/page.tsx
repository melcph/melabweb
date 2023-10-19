// app/page.tsx
import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'

import Link from 'next/link'


export default function Blog() {
  
    // 1) Set blogs directory
    const blogDir = "blogs"
  
    // 2) Find all files in the blog directory
    const files = fs.readdirSync(path.join(blogDir))
  
    // 3) For each blog found
    const blogs = files.map(filename => {
  
      // 4) Read the content of that blog
      const fileContent = fs.readFileSync(path.join(blogDir, filename), 'utf-8')
  
      // 5) Extract the metadata from the blog's content
      const { data: frontMatter } = matter(fileContent)
  
      // 6) Return the metadata and page slug
        return {
            slug: filename.replace('.mdx', ''),
            frontMatter,
        }
    });
}