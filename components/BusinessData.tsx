import { businessData } from "@/lib/seo";

/** Business details for search engines. Not visible on the page. */
export default function BusinessData() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(businessData).replace(/</g, "\\u003c") }}
    />
  );
}
