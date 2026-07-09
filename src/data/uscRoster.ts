/**
 * Official USC roster — Academic Year 2025–2026
 * Update here when officers or councilors change.
 */

export const USC_CHAIRPERSON = {
  id: 'rian-altavas',
  name: 'Hon. Rian Phillipe Jose Altavas',
  shortName: 'Rian Phillipe Jose Altavas',
  title: 'Chairperson',
  initials: 'RA',
};

export const USC_VICE_CHAIRPERSON = {
  id: 'shalene-cachuela',
  name: 'Hon. Shalene Margaret Joy Cachuela',
  shortName: 'Shalene Margaret Joy Cachuela',
  title: 'Vice Chairperson',
  initials: 'SC',
};

export interface RosterCouncilor {
  id: string;
  name: string;
  shortName: string;
  initials: string;
}

export const USC_COUNCILORS: RosterCouncilor[] = [
  { id: 'cymar-adraneda', name: 'Hon. Cymar John Adraneda', shortName: 'Cymar John Adraneda', initials: 'CA' },
  { id: 'may-calantas', name: 'Hon. May Ann Calantas', shortName: 'May Ann Calantas', initials: 'MC' },
  { id: 'beneil-caperocho', name: 'Hon. Beneil Christian Caperocho', shortName: 'Beneil Christian Caperocho', initials: 'BC' },
  { id: 'kyle-pena', name: 'Hon. Kyle Mekah Ann Dela Peña', shortName: 'Kyle Mekah Ann Dela Peña', initials: 'KP' },
  { id: 'meriel-dumapit', name: 'Hon. Meriel Faith Dumapit', shortName: 'Meriel Faith Dumapit', initials: 'MD' },
  { id: 'kim-galfo', name: 'Hon. Kim Ashley Galfo', shortName: 'Kim Ashley Galfo', initials: 'KG' },
  { id: 'martini-gayares', name: 'Hon. Martini Dirk Amare Gayares', shortName: 'Martini Dirk Amare Gayares', initials: 'MG' },
  { id: 'adriane-legislador', name: 'Hon. Adriane Legislador', shortName: 'Adriane Legislador', initials: 'AL' },
  { id: 'kurt-lozada', name: 'Hon. Kurt Andrei Lozada', shortName: 'Kurt Andrei Lozada', initials: 'KL' },
  { id: 'jeb-hombrebueno', name: 'Hon. Jeb Hombrebueno', shortName: 'Jeb Hombrebueno', initials: 'JH' },
  { id: 'ada-misplacido', name: 'Hon. Ada Tamia Misplacido', shortName: 'Ada Tamia Misplacido', initials: 'AM' },
  { id: 'justine-panes', name: 'Hon. Justine Panes', shortName: 'Justine Panes', initials: 'JP' },
  { id: 'daron-parreno', name: 'Hon. Daron Matthew Parreño', shortName: 'Daron Matthew Parreño', initials: 'DP' },
  { id: 'james-remegio', name: 'Hon. James Remegio', shortName: 'James Remegio', initials: 'JR' },
  { id: 'reaven-siasat', name: 'Hon. Reaven Blair Siasat', shortName: 'Reaven Blair Siasat', initials: 'RS' },
  { id: 'riena-tabing', name: 'Hon. Riena Mae Tabing', shortName: 'Riena Mae Tabing', initials: 'RT' },
  { id: 'adrianne-treyes', name: 'Hon. Adrianne Theresa Treyes', shortName: 'Adrianne Theresa Treyes', initials: 'AT' },
];

export const DEMO_COUNCILOR_IDS = ['james-remegio', 'kim-galfo'] as const;

export function getRosterCouncilor(id: string): RosterCouncilor | undefined {
  return USC_COUNCILORS.find((c) => c.id === id);
}

export function councilorDisplayName(id: string): string {
  return getRosterCouncilor(id)?.name ?? id;
}
