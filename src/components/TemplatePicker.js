import { CATEGORIES, TEMPLATES } from "@/data/templates";

export default function TemplatePicker({
  activeCategory,
  onCategoryChange,
  templateId,
  onSelect,
}) {
  const filtered = TEMPLATES.filter((t) => t.category === activeCategory);

  return (
    <div className="space-y-4">
      {/* Kategori sekmeleri */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Dilekçe kategorileri">
        {CATEGORIES.map((cat) => {
          const active = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active}
              onClick={() => onCategoryChange(cat.id)}
              className={`rounded-full px-4 py-1.5 text-sm font-medium transition ${
                active
                  ? "bg-primary text-primary-foreground"
                  : "bg-card text-muted hover:text-foreground"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Şablon kartları */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {filtered.map((tpl) => {
          const active = tpl.id === templateId;
          return (
            <button
              key={tpl.id}
              onClick={() => onSelect(tpl.id)}
              className={`flex flex-col rounded-xl border p-4 text-left transition ${
                active
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="font-medium text-foreground">{tpl.name}</span>
                {tpl.legal && (
                  <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
                    Hukuki
                  </span>
                )}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-muted">
                {tpl.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
