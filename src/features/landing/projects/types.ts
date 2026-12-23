import { compressedImage } from '@/lib/images';
import { PROJECT_DETAILS, type ProjectDetail } from '@/constants/projects';

export interface Project extends Omit<ProjectDetail, 'match' | 'key'> {
  id: string;
  imageUrl?: string;
}

export interface StrapiCaseStudyImage {
  id: number;
  case_studies_img?: { url: string };
  case_studies_img_description?: Array<{ children?: Array<{ text?: string }> }>;
}

function toProject(detail: ProjectDetail): Project {
  const {
    key,
    title,
    category,
    platforms,
    tagline,
    summary,
    highlights,
    tech,
    links,
    screenshots,
    standalone,
  } = detail;
  return {
    id: key,
    title,
    category,
    platforms,
    tagline,
    summary,
    highlights,
    tech,
    links,
    screenshots,
    standalone,
  };
}

// Strapi cards first (in Strapi order), each enriched with its entry in
// PROJECT_DETAILS, then the standalone projects that only exist in the frontend.
export function buildProjects(images: StrapiCaseStudyImage[] = []): Project[] {
  const used = new Set<string>();

  const fromStrapi = images.map((image): Project => {
    const sourceUrl = image.case_studies_img?.url;
    const imageUrl = sourceUrl && compressedImage(sourceUrl);
    const strapiText = (image.case_studies_img_description ?? [])
      .flatMap((block) => block.children ?? [])
      .map((child) => child.text ?? '')
      .join(' ')
      .trim();

    const detail = PROJECT_DETAILS.find((d) => !used.has(d.key) && d.match.test(imageUrl ?? ''));

    if (!detail) {
      return {
        id: `strapi-${image.id}`,
        imageUrl,
        title: 'Project',
        category: 'Case study',
        platforms: [],
        summary: strapiText ? [strapiText] : [],
        highlights: [],
        tech: [],
        links: [],
      };
    }

    used.add(detail.key);
    const project = toProject(detail);
    // A Strapi image replaces the generated card art for a standalone project.
    return { ...project, imageUrl, standalone: imageUrl ? undefined : project.standalone };
  });

  const standalone = PROJECT_DETAILS.filter((d) => d.standalone && !used.has(d.key)).map(toProject);

  return [...fromStrapi, ...standalone];
}

// Grid spans (out of 10 columns): first card full width, then rows of 5+5, 6+4, 5+5, 6+4…
// A card left alone on the last row takes the full width.
export function gridSpan(index: number, total: number): string {
  if (index === 0) return 'md:col-span-10 h-[300px] md:h-[400px]';
  const isLastAlone = index === total - 1 && (total - 1) % 2 === 1;
  if (isLastAlone) return 'md:col-span-10 h-[300px] md:h-[400px]';
  const posInPattern = (index - 1) % 4;
  const span =
    posInPattern === 2 ? 'md:col-span-6' : posInPattern === 3 ? 'md:col-span-4' : 'md:col-span-5';
  return `${span} h-[200px] md:h-[300px]`;
}
