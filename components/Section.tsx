import { PropsWithChildren } from 'react';

type SectionProps = PropsWithChildren<{
  id?: string;
  title: string;
  subtitle?: string;
}>;

export function Section({ id, title, subtitle, children }: SectionProps) {
  return (
    <section id={id} className="section">
      <div className="container">
        <h2>{title}</h2>
        {subtitle ? <p className="subtitle">{subtitle}</p> : null}
        {children}
      </div>
    </section>
  );
}
