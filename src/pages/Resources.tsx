
import { useState } from "react";
import { TagFilter } from "@/components/resources/TagFilter";
import { ResourcesList } from "@/components/resources/ResourcesList";

export default function Resources() {
  const [tags, setTags] = useState<Record<string, string>>({});

  const handleSearch = (newTags: Record<string, string>) => {
    setTags(newTags);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Resources</h1>
        <p className="text-muted-foreground">
          View and filter cloud resources across providers
        </p>
      </div>

      <TagFilter onSearch={handleSearch} />
      <ResourcesList tags={tags} />
    </div>
  );
}
