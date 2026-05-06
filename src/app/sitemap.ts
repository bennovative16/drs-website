import { MetadataRoute } from 'next';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000';

  return [
    { url: `${baseUrl}/`, lastModified: new Date(), priority: 1.0 },
    { url: `${baseUrl}/technology`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/services`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/research`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/about`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/contact`, lastModified: new Date(), priority: 0.8 },
    { url: `${baseUrl}/process-innovation`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/materials-systems`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/component-enablement`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/industries/nuclear`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/industries/aerospace`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/industries/defense`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/industries/electronics`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/industries/industrial`, lastModified: new Date(), priority: 0.7 },
    { url: `${baseUrl}/resources`, lastModified: new Date(), priority: 0.5 },
    { url: `${baseUrl}/privacy`, lastModified: new Date(), priority: 0.3 },
    { url: `${baseUrl}/terms`, lastModified: new Date(), priority: 0.3 },
  ];
}