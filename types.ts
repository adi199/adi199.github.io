import type { PictureName } from './art/pictures';
import type { PlaceName } from './art/places';

export interface TimelineItem {
  when: string;
  title: string;
  role: string;
  summary?: string;
  place: PlaceName;
  /** Describes the picture of the place for screen readers. */
  placeAlt: string;
}

export interface ProjectItem {
  title: string;
  url: string;
  description: string;
  tech: string;
  picture: PictureName;
  pictureAlt: string;
}

export interface SkillGroup {
  title: string;
  skills: string;
}
