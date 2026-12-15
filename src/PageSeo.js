import React from 'react';
import { Helmet } from 'react-helmet-async';
import { seo } from './seo';

export default function PageSeo({ path }) {
  const { title, description, url, og, ld } = seo(path);
  return (
    <Helmet defer={false}>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      {Object.entries(og).map(([property, content]) =>
        <meta key={property} property={property} content={content} />
      )}
      <script type="application/ld+json">{ld}</script>
    </Helmet>
  );
}
