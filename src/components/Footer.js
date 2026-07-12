export default function Footer() {
  return (
    <footer className="mt-12 border-t border-border bg-card">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col gap-2">
          <p className="font-serif text-base font-semibold text-foreground">
            Dilekçe Rehberi
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-muted">
            Bu platform, günlük kamu işleri ve hukuki süreçlerde kullanılabilecek
            dilekçelerin Türk dilekçe formatında hazırlanmasına yardımcı olur.
            Oluşturulan belgeler bilgilendirme amaçlıdır ve avukat tavsiyesi
            yerine geçmez. Önemli hukuki süreçlerde bir avukata danışmanız
            önerilir.
          </p>
          <p className="mt-2 text-xs text-muted">
            © {new Date().getFullYear()} Dilekçe Rehberi. Tüm hakları saklıdır.
          </p>
        </div>
      </div>
    </footer>
  );
}
