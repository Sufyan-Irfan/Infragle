import { FileKey2, Headphones, ShieldCheck, Users } from "lucide-react";

const trustItems = [
  { label: "NDA Protected", icon: ShieldCheck },
  { label: "100% IP Ownership", icon: FileKey2 },
  { label: "Fixed-Scope & Dedicated Teams", icon: Users },
  { label: "Post-Launch SLA Support", icon: Headphones },
] as const;

export default function EnterpriseTrustStrip() {
  return (
    <section
      aria-label="Enterprise guarantees"
      className="border-t border-line bg-surface py-6"
    >
      <div className="container-x">
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {trustItems.map(({ label, icon: Icon }) => (
            <li
              key={label}
              className="flex items-center gap-3 rounded-xl border border-line bg-card px-4 py-3 text-sm font-semibold text-ink"
            >
              <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-soft text-accent">
                <Icon className="h-4 w-4" />
              </span>
              <span className="leading-snug">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
