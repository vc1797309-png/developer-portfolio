import type { ProjectType } from './project-cost-estimate';

export type PortfolioNiche = 'auto' | 'mebel' | 'remont' | 'clinic' | 'delivery' | 'catalog';
export type NicheDemoTarget =
  | { surface: 'b2b'; id: string }
  | { surface: 'concept'; id: string };

export type NichePersonalization = {
  niche: PortfolioNiche;
  project: ProjectType;
  target: NicheDemoTarget;
};

const NICHE_STORAGE_KEY = 'developer-portfolio:niche';

export const nichePersonalization: Record<PortfolioNiche, NichePersonalization> = {
  auto: { niche: 'auto', project: 'crm', target: { surface: 'b2b', id: 'autocraft-55' } },
  mebel: { niche: 'mebel', project: 'erp', target: { surface: 'b2b', id: 'irtysh-mebel-pro' } },
  remont: { niche: 'remont', project: 'company', target: { surface: 'concept', id: 'siberian-master-55' } },
  clinic: { niche: 'clinic', project: 'crm', target: { surface: 'b2b', id: 'dentalflow' } },
  delivery: { niche: 'delivery', project: 'crm', target: { surface: 'b2b', id: 'omsk-delivery-55' } },
  catalog: { niche: 'catalog', project: 'catalog', target: { surface: 'concept', id: 'hlebny-omsk' } },
};

function matchNiche(value: string | null | undefined): NichePersonalization | null {
  const candidate = value?.trim().toLocaleLowerCase('ru-RU');
  return candidate && Object.hasOwn(nichePersonalization, candidate)
    ? nichePersonalization[candidate as PortfolioNiche]
    : null;
}

export function getNichePersonalization(
  search: string,
  storage?: Pick<Storage, 'getItem' | 'setItem'>,
): NichePersonalization | null {
  const params = new URLSearchParams(search);
  const hasExplicitNiche = params.has('utm_campaign') || params.has('niche');
  const fromUrl = matchNiche(params.get('utm_campaign')) ?? matchNiche(params.get('niche'));

  if (fromUrl) {
    try {
      storage?.setItem(NICHE_STORAGE_KEY, fromUrl.niche);
    } catch {
      // Session storage is only used to retain an optional, temporary UI preference.
    }
    return fromUrl;
  }
  if (hasExplicitNiche || !storage) return null;

  try {
    return matchNiche(storage.getItem(NICHE_STORAGE_KEY));
  } catch {
    return null;
  }
}
