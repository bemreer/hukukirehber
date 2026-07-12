import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import SeoHead from "@/components/SeoHead";
import SiteHeader from "@/components/SiteHeader";
import Footer from "@/components/Footer";
import AdSlot, { ADS_ENABLED } from "@/components/AdSlot";
import TemplatePicker from "@/components/TemplatePicker";
import PetitionForm from "@/components/PetitionForm";
import PetitionPreview from "@/components/PetitionPreview";
import { getTemplate } from "@/data/templates";

function today() {
  return new Date().toISOString().slice(0, 10);
}

const emptyPersonal = {
  adSoyad: "",
  tcKimlik: "",
  davali: "",
  adres: "",
  telefon: "",
  eposta: "",
  ekler: "",
};

function buildInitialData() {
  const tpl = getTemplate("kamu-genel");
  return {
    ...emptyPersonal,
    makam: tpl.makam,
    konu: tpl.konu,
    aciklama: tpl.aciklama,
    hukukiSebepler: "",
    deliller: "",
    talep: tpl.talep,
    tarih: today(),
    legal: tpl.legal,
  };
}

/** A4 sheet is always 794px wide. This wrapper scales it down so it never
 *  overflows its container, regardless of viewport width. */
const A4_WIDTH = 794;

function ScaledPreview({ previewRef, data }) {
  const wrapperRef = useRef(null);
  const innerRef = useRef(null);
  const [scale, setScale] = useState(1);
  const [innerHeight, setInnerHeight] = useState(1123);

  const updateScale = useCallback(() => {
    if (!wrapperRef.current) return;
    // p-3 = 12px each side → 24px total padding
    const availableWidth = wrapperRef.current.offsetWidth - 24;
    const nextScale = Math.min(1, availableWidth / A4_WIDTH);
    setScale(nextScale);
    if (innerRef.current) {
      setInnerHeight(innerRef.current.scrollHeight);
    }
  }, []);

  useEffect(() => {
    updateScale();
    const ro = new ResizeObserver(updateScale);
    if (wrapperRef.current) ro.observe(wrapperRef.current);
    if (innerRef.current) ro.observe(innerRef.current);
    return () => ro.disconnect();
  }, [updateScale]);

  // Re-measure whenever petition content changes (text can grow/shrink the A4 sheet)
  useEffect(() => {
    updateScale();
  }, [data, updateScale]);

  return (
    <div
      ref={wrapperRef}
      className="preview-scaler-wrapper overflow-hidden rounded-2xl border border-border bg-[#57606f]/10 p-3"
    >
      {/* height shim: keeps container at the scaled document height */}
      <div style={{ height: scale * innerHeight }}>
        <div
          ref={innerRef}
          className="preview-scaler"
          style={{
            transformOrigin: "top left",
            transform: `scale(${scale})`,
            width: A4_WIDTH,
            boxShadow: "0 20px 40px rgba(0,0,0,0.12)",
          }}
        >
          <PetitionPreview ref={previewRef} data={data} />
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [activeCategory, setActiveCategory] = useState("kamu");
  const [templateId, setTemplateId] = useState("kamu-genel");
  const [data, setData] = useState(buildInitialData);
  const [downloading, setDownloading] = useState(false);
  const previewRef = useRef(null);


  const template = useMemo(() => getTemplate(templateId), [templateId]);

  function handleSelectTemplate(id) {
    const tpl = getTemplate(id);
    setTemplateId(id);
    setData((prev) => ({
      ...prev,
      makam: tpl.makam,
      konu: tpl.konu,
      aciklama: tpl.aciklama,
      talep: tpl.talep,
      hukukiSebepler: "",
      deliller: "",
      legal: tpl.legal,
    }));
  }

  function handleCategoryChange(cat) {
    setActiveCategory(cat);
  }

  function handleFieldChange(key, value) {
    setData((prev) => ({ ...prev, [key]: value }));
  }

  function handlePrint() {
    window.print();
  }

  async function handleDownloadPdf() {
    if (!previewRef.current) return;
    setDownloading(true);
    try {
      const [{ default: html2canvas }, jsPDFModule] = await Promise.all([
        import("html2canvas"),
        import("jspdf"),
      ]);
      const jsPDF = jsPDFModule.jsPDF || jsPDFModule.default;

      const canvas = await html2canvas(previewRef.current, {
        scale: 2,
        backgroundColor: "#ffffff",
        useCORS: true,
        logging: false,
      });

      const imgData = canvas.toDataURL("image/jpeg", 0.95);
      const pdf = new jsPDF({ unit: "mm", format: "a4" });
      const pageW = 210;
      const pageH = 297;
      const imgH = (canvas.height * pageW) / canvas.width;

      let heightLeft = imgH;
      let position = 0;
      pdf.addImage(imgData, "JPEG", 0, position, pageW, imgH);
      heightLeft -= pageH;
      while (heightLeft > 5) {
        position -= pageH;
        pdf.addPage();
        pdf.addImage(imgData, "JPEG", 0, position, pageW, imgH);
        heightLeft -= pageH;
      }

      const fileName = `${template.id || "dilekce"}.pdf`;
      pdf.save(fileName);
    } catch (err) {
      console.log("[v0] PDF oluşturma hatası:", err?.message);
      // Yedek olarak tarayıcının yazdır penceresini aç
      window.print();
    } finally {
      setDownloading(false);
    }
  }

  return (
    <>
      <SeoHead
        title="Dilekçe Oluştur"
        description="Hukuki ve günlük kamu işleriniz için Türk dilekçe formatında, canlı önizlemeli ve PDF indirilebilir ücretsiz dilekçe oluşturucu."
        url="https://hukukirehber.com"
        keywords="dilekçe, dilekçe örneği, dilekçe oluştur, mahkeme dilekçesi, kamu dilekçesi, PDF dilekçe, Türkiye dilekçe formatı"
      />

      <SiteHeader />

      <main className="min-h-screen bg-background pb-8 text-foreground">
        {/* Compact hero strip */}
        <section className="no-print border-b border-border bg-card">
          <div className="mx-auto max-w-[1400px] px-4 py-5 sm:px-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h1 className="font-serif text-xl font-semibold leading-snug text-foreground sm:text-2xl">
                  Resmî dilekçenizi dakikalar içinde, doğru formatta hazırlayın
                </h1>
                <p className="mt-1 max-w-2xl text-sm leading-relaxed text-muted">
                  Formu doldurun, canlı A4 önizlemesini görün ve PDF olarak indirin.
                </p>
              </div>
              <div className="flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted">
                <Badge>Türk dilekçe formatı</Badge>
                <Badge>Canlı A4 önizleme</Badge>
                <Badge>PDF olarak indir</Badge>
                <Badge>Ücretsiz</Badge>
              </div>
            </div>
          </div>
        </section>

        <div className="mx-auto max-w-[1400px] px-4 pt-6 sm:px-6">
          {/* Üst reklam alanı */}
          {ADS_ENABLED && (
            <div className="no-print mb-6">
              <AdSlot label="Reklam Alanı — Üst Banner" height={110} slot="top-banner" />
            </div>
          )}

          {/* Şablon seçimi */}
          <div className="no-print mb-6">
            <TemplatePicker
              activeCategory={activeCategory}
              onCategoryChange={handleCategoryChange}
              templateId={templateId}
              onSelect={handleSelectTemplate}
            />
          </div>

          {/* Oluşturucu: form + önizleme */}
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[1fr_minmax(0,794px)]">
            {/* Sol: form */}
            <div className="no-print min-w-0">
              <div className="rounded-2xl border border-border bg-card p-5 sm:p-6">
                <PetitionForm
                  data={data}
                  onChange={handleFieldChange}
                  legal={data.legal}
                />
              </div>

              {/* Form altı reklam */}
              {ADS_ENABLED && (
                <div className="mt-6">
                  <AdSlot label="Reklam Alanı" height={250} slot="in-form" />
                </div>
              )}
            </div>

            {/* Sağ: önizleme */}
            <div className="min-w-0">
              <div className="lg:sticky lg:top-20">
                <div className="no-print mb-3 flex flex-wrap items-center justify-between gap-3">
                  <span className="font-serif text-base font-semibold text-foreground">
                    Canlı Önizleme
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={handlePrint}
                      className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition hover:border-primary/50"
                    >
                      <PrinterIcon />
                      Yazdır
                    </button>
                    <button
                      onClick={handleDownloadPdf}
                      disabled={downloading}
                      className="inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground transition hover:opacity-90 disabled:opacity-60"
                    >
                      <DownloadIcon />
                      {downloading ? "Hazırlanıyor..." : "PDF İndir"}
                    </button>
                  </div>
                </div>

                <ScaledPreview previewRef={previewRef} data={data} />

                <p className="no-print mt-3 text-center text-xs text-muted">
                  İndirdiğiniz PDF üzerinde sağ tıklayıp kaydedebilir veya
                  yazdırabilirsiniz.
                </p>
              </div>
            </div>
          </div>

          {/* Alt reklam alanı */}
          {ADS_ENABLED && (
            <div className="no-print py-8">
              <AdSlot label="Reklam Alanı — Alt Banner" height={110} slot="bottom-banner" />
            </div>
          )}
        </div>
      </main>

      <Footer />
    </>
  );
}

function Badge({ children }) {
  return (
    <span className="inline-flex items-center gap-1.5">
      <svg
        xmlns="http://www.w3.org/2000/svg"
        width="14"
        height="14"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="text-accent"
        aria-hidden="true"
      >
        <path d="M20 6 9 17l-5-5" />
      </svg>
      {children}
    </span>
  );
}

function PrinterIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M6 9V2h12v7" />
      <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
      <rect x="6" y="14" width="12" height="8" rx="1" />
    </svg>
  );
}

function DownloadIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
      <path d="M7 10l5 5 5-5" />
      <path d="M12 15V3" />
    </svg>
  );
}
