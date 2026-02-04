import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { useTranslations, useLocale } from "next-intl";

export function CTABannerService() {
  const t = useTranslations("services.ctaBanner");
  const locale = useLocale();

  return (
    <section className="w-full bg-primary">
      <div className="container flex flex-col items-start justify-between gap-6 py-6 md:flex-row md:items-center">
        {/* Left content */}
        <p className="max-w-xl text-base font-medium text-black md:text-lg">
          {t("title")}
          <br />
          {t("subtitle")}
        </p>

        {/* Right action */}
        <Link
          href={`/${locale}/contact`}
          className="group inline-flex items-center gap-3 text-base font-semibold text-black transition-colors"
        >
          {t("button")}
          <ArrowRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1.5" />
        </Link>
      </div>
    </section>
  );
}