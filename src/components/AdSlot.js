// Reklam alanı yer tutucusu.
// Reklam ağı (ör. Google AdSense) entegre edildiğinde bu bileşenin
// içeriği gerçek reklam kodu ile değiştirilebilir. `slot` ve `format`
// props'ları ileride reklam birimini tanımlamak için hazır bırakılmıştır.

// Reklamları sitede göstermek için bu değeri `true` yapmak yeterli.
// Şu an trafik oluşana kadar tüm reklam alanları gizli.
export const ADS_ENABLED = false;

export default function AdSlot({ label = "Reklam Alanı", className = "", height = 250, slot }) {
  if (!ADS_ENABLED) return null;

  return (
    <div
      className={`flex flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/60 text-center ${className}`}
      style={{ minHeight: height }}
      data-ad-slot={slot}
      aria-hidden="true"
    >
      <span className="text-xs font-medium uppercase tracking-widest text-muted">
        {label}
      </span>
      <span className="mt-1 text-[11px] text-muted/70">Sponsorlu içerik</span>
    </div>
  );
}
