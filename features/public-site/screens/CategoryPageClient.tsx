'use client';

import { useState } from 'react';
import { Star, ChevronDown, Globe } from 'lucide-react';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { CapabilityDropdownChip } from '../components/shared';
import { useCapabilityActions, useSelectedCapabilities } from '@/hooks/use-capabilities-config';
import ToolIcon from '@/components/ToolIcon';
import { useUsedByApps } from '../lib/hooks/use-used-by-apps';

function formatStars(n: number): string {
  if (!n) return '0';
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

interface CategoryPageClientProps {
  category: {
    id: string;
    name: string;
    slug: string;
    description?: string;
    color?: string;
    proprietaryApplications: Array<{
      id: string;
      name: string;
      slug: string;
      description?: string;
      simpleIconSlug?: string | null;
      simpleIconColor?: string | null;
      openSourceAlternatives: Array<{
        id: string;
        name: string;
        slug: string;
        description?: string;
        githubStars?: number;
        license?: string;
        repositoryUrl?: string;
        websiteUrl?: string;
        simpleIconSlug?: string | null;
        simpleIconColor?: string | null;
        capabilities?: Array<{
          capability: {
            id: string;
            name: string;
            slug: string;
            description?: string;
          };
          isActive?: boolean;
          implementationNotes?: string;
          githubPath?: string;
          documentationUrl?: string;
        }>;
      }>;
    }>;
  };
}

export function CategoryPageClient({ category }: CategoryPageClientProps) {
  const [expandedApp, setExpandedApp] = useState<string | null>(null);

  const { data: apps = [] } = useUsedByApps();

  const { addCapability, removeCapability } = useCapabilityActions();
  const selectedCapabilities = useSelectedCapabilities();

  const handleToggleCapability = (data: any) => {
    const isAlreadySelected = selectedCapabilities.some((c: any) => c.id === data.id);
    if (isAlreadySelected) {
      removeCapability(data.id);
    } else {
      addCapability(data);
    }
  };

  // Flatten all alternatives from all proprietary apps in this category
  const allAlternatives = category.proprietaryApplications.flatMap(app =>
    app.openSourceAlternatives.map(alt => ({
      ...alt,
      proprietaryAppName: app.name,
      proprietaryAppSlug: app.slug,
    }))
  );

  const altCount = allAlternatives.length;

  return (
    <>
      {/* Header */}
      <div className="py-12">
        <h1 className="font-instrument-serif text-[3rem] sm:text-[4.8rem] leading-[1] tracking-tighter max-w-[900px]">
          Open source alternatives for <i>{category.name}</i>
        </h1>
        {category.description && (
          <p className="mt-10 leading-relaxed text-muted-foreground text-xl sm:text-2xl max-w-[650px] font-medium">
            {category.description}
          </p>
        )}
      </div>

      {/* Section title */}
      <section className="my-12">
        <h2 className="font-instrument-serif text-[1.3rem] mb-6">
          Browse <i>Alternatives:</i>
        </h2>

        {/* Alternatives list */}
        {altCount > 0 ? (
          <ul className="list-none [&:has(>li:hover)_li:not(:hover)]:opacity-50">
            {allAlternatives.map(alt => {
              const capCount = alt.capabilities?.length || 0;
              const isExpanded = expandedApp === alt.slug;

              return (
                <li key={alt.id} className="transition-opacity duration-200">
                  <div
                    className="flex items-center gap-2 py-1.5 cursor-pointer group"
                    onClick={() => setExpandedApp(isExpanded ? null : alt.slug)}
                  >
                    <ToolIcon
                      name={alt.name}
                      simpleIconSlug={alt.simpleIconSlug || undefined}
                      simpleIconColor={alt.simpleIconColor || undefined}
                      size={16}
                      rounded="none"
                      className="shrink-0"
                    />
                    <Link
                      href={`/os-alternatives/${alt.slug}`}
                      onClick={e => e.stopPropagation()}
                      className="font-medium text-foreground no-underline hover:underline shrink truncate"
                    >
                      {alt.name}
                    </Link>

                    {/* Dashed divider */}
                    <div className="flex-grow min-w-3 border-b border-dashed border-border transition-colors group-hover:border-border/60" />

                    {/* Stars & License */}
                    <div className="hidden shrink-0 items-center gap-2 truncate font-mono text-[0.75rem] uppercase text-zinc-600 dark:text-zinc-300 sm:flex">
                      {alt.repositoryUrl ? (
                        <a
                          href={alt.repositoryUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={e => e.stopPropagation()}
                          className="-my-1.5 flex items-center gap-1 py-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                        >
                          <Star className="h-3.5 w-3.5" />
                          {formatStars(alt.githubStars || 0)}
                        </a>
                      ) : (
                        <span className="flex items-center gap-1">
                          <Star className="h-3.5 w-3.5" />
                          {formatStars(alt.githubStars || 0)}
                        </span>
                      )}
                      {alt.license && (
                        <>
                          <span>·</span>
                          <span className="max-w-[16ch] truncate" title={alt.license}>{alt.license}</span>
                        </>
                      )}
                      {alt.websiteUrl && (
                        <a
                          href={alt.websiteUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={e => e.stopPropagation()}
                          className="-m-1.5 p-1.5 transition-colors hover:text-zinc-900 dark:hover:text-zinc-50"
                          aria-label={`${alt.name} website`}
                        >
                          <Globe className="h-3.5 w-3.5" />
                        </a>
                      )}
                    </div>

                    <p className="shrink-0 whitespace-nowrap font-mono text-[0.79rem] uppercase tabular-nums text-zinc-600 transition-colors group-hover:text-zinc-900 dark:text-zinc-300 dark:group-hover:text-zinc-50">
                      {capCount} {capCount === 1 ? 'feat' : 'feats'}
                    </p>

                    <ChevronDown
                      className={cn(
                        'h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform duration-200 dark:text-zinc-400',
                        isExpanded && 'rotate-180'
                      )}
                    />
                  </div>

                  {/* Accordion: Capabilities as Chips */}
                  {isExpanded && alt.capabilities && (
                    <div className="pb-4 pt-2">
                      <div className="flex flex-wrap gap-2">
                        {alt.capabilities.map((cap: any) => {
                          const compositeId = `${alt.id}-${cap.capability.id}`;
                          const isSelected = selectedCapabilities.some((c: any) => c.id === compositeId);
                          return (
                            <CapabilityDropdownChip
                              key={cap.capability.id}
                              capability={cap.capability}
                              openSourceAppId={alt.id}
                              openSourceAppName={alt.name}
                              toolIcon={alt.simpleIconSlug || undefined}
                              toolColor={alt.simpleIconColor || undefined}
                              toolRepo={alt.repositoryUrl || undefined}
                              isSelected={isSelected}
                              onToggle={handleToggleCapability}
                              apps={apps}
                              isActive={cap.isActive !== false}
                              implementationNotes={cap.implementationNotes}
                              githubPath={cap.githubPath}
                              documentationUrl={cap.documentationUrl}
                            />
                          );
                        })}
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        ) : (
          <p className="mt-9 text-sm text-muted-foreground">
            No open source alternatives found in this category yet.
          </p>
        )}
      </section>
    </>
  );
}
