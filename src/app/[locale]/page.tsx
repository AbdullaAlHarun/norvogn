import { getTranslations } from "next-intl/server";

export default async function Home() {
  const t = await getTranslations("DevelopmentPage");

  return (
    <main id="main-content" tabIndex={-1} className="mx-auto w-full max-w-3xl space-y-4 px-6 py-12 sm:px-12 sm:py-20">
      <h1 className="text-3xl sm:text-4xl">{t("heading")}</h1>
      <p>{t("description")}</p>
    </main>
  );
}
