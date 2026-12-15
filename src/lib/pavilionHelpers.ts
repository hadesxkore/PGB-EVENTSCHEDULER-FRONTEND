/**
 * Calculates the maximum Sound System quantity for Pavilion / Kagitingan Hall locations.
 * - Kagitingan Hall Entire (or 3 sections booked): 3 quantity
 * - 2 Kagitingan sections booked: 2 quantity
 * - 1 Kagitingan section booked (e.g. Kagitingan Hall 1 / Section A): 1 quantity
 * - Single Pavilion location (e.g. Kalayaan Ballroom): 1 quantity
 */
export const getPavilionSoundSystemMaxQuantity = (
  locationStr?: string | null,
  locationsArr?: string[] | null,
  defaultQty: number = 3
): number => {
  const locList: string[] = [];

  if (Array.isArray(locationsArr) && locationsArr.length > 0) {
    locationsArr.forEach((l) => {
      if (l) locList.push(...l.split('+').map((s) => s.trim()));
    });
  } else if (locationStr) {
    locList.push(...locationStr.split('+').map((s) => s.trim()));
  }

  if (locList.length === 0) return defaultQty;

  // For Kagitingan Hall the Sound System count is capped by the number of sections booked,
  // but the quantity configured by PGSO in Manage Locations (defaultQty) is respected when it is
  // lower. e.g. PGSO sets Sound System = 1 for every combination, so it stays 1 for Entire.
  const isKagitingan = locList.some((l) => l.includes('Kagitingan'));
  if (isKagitingan) {
    if (locList.some((l) => l.includes('Entire'))) {
      return Math.min(defaultQty, 3);
    }
    const kagitinganSections = new Set<string>();
    locList.forEach((l) => {
      const match = l.match(/Section\s+([A-C])/i) || l.match(/Hall\s+([1-3])/i);
      if (match) {
        kagitinganSections.add(match[1].toUpperCase());
      } else if (l.includes('Kagitingan')) {
        kagitinganSections.add(l);
      }
    });
    const sectionCount = kagitinganSections.size;
    const maxBySections = sectionCount > 0 ? Math.min(sectionCount, 3) : 1;
    return Math.max(1, Math.min(defaultQty, maxBySections));
  }

  const isPavilion = locList.some((l) => l.toLowerCase().includes('pavilion'));
  if (isPavilion) {
    const distinctLocs = new Set(locList.filter((l) => l.toLowerCase().includes('pavilion')));
    return Math.max(1, Math.min(distinctLocs.size, defaultQty));
  }

  return defaultQty;
};

const sumChairs = (doc: any): number =>
  Array.isArray(doc?.requirements)
    ? doc.requirements
        .filter((r: any) => typeof r?.name === 'string' && /chair/i.test(r.name))
        .reduce((sum: number, r: any) => sum + (Number(r.quantity) || 0), 0)
    : 0;

/**
 * Finds the requirement entry that holds the shared Pavilion chair/table pool.
 * Tries, in order: an entry grouping all Pavilion locations, an entry grouping the three
 * Kagitingan sections, then the stand-alone "Kagitingan Hall (Entire)" entry.
 * The first candidate that actually contains chairs wins, so an emptied/renamed group
 * entry does not make the pool disappear.
 */
export const findPavilionPoolDoc = (allLocReqs: any[]): any | undefined => {
  const SECTIONS = [
    'Pavilion - Kagitingan Hall - Section A',
    'Pavilion - Kagitingan Hall - Section B',
    'Pavilion - Kagitingan Hall - Section C',
  ];
  const hasNames = (doc: any): doc is { locationNames: string[] } => Array.isArray(doc?.locationNames);

  const candidates = [
    ...allLocReqs.filter(
      (doc) => hasNames(doc) && [...SECTIONS, 'Pavilion - Kalayaan Ballroom'].every((l) => doc.locationNames.includes(l))
    ),
    ...allLocReqs.filter((doc) => hasNames(doc) && SECTIONS.every((s) => doc.locationNames.includes(s))),
    ...allLocReqs.filter((doc) =>
      hasNames(doc)
        ? doc.locationNames.length === 1 && /Kagitingan.*Entire/i.test(doc.locationNames[0])
        : /Kagitingan.*Entire/i.test(doc?.locationName || '')
    ),
  ];

  return candidates.find((doc) => sumChairs(doc) > 0) || candidates[0];
};
