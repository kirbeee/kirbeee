import Head from '@docusaurus/Head';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import useBaseUrl from '@docusaurus/useBaseUrl';

export default function CvProfile() {
  const {siteConfig: {url}, i18n: {currentLocale}} = useDocusaurusContext();
  const github = 'https://github.com/kirbeee';
  const linkedin = 'https://www.linkedin.com/in/sean-lin-8a17042a0/';
  const profile = {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: url + useBaseUrl('/cv'),
    inLanguage: currentLocale,
    mainEntity: {
      '@type': 'Person',
      '@id': url + '/#sean-lin',
      name: 'Sean Lin',
      alternateName: ['林綦祥', 'Chi-Shiang Lin', 'kirbeee'],
      sameAs: [github, linkedin],
    },
  };
  return (
    <>
      <Head>
        <script type="application/ld+json">{JSON.stringify(profile)}</script>
      </Head>
      <p>
        Taipei, Taiwan 🇹🇼 · <a href="mailto:pspsean1234@gmail.com">pspsean1234@gmail.com</a>
        {' · '}<a href={github}>GitHub @kirbeee</a>
        {' · '}<a href={linkedin}>LinkedIn</a>
      </p>
    </>
  );
}
