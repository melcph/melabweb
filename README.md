We've written this Readme as a guide for showing you how to modify the content of the ME lab's website directly using GitHub.

> **_NOTE:_** To modify it, you need to be a part of the `webdevs` team in Me labs' GitHub organization account. The website is hosted in Vercel. Only the admin can push content to the production version of the website. Therefore, if you want to change anything in the website, make a new branch, add your content to it, and lastly make a pull request. The admin (at the moment (August 2024) it is me: Christian Tsalidis) shall be the one to approve it or decline it. In Vercel, there is a limit of 100 GB of available free bandwidth, therefore it is important to try to keep media as optimized as possible. I created an embedded video component for adding YouTube videos in MDX files, allowing us to save bandwidth from videos.


## Questions

If you have any questions, you can create a new issue in the GitHub repository, or you can just ask me directly: Razvan Paisa @ rpa@create.aau.dk

## Add a new project

You can use this markdown file in .mdx format (nameOfFile.mdx).
If the project is still currently being worked on, you can remove the "finished" variable in the metadata, or set it to false.
As for the skills, select at least one of them that is associated with your project.

```md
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

> **_NOTE:_** Make sure that the image you upload is on a 1:1 ratio.

## Selected Publications
- [Caption text](https://melcph.create.aau.dk/)

```

### Adding Media Components

I have written components that you can add to your markdown content, to add more "life" to it: such as optimized image, external links,
image galleries and video components (at the moment only for YouTube videos, contact me or create an issue here to request more embedded
video services).

For adding any media files, upload them to the "web assets" GitHub repository of the lab: https://github.com/melcph/web-assets . I made this repository to save bandwidth usage on our side, as we are using the free plan in Vercel.

> **_NOTE:_** Ensure that any images you want to add to your project are placed in the `/public/images/projects/` directory of the repository. Use descriptive filenames to make it easy to reference them in your `.mdx` file.


#### Adding an image
To add an image to your project, use the `MdxImage` component. It also supports `gif` format. Here is an example:

```mdx
<MdxImage src="/images/projects/path_to_image.png" alt="Description of image" width={600} height={400} />
```

#### Adding an Image Gallery (MdxImageGallery)

To add an image gallery, use the `MdxImageGallery` component. Here is an example:

```mdx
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

```mdx
<MdxExternalLink href="https://example.com" openInNewTab>Link Text</MdxExternalLink>
```

#### Adding a Video (MdxVideoComponent)

To add a video, use the `MdxVideoComponent` component. Here is an example:

```mdx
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


## Project Members Management

This guide explains how to update the list of current and former members in your project. The data for members is managed in two files:

- `app/project/people/CurrentMembers.tsx`
- `app/project/people/FormerMembers.tsx`

Images of the people should be placed in the `public/images/people/` directory.

### Updating Current Members

To update the list of current members, follow these steps:

1. Open the `app/project/people/CurrentMembers.tsx` file.
2. Locate the `people` array.
3. Add, remove, or update the objects within this array to reflect the current members.

#### Example

Here is an example of how to add a new current member:

```tsx
const people = [
  {
    name: "New Member Name",
    role: "New Member Role",
    url: "http://newmemberwebsite.com",
    iconSrc: "/images/people/NewMember.jpg",
  },
  // Existing members...
];
```

#### Adding an Image for the member
1. Save the image of the new member in the `public/images/people/` directory.
2. Update the `iconSrc` field in the people array with the path to the new image.

### Updating Former Members
To update the list of former members, follow these steps:

1. Open the app/project/people/FormerMembers.tsx file.
2. Locate the formerMembers array.
3. Add, remove, or update the objects within this array to reflect the former members. The list will automatically be sorted alphabetically by name.

#### Example
Here is an example of how to add a new former member:

```tsx
const formerMembers: FormerMember[] = [
  {
    name: "New Former Member Name",
    role: "New Former Member Role",
    url: "http://newformermemberwebsite.com",
  },
  // Existing former members...
];
```

> **_NOTE:_** There is no need to add an image for former members, as the list only displays their name, role, and a link to their profile.

### Folder Structure
Your folder structure should look like this:

```
/app/project/people
  - ...
  - CurrentMembers.tsx
  - FormerMembers.tsx
/public/images/people
  - NewMember.jpg
  - ExistingMember1.png
  - ExistingMember2.jpg
  - ...

```


## Updating Collaboration Data

To update the collaboration data, follow these steps:

### 1. Update Existing Organizations

If you need to update an existing organization, modify the relevant entry in the `organizations.tsx` file located at `app/collaborations/organizations.tsx`.

```tsx
// Example: Update the URL of an existing organization
export const academic: Organization[] = [
  {
    name: "Nordic SMC",
    url: "https://newurl.example.com/", // Updated URL
    iconSrc: "/images/collaborations/nordicsmc.png",
    iconAlt: "Nordic SMC Collaboration",
  },
  // ... other organizations
];
```

### 2. Add a New Organization
To add a new organization, insert a new entry into the relevant section array in `organizations.tsx`. Also, add the organization's image to the `public/images/collaborations/` directory.

```tsx
// Example: Add a new organization to the academic section
export const academic: Organization[] = [
  {
    name: "New Academic Organization",
    url: "https://newacademic.example.com/",
    iconSrc: "/images/collaborations/example_1.png", // Ensure this image exists in the public/images/collaborations directory
    iconAlt: "New Academic Organization Collaboration",
  },
  // ... other organizations
];

```
Make sure to upload the organization's logo image to the following path:

- `public/images/collaborations/example_1.png`

### 3. Remove an organization
To remove an organization, simply delete the relevant entry from the array in `organizations.tsx`.

```tsx
// Example: Remove an organization from the academic section
export const academic: Organization[] = [
  // Removed the specific organization entry
  // ... remaining organizations
];
```


### 4. Create a New Section
To create a new section, define a new array for the organizations in the `organizations.tsx` file and add it to the sections array. Also, add the organization's image to the appropriate directory.

```tsx
// Example: Create a new section for governmental organizations
export const governmental: Organization[] = [
  {
    name: "New Governmental Organization",
    url: "https://newgovernmental.example.com/",
    iconSrc: "/images/collaborations/governmental/example_3.png", // Ensure this image exists in the public/images/collaborations/governmental directory
    iconAlt: "New Governmental Organization Collaboration",
  },
  // ... other organizations
];

export const sections = [
  { title: "Academic Institutions", organizations: academic },
  { title: "Industrial Partners", organizations: industrial },
  { title: "Public Sector", organizations: publicSector },
  { title: "With the support of", organizations: supporters },
  { title: "Governmental Organizations", organizations: governmental }, // Add the new section here
];

```

Make sure to upload the organization's logo image to the following path:

- `public/images/collaborations/governmental/example_3.png`

### Example Directory Structure

```
app/
  collaborations/
    organizations.tsx
    ...
public/
  images/
    collaborations/
      example_1.png
      supporters/
        example_2.png
      governmental/
        example_3.png

```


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
