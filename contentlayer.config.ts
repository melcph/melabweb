import { defineDocumentType, makeSource } from 'contentlayer/source-files'

export const Post = defineDocumentType(() => ({
  name: 'Post',
  filePathPattern: `**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: {
      type: 'string',
      description: 'The title of the post',
      required: true,
    },
    date: {
      type: 'date',
      description: 'The date of the post',
      required: true,
    },
  },
  computedFields: {
    slug: {
      type: 'string',
      resolve: (post) => post._raw.flattenedPath.replace('posts/', ''),
    },
    url: {
      type: 'string',
      resolve: (post) => `${post._raw.flattenedPath}`,
    },
  },
}))

// project type
export const Project = defineDocumentType(() => ({
  name: 'Project',
  filePathPattern: `**/*.mdx`,
  contentType: 'mdx',
  fields: {
    title: {
      type: 'string',
      description: 'The title of the project',
      required: true,
    },
    description: {
      type: 'string',
      description: 'Description of the project',
      required: true,
    },
    imageUrl: {
      type: 'string',
      description: 'Image source of the project',
      required: true,
    },
    skills: {
      type: 'list',
      of: {
        type: 'string',
      },
      description: 'Skills used in the project',
      required: true,
    },
    finished: {
      type: 'boolean',
      description: 'Is the project finished?',
      required: false,
    },
  },
  computedFields: {
    slug: {
      type: 'string',
      resolve: (project) => project._raw.flattenedPath.replace('projects/', '')
    },
    url: {
      type: 'string',
      resolve: (project) => project._raw.flattenedPath,
    },
    urlAsRelatedProject: {
      type: 'string',
      resolve: (project) => project._raw.flattenedPath.replace('projects/', ''),
    },
  },
}))

export default makeSource({
  contentDirPath: 'content',
  contentDirInclude: ['projects', 'posts'],
  documentTypes: [Post, Project],
  mdx: {
    remarkPlugins: [],
    rehypePlugins: [],
  },
})