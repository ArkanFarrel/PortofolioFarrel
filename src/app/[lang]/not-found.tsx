import { Suspense } from "react";
import { en } from "@/i18n/dictionaries/en";
import { id } from "@/i18n/dictionaries/id";
import { NotFoundView } from "@/components/layout/not-found-view";

export default function LocaleNotFoundPage() {
  return (
    <Suspense fallback={null}>
      <NotFoundView
        copy={{
          en: en.notFound,
          id: id.notFound,
        }}
      />
    </Suspense>
  );
}
