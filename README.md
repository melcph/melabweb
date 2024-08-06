## Add a new project

You can use this markdown file in .mdx format (nameOfFile.mdx).
If the project is still currently being worked on, you can remove the "finished" variable in the metadata, or set it to false.
As for the skills, select at least one of them that is associated with your project.

```
---
title: Some title here
description: A short description of the project here
imageUrl: /images/projects/path_to_picture.png
finished: true
skills:
  - Accessible Interaction Design
  - Extended Reality
  - Sonic Interaction Design
  - Haptic Interfaces
  - Participatory Design
  - Multisensory Interactions
---

# Example of a heading

## Example of a subheading

And some body text here.

Some more here.

## Selected Publications
- [Caption text](https://melcph.create.aau.dk/)

```

### Adding Media Components

I have written components that you can add to your markdown content, to add more "life" to it: such as optimized image, external links,
image galleries and video components (at the moment only for YouTube videos, contact me or create an issue here to request more embedded
video services).

> **_NOTE:_** Ensure that any images you want to add to your project are placed in the `/public/images/projects/` directory of the repository. Use descriptive filenames to make it easy to reference them in your `.mdx` file.


#### Adding an image
To add an image to your project, use the `MdxImage` component. It also supports `gif` format. Here is an example:

```
<MdxImage src="/images/projects/path_to_image.png" alt="Description of image" width={600} height={400} />
```

#### Adding an Image Gallery (MdxImageGallery)

To add an image gallery, use the `MdxImageGallery` component. Here is an example:

```
<MdxImageGallery 
  images={[
    {src: '/images/projects/image1.png', alt: 'Description of image 1'},
    {src: '/images/projects/image2.png', alt: 'Description of image 2'},
    {src: '/images/projects/image3.png', alt: 'Description of image 3'},
  ]}
/>
```

#### Adding an External Link (MdxExternalLink)

To add an external link, use the `MdxExternalLink` component. Here is an example:

```
<MdxExternalLink href="https://example.com" openInNewTab>Link Text</MdxExternalLink>
```

#### Adding a Video (MdxVideoComponent)

To add a video, use the `MdxVideoComponent` component. Here is an example:

```
<MdxVideoComponent src="https://youtu.be/example_video" controls={false} autoPlay loop />
```

## Making a Pull Request on GitHub
If you want to contribute by adding your content directly from the GitHub website, follow these steps:

0. (Optional) Fork the Repository:
- Navigate to the repository on GitHub and click the "Fork" button at the top right of the page. This creates a copy of the repository under your GitHub account.

1. Create a New Branch:
- Navigate to the repository on GitHub.
- Click on the "Code" button and then on the branch dropdown.
- Type a new branch name and click "Create branch".

2. Add Your Changes:
- Navigate to the content/projects directory (or the appropriate directory for your content).
- Click the "Add file" button and select "Create new file".
- Name your file with the .mdx extension (e.g., myProject.mdx).
- Add your project content in the new file using the provided template and components (`MdxImage`, `MdxImageGallery`, `MdxExternalLink`, and `MdxVideoComponent`).

3. Commit Your Changes:
- Once you've added your content, scroll down to the bottom of the page.
- Add a commit message describing your changes and click "Commit new file".
- You can repeat steps 2 and 3 to make multiple commits within the same branch if needed. Such as for example, adding images.

4. Create a Pull Request:
- Navigate back to the main page of the repository.
- Click on the "Pull Requests" tab, then click the "New Pull Request" button.
- Ensure that the base repository is set to the original repository and the base branch is set to main (or the appropriate branch).
- Click "Create Pull Request" and provide a description of your changes.
- Click "Create Pull Request" again to submit.

5. Reviewer approves or declines pull request

## Questions

If you have any questions, you can create a new issue in the GitHub repository, or you can just ask me directly: Christian Tsalidis at cvtdz@create.aau.dk

---

# NextJS Readme

This is a [Next.js](https://nextjs.org/) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/basic-features/font-optimization) to automatically optimize and load Inter, a custom Google Font.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js/) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/deployment) for more details.
