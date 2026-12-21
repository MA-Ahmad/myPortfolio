import Head from 'next/head';
import { SITE_URL } from 'data/constants';
import { EDUCATION, PROFILE } from 'data/profile';

/**
 * schema.org data for the home page: the site (Google takes its name from here), the page as a
 * profile, and the person it is about, so crawlers and agents can read who this is.
 */
export function PersonJsonLd() {
  const person = {
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: PROFILE.displayName,
    url: SITE_URL,
    image: `${SITE_URL}${PROFILE.avatarFull}`,
    email: `mailto:${PROFILE.email}`,
    jobTitle: `${PROFILE.jobs[0].title} at ${PROFILE.jobs[0].company}`,
    description: PROFILE.bio[0],
    address: { '@type': 'PostalAddress', addressCountry: 'PK' },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'professional inquiries',
      email: PROFILE.email,
      url: `${SITE_URL}/about.md`
    },
    alumniOf: EDUCATION.map((item) => ({ '@type': 'CollegeOrUniversity', name: item.school })),
    knowsAbout: ['React', 'Next.js', 'TypeScript', 'Ruby on Rails', 'Web development'],
    sameAs: PROFILE.socials.filter((item) => item.name !== 'email').map((item) => item.href)
  };
  const data = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        name: PROFILE.displayName,
        alternateName: 'mahmad.me',
        url: `${SITE_URL}/`,
        publisher: { '@id': person['@id'] }
      },
      {
        '@type': 'ProfilePage',
        '@id': `${SITE_URL}/#profile`,
        url: `${SITE_URL}/`,
        name: PROFILE.displayName,
        isPartOf: { '@id': `${SITE_URL}/#website` },
        mainEntity: { '@id': person['@id'] }
      },
      person
    ]
  };

  return (
    <Head>
      <script
        key="person-json-ld"
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
      />
    </Head>
  );
}
