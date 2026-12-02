import React from 'react';
import { Helmet } from 'react-helmet-async';

const DEFAULT_SHARE_IMAGE = 'https://www.aeriuspilotacademy.com/og-image.jpg';
const SITE_NAME = 'Aerius Pilot Academy';

const SeoHead = ({
  title,
  description,
  keywords,
  canonical,
  robots = 'index, follow',
  ogTitle,
  ogDescription,
  ogUrl,
  ogImage = DEFAULT_SHARE_IMAGE,
  twitterTitle,
  twitterDescription,
  twitterImage = DEFAULT_SHARE_IMAGE,
  schema,
}) => {
  return (
    <Helmet>
      {title && <title>{title}</title>}
      {description && <meta name="description" content={description} />}
      {keywords && <meta name="keywords" content={keywords} />}
      {robots && <meta name="robots" content={robots} />}
      {canonical && <link rel="canonical" href={canonical} />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:title" content={ogTitle || title} />
      <meta property="og:description" content={ogDescription || description} />
      {(ogUrl || canonical) && <meta property="og:url" content={ogUrl || canonical} />}
      <meta property="og:image" content={ogImage} />
      <meta property="og:site_name" content={SITE_NAME} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={twitterTitle || ogTitle || title} />
      <meta name="twitter:description" content={twitterDescription || ogDescription || description} />
      <meta name="twitter:image" content={twitterImage || ogImage} />

      {/* Structured Data (JSON-LD) */}
      {schema && (
        <script type="application/ld+json">
          {JSON.stringify(schema)}
        </script>
      )}
    </Helmet>
  );
};

export default SeoHead;
