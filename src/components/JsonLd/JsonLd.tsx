import { createJsonLd, serializeJsonLd } from "@/lib/json-ld";
import type { Locale } from "@/i18n/config";

export default function JsonLd({ locale }: { locale: Locale }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: serializeJsonLd(createJsonLd(locale)),
      }}
    />
  );
}
