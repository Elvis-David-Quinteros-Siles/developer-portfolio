import { useMutation, useQuery, type UseQueryResult } from "@tanstack/react-query";

import { getFallbackContent } from "@/content";
import { useI18n } from "@/i18n/I18nProvider";
import { browserApi } from "@/lib/api";
import { queryKeys } from "@/lib/queryKeys";
import type {
  ArchitectureTopic,
  Certification,
  ContactAccepted,
  ContactInput,
  Education,
  Experience,
  Profile,
  Project,
  SkillCategory,
} from "@/types/api";

/**
 * Query resiliente: la UI pinta al instante con el fallback local y, si la
 * API falla, la query resuelve a ese mismo fallback. La web nunca se ve rota.
 */
function useResilientQuery<T>(
  key: readonly unknown[],
  fetcher: () => Promise<T>,
  fallback: T,
): Omit<UseQueryResult<T>, "data"> & { data: T } {
  const query = useQuery<T>({
    queryKey: key,
    queryFn: async () => {
      try {
        return await fetcher();
      } catch {
        return fallback;
      }
    },
  });
  return { ...query, data: query.data ?? fallback };
}

/** API, contenido local y claves del idioma activo. */
function useLocaleSources() {
  const { locale } = useI18n();
  return { locale, api: browserApi(locale), content: getFallbackContent(locale) };
}

export function useProfile() {
  const { locale, api, content } = useLocaleSources();
  return useResilientQuery<Profile>(queryKeys.profile(locale), api.profile, content.profile);
}

export function useProjects(featured?: boolean) {
  const { locale, api, content } = useLocaleSources();
  const fallback = featured ? content.projects.filter((p) => p.featured) : content.projects;
  return useResilientQuery<Project[]>(
    queryKeys.projects(locale, featured ?? false),
    () => api.projects(featured),
    fallback,
  );
}

export function useSkillCategories() {
  const { locale, api, content } = useLocaleSources();
  return useResilientQuery<SkillCategory[]>(queryKeys.skills(locale), api.skills, content.skills);
}

export function useExperience() {
  const { locale, api, content } = useLocaleSources();
  return useResilientQuery<Experience[]>(
    queryKeys.experience(locale),
    api.experience,
    content.experience,
  );
}

export function useArchitectureTopics() {
  const { locale, api, content } = useLocaleSources();
  return useResilientQuery<ArchitectureTopic[]>(
    queryKeys.architecture(locale),
    api.architecture,
    content.architecture,
  );
}

export function useCertifications() {
  const { locale, api, content } = useLocaleSources();
  return useResilientQuery<Certification[]>(
    queryKeys.certifications(locale),
    api.certifications,
    content.certifications,
  );
}

export function useEducation() {
  const { locale, api, content } = useLocaleSources();
  return useResilientQuery<Education[]>(
    queryKeys.education(locale),
    api.education,
    content.education,
  );
}

/** Mutación de contacto — el 429 y demás errores se manejan en el formulario. */
export function useContactMutation() {
  const { api } = useLocaleSources();
  return useMutation<ContactAccepted, Error, ContactInput>({
    mutationFn: (input) => api.contact(input),
  });
}
