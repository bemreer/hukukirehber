import { forwardRef } from "react";

function Placeholder({ text }) {
  return <span style={{ color: "#9aa4b2" }}>{text}</span>;
}

function Paragraphs({ text, placeholder }) {
  if (!text || !text.trim()) {
    return (
      <p style={{ textAlign: "justify" }}>
        <Placeholder text={placeholder} />
      </p>
    );
  }
  return (
    <>
      {text.split("\n").map((line, i) =>
        line.trim() === "" ? (
          <p key={i} style={{ height: "0.9em" }} />
        ) : (
          <p key={i} style={{ textAlign: "justify", marginBottom: "6px" }}>
            {line}
          </p>
        )
      )}
    </>
  );
}

const labelStyle = {
  display: "inline-block",
  minWidth: "150px",
  fontWeight: 600,
  verticalAlign: "top",
};

const PetitionPreview = forwardRef(function PetitionPreview({ data }, ref) {
  const {
    makam,
    konu,
    aciklama,
    hukukiSebepler,
    deliller,
    talep,
    adSoyad,
    tcKimlik,
    davali,
    adres,
    telefon,
    eposta,
    tarih,
    ekler,
    legal,
  } = data;

  return (
    <div className="a4-sheet" ref={ref}>
      {/* Makam */}
      <p
        style={{
          textAlign: "center",
          fontWeight: 700,
          letterSpacing: "0.5px",
          marginBottom: "36px",
        }}
      >
        {makam && makam.trim() ? (
          makam.toLocaleUpperCase("tr-TR")
        ) : (
          <Placeholder text="... MAKAM ADI" />
        )}
      </p>

      {/* Taraf / Konu bilgileri */}
      <div style={{ marginBottom: "24px" }}>
        {legal && (
          /* Hukuki dilekçe: DAVACI satırı (TC kimlik varsa parantez içinde) */
          <p style={{ marginBottom: "6px" }}>
            <span style={labelStyle}>DAVACI</span>
            <span>
              : {adSoyad && adSoyad.trim() ? adSoyad : <Placeholder text="Ad Soyad" />}
              {tcKimlik && tcKimlik.trim() ? ` (T.C. ${tcKimlik})` : ""}
            </span>
          </p>
        )}
        {legal && davali && davali.trim() && (
          <p style={{ marginBottom: "6px" }}>
            <span style={labelStyle}>DAVALI</span>
            <span>: {davali}</span>
          </p>
        )}
        <p>
          <span style={labelStyle}>KONU</span>
          <span>
            :{" "}
            {konu && konu.trim() ? (
              konu
            ) : (
              <Placeholder text="Dilekçenin konusunu yazın." />
            )}
          </span>
        </p>
      </div>


      {/* Açıklamalar */}
      <p style={{ fontWeight: 700, marginBottom: "8px" }}>AÇIKLAMALAR</p>
      <div style={{ marginBottom: "20px" }}>
        <Paragraphs
          text={aciklama}
          placeholder="Olayları ve gerekçelerinizi buraya yazın."
        />
      </div>

      {/* Hukuki sebepler */}
      {legal && (
        <>
          <p style={{ fontWeight: 700, marginBottom: "8px" }}>HUKUKİ SEBEPLER</p>
          <div style={{ marginBottom: "20px" }}>
            <Paragraphs
              text={hukukiSebepler}
              placeholder="İlgili kanun ve mevzuat (opsiyonel)."
            />
          </div>

          <p style={{ fontWeight: 700, marginBottom: "8px" }}>DELİLLER</p>
          <div style={{ marginBottom: "20px" }}>
            <Paragraphs
              text={deliller}
              placeholder="Belgeler, tanıklar, bilirkişi vb. (opsiyonel)."
            />
          </div>
        </>
      )}

      {/* Sonuç ve istem */}
      <p style={{ fontWeight: 700, marginBottom: "8px" }}>
        {legal ? "SONUÇ VE İSTEM" : "TALEP VE SONUÇ"}
      </p>
      <div style={{ marginBottom: "40px" }}>
        <Paragraphs
          text={talep}
          placeholder="Makamdan ne talep ettiğinizi yazın."
        />
      </div>

      {/* Tarih ve imza */}
      <div style={{ textAlign: "right", marginBottom: "40px" }}>
        <p style={{ marginBottom: "4px" }}>
          {tarih && tarih.trim() ? formatDate(tarih) : <Placeholder text="00.00.0000" />}
        </p>
        <p style={{ fontWeight: 600 }}>
          {adSoyad && adSoyad.trim() ? adSoyad : <Placeholder text="Ad Soyad" />}
        </p>
        <p>İmza</p>
      </div>

      {/* İletişim / ekler */}
      <div style={{ fontSize: "13px", lineHeight: 1.7, color: "#374151" }}>
        {adres && adres.trim() && (
          <p>
            <strong>Adres:</strong> {adres}
          </p>
        )}
        {telefon && telefon.trim() && (
          <p>
            <strong>Telefon:</strong> {telefon}
          </p>
        )}
        {eposta && eposta.trim() && (
          <p>
            <strong>E-posta:</strong> {eposta}
          </p>
        )}
        {ekler && ekler.trim() && (
          <p>
            <strong>Ekler:</strong> {ekler}
          </p>
        )}
      </div>
    </div>
  );
});

function formatDate(value) {
  // value: yyyy-mm-dd -> dd.mm.yyyy
  const parts = value.split("-");
  if (parts.length === 3) {
    return `${parts[2]}.${parts[1]}.${parts[0]}`;
  }
  return value;
}

export default PetitionPreview;
