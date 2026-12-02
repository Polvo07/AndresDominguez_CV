import { Section } from "@/components/ui/section";
import { SECTION_TITLES } from "@/data/resume-data";
import type { CertificationEntry } from "@/lib/types";

interface CertificationItemProps {
  certification: CertificationEntry;
}

function CertificationItem({ certification }: CertificationItemProps) {
  const { name, issuer, date, detail } = certification;

  return (
    <>
      <div className="flex items-baseline justify-between gap-x-2">
        <h3 className="text-sm font-medium leading-snug print:leading-none">
          {name}
        </h3>
        <div
          className="shrink-0 text-[13px] tabular-nums text-muted-foreground print:leading-none"
          title={`Issued: ${date}`}
        >
          {date}
        </div>
      </div>
      <div className="mt-1.5 text-sm text-body print:mt-1 print:text-[12px] print:leading-tight">
        {issuer}
        {detail ? (
          <span className="text-muted-foreground"> · {detail}</span>
        ) : null}
      </div>
    </>
  );
}

interface CertificationListProps {
  certifications: readonly CertificationEntry[];
}

export function Certifications({ certifications }: CertificationListProps) {
  return (
    <Section
      title={SECTION_TITLES.certifications}
      titleId="certifications-section"
    >
      <div className="space-y-4 print:space-y-1">
        {certifications.map((item) => (
          <article key={item.name} className="print:break-inside-avoid">
            <CertificationItem certification={item} />
          </article>
        ))}
      </div>
    </Section>
  );
}
