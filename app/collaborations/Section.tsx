// Section.tsx

import React from "react";
import CollaborationCard from "./collaborationCard";
import { Organization } from "./organizations";

const Section = ({
  title,
  organizations,
}: {
  title: string;
  organizations: Organization[];
}) => (
  <div>
    <h3 className="text-center">{title}</h3>
    <div className="px-8 grid grid-cols-2 lg:grid-cols-3 gap-8 justify-center mx-auto">
      {organizations.map((org) => (
        <CollaborationCard
          key={org.name} // Assuming org.name is unique
          {...org} // Spread the org object
        />
      ))}
    </div>
  </div>
);

export default Section;
