/**
 * Bölüm başlığı: Caslon Display başlık + isteğe bağlı italik açıklama.
 * Doğru heading hiyerarşisi için <h2> kullanır.
 */
export function SectionHeading({
  title,
  description,
}: {
  title: string;
  description?: string;
}) {
  return (
    <header className="mb-10">
      <div className="flex items-center gap-6">
        <h2 className="font-serif text-[2.75rem] font-semibold leading-tight text-foreground sm:text-[3.4rem]">
          {title}
        </h2>
        <span aria-hidden className="h-[2px] flex-1 bg-foreground" />
      </div>
      {description ? (
        <p className="mt-2 max-w-[36rem] text-[1.0625rem] italic leading-relaxed text-muted-foreground">
          {description}
        </p>
      ) : null}
    </header>
  );
}

/** Tüm bölümler için ortak sarmalayıcı: üstte ince ayraç, eşit dikey boşluk. */
export function Section({
  id,
  children,
}: {
  id: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="scroll-mt-20 py-16"
    >
      {children}
    </section>
  );
}

/** Sol sütunda tarih/etiket, sağda içerik olan CV satırı. */
/** Tarih/durum sağ sütunda; mobilde başlığın üstünde. */
export const rowGrid =
  "grid gap-x-10 gap-y-2 sm:grid-cols-[1fr_10rem] sm:[&>*:first-child]:order-last sm:[&>*:first-child]:text-right";

/** Durum notu (ör. "Geliştirme aşamasında"): italik, vurgu renginde. */
export const statusNote = "text-base italic text-accent";
