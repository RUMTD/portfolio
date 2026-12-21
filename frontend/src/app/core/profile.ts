/**
 * Tes informations personnelles, en un seul endroit.
 * Une valeur à null n'est pas affichée : remplis-la quand tu l'as, le site s'adapte.
 */
export const PROFILE = {
  fullName: 'Ruben Magdiel DJAKOU TCHUETKA',
  shortName: 'Ruben Djakou',
  role: 'Ingénieur logiciel en formation',
  degree: 'Expert en architecture et développement logiciel · RNCP 39765 (niveau 7)',
  status: 'Disponible pour un stage',
  github: 'https://github.com/RUMTD',
  gitlab: 'https://gitlab.com/djakoumagdiel',
  /** Ex : 'ruben.djakou@exemple.fr' */
  email: 'djakoumagdiel@gmail.com' as string | null,
  /** Ex : 'https://www.linkedin.com/in/ton-profil' */
  linkedin: 'https://www.linkedin.com/in/ruben-magdiel-djakou-tchuetka-b38a26242' as string | null,
  /** Ex : '/cv-ruben-djakou.pdf' (fichier placé dans frontend/public) */
  cv: null as string | null,
};