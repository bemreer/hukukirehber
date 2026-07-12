function Field({ label, hint, children }) {
  return (
    <label className="block">
      <span className="mb-1 flex items-baseline justify-between">
        <span className="text-sm font-medium text-foreground">{label}</span>
        {hint && <span className="text-xs text-muted">{hint}</span>}
      </span>
      {children}
    </label>
  );
}

const inputClass =
  "w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-foreground outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20";

export default function PetitionForm({ data, onChange, legal }) {
  const set = (key) => (e) => onChange(key, e.target.value);

  return (
    <div className="space-y-8">
      {/* Makam & Konu */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-xs">
            1
          </span>
          Makam ve Konu
        </h2>
        <Field label="Hitap Edilen Makam" hint="Büyük harfle yazılır">
          <textarea
            rows={2}
            className={inputClass}
            value={data.makam}
            onChange={set("makam")}
            placeholder="... MÜDÜRLÜĞÜNE"
          />
        </Field>
        <Field label="Konu">
          <textarea
            rows={2}
            className={inputClass}
            value={data.konu}
            onChange={set("konu")}
            placeholder="Dilekçenin kısa konusu"
          />
        </Field>
      </section>

      {/* Başvuran bilgileri */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-xs">
            2
          </span>
          {legal ? "Taraf Bilgileri" : "Başvuran Bilgileri"}
        </h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Ad Soyad">
            <input
              type="text"
              className={inputClass}
              value={data.adSoyad}
              onChange={set("adSoyad")}
              placeholder="Adınız Soyadınız"
            />
          </Field>
          <Field label="T.C. Kimlik No" hint="Opsiyonel">
            <input
              type="text"
              inputMode="numeric"
              className={inputClass}
              value={data.tcKimlik}
              onChange={set("tcKimlik")}
              placeholder="11111111111"
            />
          </Field>
        </div>
        {legal && (
          <Field label="Davalı / Karşı Taraf" hint="Opsiyonel">
            <input
              type="text"
              className={inputClass}
              value={data.davali}
              onChange={set("davali")}
              placeholder="Karşı tarafın adı / unvanı"
            />
          </Field>
        )}
      </section>

      {/* İçerik */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-xs">
            3
          </span>
          Dilekçe İçeriği
        </h2>
        <Field label="Açıklamalar" hint="Her satır ayrı paragraf olur">
          <textarea
            rows={7}
            className={inputClass}
            value={data.aciklama}
            onChange={set("aciklama")}
            placeholder="Olayları ve gerekçelerinizi maddeler halinde yazın."
          />
        </Field>
        {legal && (
          <>
            <Field label="Hukuki Sebepler" hint="Opsiyonel">
              <textarea
                rows={2}
                className={inputClass}
                value={data.hukukiSebepler}
                onChange={set("hukukiSebepler")}
                placeholder="İlgili kanun ve mevzuat hükümleri"
              />
            </Field>
            <Field label="Deliller" hint="Opsiyonel">
              <textarea
                rows={2}
                className={inputClass}
                value={data.deliller}
                onChange={set("deliller")}
                placeholder="Belgeler, tanıklar, bilirkişi vb."
              />
            </Field>
          </>
        )}
        <Field label={legal ? "Sonuç ve İstem" : "Talep ve Sonuç"}>
          <textarea
            rows={4}
            className={inputClass}
            value={data.talep}
            onChange={set("talep")}
            placeholder="Makamdan ne talep ettiğinizi yazın."
          />
        </Field>
      </section>

      {/* İletişim */}
      <section className="space-y-4">
        <h2 className="flex items-center gap-2 text-sm font-semibold uppercase tracking-wide text-primary">
          <span className="flex h-6 w-6 items-center justify-center rounded-md bg-primary/10 text-xs">
            4
          </span>
          İletişim, Tarih ve Ekler
        </h2>
        <Field label="Adres">
          <textarea
            rows={2}
            className={inputClass}
            value={data.adres}
            onChange={set("adres")}
            placeholder="Açık adresiniz"
          />
        </Field>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Telefon" hint="Opsiyonel">
            <input
              type="tel"
              className={inputClass}
              value={data.telefon}
              onChange={set("telefon")}
              placeholder="05xx xxx xx xx"
            />
          </Field>
          <Field label="E-posta" hint="Opsiyonel">
            <input
              type="email"
              className={inputClass}
              value={data.eposta}
              onChange={set("eposta")}
              placeholder="ornek@eposta.com"
            />
          </Field>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <Field label="Tarih">
            <input
              type="date"
              className={inputClass}
              value={data.tarih}
              onChange={set("tarih")}
            />
          </Field>
          <Field label="Ekler" hint="Opsiyonel">
            <input
              type="text"
              className={inputClass}
              value={data.ekler}
              onChange={set("ekler")}
              placeholder="1- Sözleşme örneği, 2- Fatura"
            />
          </Field>
        </div>
      </section>
    </div>
  );
}
