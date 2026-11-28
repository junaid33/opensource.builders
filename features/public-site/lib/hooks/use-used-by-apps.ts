'use client';

import { useQuery } from '@tanstack/react-query';
import { queryKeys } from '../query-keys';
import { makeGraphQLRequest } from '../graphql/client';

// Only what a capability chip needs to list the other apps that share a
// capability. The full app list with every capability's notes is about ten
// times larger, so it is left to the skill builder drawer to load on open.
const GET_USED_BY_APPS = `
  query GetUsedByApps {
    openSourceApplications(orderBy: { name: asc }) {
      id
      name
      slug
      simpleIconSlug
      simpleIconColor
      capabilities {
        capability {
          id
        }
      }
    }
  }
`;

export function useUsedByApps() {
  return useQuery({
    queryKey: [...queryKeys.openSourceApps.all, 'usedBy'] as const,
    queryFn: async () => {
      const result = await makeGraphQLRequest<{ openSourceApplications: any[] }>(GET_USED_BY_APPS);
      return result.openSourceApplications;
    },
    staleTime: 10 * 60 * 1000,
    gcTime: 15 * 60 * 1000,
  });
}
