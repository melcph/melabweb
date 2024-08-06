// components/ExternalLink.tsx

import React from 'react';

interface ExternalLinkProps {
  href: string;
  openInNewTab?: boolean;
  children: React.ReactNode;
}

const ExternalLink: React.FC<ExternalLinkProps> = ({ href, openInNewTab = false, children }) => {
  return (
    <a
      href={href}
      target={openInNewTab ? '_blank' : '_self'}
      rel={openInNewTab ? 'noopener noreferrer' : undefined}
      // className="text-blue-500 hover:underline"
    >
      {children}
    </a>
  );
};

export default ExternalLink;
