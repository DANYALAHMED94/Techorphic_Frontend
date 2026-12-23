import axios from 'axios';
import { cache } from 'react';

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL;

const api = axios.create({
  baseURL: `${STRAPI_URL}/api`,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Strapi sometimes answers with a passing 500 under load, and one of those is enough to fail
// a whole build. Server errors and dropped connections are tried again after 1, 2 and 4 seconds.
const RETRY_DELAYS_MS = [1000, 2000, 4000];

api.interceptors.response.use(undefined, async (error) => {
  const config = error.config;
  const attempt = config?.retryAttempt ?? 0;
  const temporary = !error.response || error.response.status >= 500;
  if (!config || !temporary || attempt >= RETRY_DELAYS_MS.length) throw error;

  console.warn(`Retrying Strapi ${config.url} after: ${error.message}`);
  await new Promise((resolve) => setTimeout(resolve, RETRY_DELAYS_MS[attempt]));
  return api.request({ ...config, retryAttempt: attempt + 1 });
});

// Wrapped in React cache() so multiple server-side callers in one render
// (e.g. layout + page) share a single HTTP request instead of refetching.
export const fetchHomepage = cache(async () => {
  try {
    const response = await api.get('/homepage', {
      params: {
        populate: {
          logo: true,
          navigation_link: true,
          technology: {
            populate: ['icon'],
          },
          cta_buttons: true,
          Brand_Items: true,
          stats: true,
          Brand_logos: true,
          IndustryLeadersChoiceSection: {
            populate: ['features', 'choice_video'],
          },
          WhoWeAre: {
            populate: ['focus_areas'],
          },
          CoreSolution: {
            populate: {
              ServicesCategory: {
                populate: ['servicename'],
              },
            },
          },
          case_studie: {
            populate: {
              case_studie_Image: {
                populate: ['case_studies_img', 'case_studies_pdf'], // ✅ only media
              },
            },
          },

          ClientTestimonial: {
            populate: {
              testimonialItem: {
                populate: ['client_photo'], // ✅ now you get the image too
              },
            },
          },

          FAQSection: {
            populate: ['faqitem'],
          },
          Footer: {
            // ✅ properly closed
            populate: {
              social_links: {
                populate: ['icon'],
              },
            },
          },
        },
      },
    });

    const data = response.data.data;
    console.log('✅ Fetched homepage data -->:', data);

    if (Array.isArray(data.IndustryLeadersChoiceSection)) {
      data.IndustryLeadersChoiceSection = data.IndustryLeadersChoiceSection[0] || null;
    }
    if (Array.isArray(data.ClientTestimonial)) {
      data.ClientTestimonial = data.ClientTestimonial[0] || null;
    }

    // The IEP entry has no description of its own (Strapi holds Preply's text), so it stays
    // hidden until one is written.
    for (const study of data.case_studie ?? []) {
      study.case_studie_Image = (study.case_studie_Image ?? []).filter(
        (image) => !/\/iep_/i.test(image.case_studies_img?.url ?? ''),
      );
    }

    // The Gruwp entry claims HIPAA compliance, which has not been confirmed.
    for (const study of data.case_studie ?? []) {
      for (const image of study.case_studie_Image ?? []) {
        for (const block of image.case_studies_img_description ?? []) {
          for (const child of block.children ?? []) {
            child.text = child.text?.replace(/HIPAA-compliant\s+/gi, '');
          }
        }
      }
    }

    return data;
  } catch (error) {
    console.error('❌ Error fetching homepage:', error.response?.data || error);
    return null;
  }
});

// Contact / audit form. Posts to this site's own /api/contact route, which
// emails the enquiry to the team and saves it as a lead in Strapi.
export const submitAuditRequest = async (formData) => {
  const response = await fetch('/api/contact', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(formData),
  });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) {
    throw new Error(result.error || 'There was an error submitting your form. Please try again.');
  }
  return result;
};

export const fetchBlogs = async () => {
  try {
    const response = await api.get('/blogs', {
      // ✅ fix here
      params: {
        sort: ['date:desc'],
        populate: {
          thumbnail: true,
        },
      },
    });

    return response.data;
  } catch (error) {
    console.error('❌ Error fetching blogs:', error.response?.data || error);
    return { data: [] };
  }
};

// Returns null when no post has this slug. Throws when Strapi can't be reached, so a
// cached post keeps being served instead of being replaced by a 404.
export const fetchBlogBySlug = cache(async (slug: string) => {
  const response = await api.get('/blogs', {
    params: {
      filters: { slug: { $eq: slug } },
      populate: { thumbnail: true },
    },
  });
  return response.data?.data?.[0] ?? null;
});

export const fetchBlogsPage = async () => {
  try {
    const response = await api.get('/blogs-page', {
      // ✅ fix here
      params: { populate: '*' },
    });
    console.log('✅ blog-main-page:', response);
    return response.data.data;
  } catch (error) {
    console.error('❌ Error fetching blogs page:', error);
    return null;
  }
};

export const fetchServicesPage = async () => {
  try {
    const response = await api.get('/services-page', {
      params: {
        populate: {
          PremierAgencySection: {
            populate: {
              ServiceItem: true, // ✅ fetch nested repeatable items
            },
          },
          TechnologiesSection: {
            populate: {
              tech_icons: {
                populate: ['icon'], // ✅ fetch icons
              },
              bottom_icon: {
                populate: ['icon'], // ✅ fetch bottom icons
              },
            },
          },
          Why_us: {
            populate: {
              cards: {
                populate: ['icon'], // ✅ fetch card icons
              },
            },
          },
          web_development_process: {
            populate: {
              steps: {
                populate: {
                  items: true, // ✅ fetch sub-items
                },
              },
            },
          },
          Solutions: {
            populate: {
              solution_card: { populate: ['img'] },
              services_names: true,
            },
          },
        },
      },
    });

    const data = response.data.data;

    console.log('✅ Fetched services page -->:', data);
    return data;
  } catch (error) {
    console.error(
      '❌ Error fetching services page:',
      error.response?.data || error.message || error,
    );
    return null;
  }
};

// lib/api.ts
export const fetchCaseStudyById = async (id: string) => {
  try {
    const homepage = await fetchHomepage();

    if (!homepage || !homepage.case_studie) return null;

    // Find the case study by ID
    const caseStudy = homepage.case_studie.find((study) => study.id.toString() === id);

    return caseStudy || null;
  } catch (error) {
    console.error('❌ Error fetching case study by ID:', error);
    return null;
  }
};

export const fetchGlobalData = async () => {
  try {
    const response = await api.get('/global', {
      params: {
        populate: '*',
      },
    });
    return response.data.data;
  } catch (error) {
    console.error('Error fetching global data:', error);
    return null;
  }
};
