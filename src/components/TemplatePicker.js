import { CATEGORIES, TEMPLATES } from "@/data/templates";

export default function TemplatePicker({
  activeCategory,
  onCategoryChange,
  templateId,
  onSelect,
}) {
  const filtered = TEMPLATES.filter((t) => t.category === activeCategory);

  return (
    <div className="space-y-3">
      {/* Kategori sekmeleri — tek satır, kare benzeri */}
      <div
        className="flex overflow-x-auto"
        style={{ scrollbarWidth: "none" }}
        role="tablist"
        aria-label="Dilekçe kategorileri"
      >
        {CATEGORIES.map((cat) => {
          const active = cat.id === activeCategory;
          return (
            <button
              key={cat.id}
              role="tab"
              aria-selected={active}
              onClick={() => onCategoryChange(cat.id)}
              className={`shrink-0 rounded-lg px-5 py-2 text-sm font-semibold transition mr-2 ${
                active
                  ? "bg-primary text-primary-foreground shadow-sm"
                  : "bg-card border border-border text-muted hover:text-foreground hover:border-primary/40"
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Şablon kartları */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 xl:grid-cols-3">
        {filtered.map((tpl) => {
          const active = tpl.id === templateId;
          return (
            <button
              key={tpl.id}
              onClick={() => onSelect(tpl.id)}
              className={`flex flex-col rounded-xl border p-3.5 text-left transition ${
                active
                  ? "border-primary bg-primary/5 ring-2 ring-primary/20"
                  : "border-border bg-card hover:border-primary/40"
              }`}
            >
              <span className="flex items-center gap-2">
                <span className="font-medium text-foreground text-sm">{tpl.name}</span>
                {tpl.legal && (
                  <span className="rounded bg-accent/15 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-accent">
                    Hukuki
                  </span>
                )}
              </span>
              <span className="mt-1 text-xs leading-relaxed text-muted line-clamp-2">
                {tpl.description}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
