import { generateStructuredData, pageMetadata } from '../lib/seo';

interface StructuredDataProps {
  pageKey: keyof typeof pageMetadata;
  additionalData?: object;
}

export default function StructuredData({ pageKey, additionalData }: StructuredDataProps) {
  const structuredData = generateStructuredData(pageKey);
  const finalData = additionalData ? { ...structuredData, ...additionalData } : structuredData;

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(finalData, null, 0),
      }}
    />
  );
}