// Türk dilekçe formatına uygun hazır şablonlar.
// Her şablon; hitap edilecek makamı, konu/açıklama/talep alanlarının
// örnek metinlerini ve hukuki bölümlerin (deliller, hukuki sebepler)
// gösterilip gösterilmeyeceğini belirler.

export const CATEGORIES = [
  { id: "hukuki", label: "Hukuki Dilekçeler" },
  { id: "kamu", label: "Günlük & Kamu Dilekçeleri" },
];

export const TEMPLATES = [
  // ---------------- HUKUKİ ----------------
  {
    id: "genel-dava",
    category: "hukuki",
    name: "Genel Dava Dilekçesi",
    description: "Mahkemeye sunulacak genel amaçlı dava dilekçesi.",
    legal: true,
    makam: "... NÖBETÇİ ASLİYE HUKUK MAHKEMESİ HÂKİMLİĞİNE",
    konu: "Fazlaya ilişkin haklarımız saklı kalmak kaydıyla alacağımızın tahsili talebimizden ibarettir.",
    aciklama:
      "1. Davalı ile aramızda ... tarihinde kurulan hukuki ilişki kapsamında tarafıma olan yükümlülüklerini yerine getirmemiştir.\n2. Yapılan tüm girişimlere rağmen mağduriyetim giderilmemiştir.\n3. Bu nedenle işbu davayı açma zorunluluğu doğmuştur.",
    talep:
      "Yukarıda açıklanan nedenlerle davamın KABULÜ ile alacağımın yasal faiziyle birlikte davalıdan tahsiline, yargılama giderleri ve vekâlet ücretinin karşı tarafa yükletilmesine karar verilmesini saygıyla arz ve talep ederim.",
  },
  {
    id: "isci-alacak",
    category: "hukuki",
    name: "İşçi Alacakları (İş Mahkemesi)",
    description: "Kıdem, ihbar ve fazla mesai alacakları için iş mahkemesi dilekçesi.",
    legal: true,
    makam: "... İŞ MAHKEMESİ HÂKİMLİĞİNE",
    konu: "Kıdem tazminatı, ihbar tazminatı ve işçilik alacaklarının tahsili talebidir.",
    aciklama:
      "1. Davalı işyerinde ... tarihinden ... tarihine kadar kesintisiz olarak çalıştım.\n2. İş sözleşmem işveren tarafından haklı bir neden olmaksızın feshedilmiştir.\n3. Kıdem tazminatı, ihbar tazminatı ve fazla mesai ücretlerim ödenmemiştir.",
    talep:
      "Açıklanan nedenlerle fazlaya ilişkin haklarım saklı kalmak kaydıyla kıdem tazminatı, ihbar tazminatı ve işçilik alacaklarımın yasal faiziyle birlikte davalıdan tahsiline karar verilmesini saygıyla arz ve talep ederim.",
  },
  {
    id: "tuketici-hakem",
    category: "hukuki",
    name: "Tüketici Hakem Heyeti Başvurusu",
    description: "Ayıplı mal/hizmet ve iade talepleri için hakem heyeti başvurusu.",
    legal: true,
    makam: "... KAYMAKAMLIĞI TÜKETİCİ HAKEM HEYETİ BAŞKANLIĞINA",
    konu: "Ayıplı mal nedeniyle bedel iadesi talebidir.",
    aciklama:
      "1. ... tarihinde satıcıdan ... ürününü ... TL bedelle satın aldım.\n2. Ürün, kullanımın ilk günlerinde ayıplı çıkmış olup söz konusu ayıp gizlidir.\n3. Satıcıya başvurmama rağmen değişim veya iade talebim karşılanmamıştır.",
    talep:
      "Açıklanan nedenlerle ödediğim bedelin tarafıma iadesine karar verilmesini saygıyla arz ve talep ederim.",
  },
  {
    id: "icra-itiraz",
    category: "hukuki",
    name: "İcra İtiraz Dilekçesi",
    description: "Haksız icra takibine karşı ödeme emrine itiraz dilekçesi.",
    legal: true,
    makam: "... İCRA MÜDÜRLÜĞÜNE",
    konu: "... Esas sayılı takip dosyasına yönelik borca ve faize itirazımdır.",
    aciklama:
      "1. Tarafıma tebliğ edilen ödeme emrinde belirtilen borcu kabul etmiyorum.\n2. Söz konusu borç ilişkisi bulunmamaktadır.\n3. Talep edilen asıl alacağa, faize ve fer'ilerine ayrı ayrı itiraz ediyorum.",
    talep:
      "Açıklanan nedenlerle hakkımda başlatılan icra takibine itirazımın kabulü ile takibin durdurulmasına karar verilmesini saygıyla arz ve talep ederim.",
  },
  {
    id: "bosanma",
    category: "hukuki",
    name: "Boşanma Dilekçesi",
    description: "Anlaşmalı veya çekişmeli boşanma davası için temel dilekçe.",
    legal: true,
    makam: "... AİLE MAHKEMESİ HÂKİMLİĞİNE",
    konu: "Evlilik birliğinin temelinden sarsılması nedeniyle boşanma talebidir.",
    aciklama:
      "1. Davalı ile ... tarihinde evlendik ve bu evlilikten ... çocuğumuz bulunmaktadır.\n2. Evlilik birliği ortak hayatı sürdürmeleri beklenmeyecek derecede temelinden sarsılmıştır.\n3. Taraflar arasında şiddetli geçimsizlik mevcuttur.",
    talep:
      "Açıklanan nedenlerle tarafların boşanmalarına, velayet, nafaka ve tazminat hususlarında karar verilmesini saygıyla arz ve talep ederim.",
  },

  // ---------------- KAMU / GÜNLÜK ----------------
  {
    id: "kamu-genel",
    category: "kamu",
    name: "Kamu Kurumu Genel Dilekçesi",
    description: "Herhangi bir kamu kurumuna sunulacak genel talep dilekçesi.",
    legal: false,
    makam: "... MÜDÜRLÜĞÜNE",
    konu: "Talebimin değerlendirilmesi hakkında.",
    aciklama:
      "Aşağıda açıkladığım hususun kurumunuzca değerlendirilmesini talep etmekteyim.\n\nGerekli işlemlerin başlatılması hususunda gereğinin yapılmasını arz ederim.",
    talep:
      "Yukarıda açıklanan talebimin değerlendirilerek gereğinin yapılmasını saygılarımla arz ederim.",
  },
  {
    id: "belediye-sikayet",
    category: "kamu",
    name: "Belediye Şikâyet / Talep Dilekçesi",
    description: "Altyapı, temizlik, gürültü gibi konularda belediyeye başvuru.",
    legal: false,
    makam: "... BELEDİYE BAŞKANLIĞINA",
    konu: "Mahallemizde yaşanan sorunun giderilmesi talebidir.",
    aciklama:
      "İkamet ettiğim ... Mahallesi ... Sokak üzerinde uzun süredir devam eden bir sorun bulunmaktadır.\n\nSöz konusu durum çevre sakinlerini olumsuz etkilemekte olup ivedilikle çözülmesi gerekmektedir.",
    talep:
      "Belirttiğim sorunun en kısa sürede giderilmesi için gerekli çalışmanın yapılmasını saygılarımla arz ederim.",
  },
  {
    id: "trafik-itiraz",
    category: "kamu",
    name: "Trafik Cezasına İtiraz Dilekçesi",
    description: "Haksız kesildiğini düşündüğünüz idari para cezasına itiraz.",
    legal: false,
    makam: "... SULH CEZA HÂKİMLİĞİNE",
    konu: "... sayılı trafik idari para cezası tutanağına itirazımdır.",
    aciklama:
      "1. Adıma düzenlenen ... seri numaralı trafik idari para cezası tutanağı usul ve yasaya aykırıdır.\n2. Ceza tutanağında belirtilen ihlali gerçekleştirmiş değilim.\n3. Tutanak eksik ve hatalı bilgilerle düzenlenmiştir.",
    talep:
      "Açıklanan nedenlerle hakkımda düzenlenen idari para cezasının iptaline karar verilmesini saygıyla arz ve talep ederim.",
  },
  {
    id: "kira-ihtar",
    category: "kamu",
    name: "Kira / Tahliye İhtarnamesi",
    description: "Kiracı veya ev sahibi için ihtar niteliğinde bildirim.",
    legal: false,
    makam: "SAYIN ... (Muhatap Ad Soyad)",
    konu: "Kira bedelinin ödenmesi ve taşınmazın tahliyesi ihtarıdır.",
    aciklama:
      "1. Aramızda ... tarihli kira sözleşmesi bulunmaktadır.\n2. ... aylarına ait kira bedelleri ödenmemiştir.\n3. İşbu ihtarnamenin tebliğinden itibaren yasal süre içinde ödeme yapılmasını, aksi halde tahliye ve alacak davası açılacağını bildiririm.",
    talep:
      "Yukarıda belirtilen kira borcunun yasal süre içinde ödenmesini, aksi takdirde yasal yollara başvurulacağını ihtaren bildiririm.",
  },
  {
    id: "izin-mazeret",
    category: "kamu",
    name: "İzin / Mazeret Dilekçesi",
    description: "İşyeri veya kurum içi izin ve mazeret bildirimi.",
    legal: false,
    makam: "... MÜDÜRLÜĞÜNE / İNSAN KAYNAKLARI BİRİMİNE",
    konu: "Mazeret iznine ilişkin talebimdir.",
    aciklama:
      "Kurumunuzda ... görevini yürütmekteyim.\n\n... tarihleri arasında belirtilen mazeretim nedeniyle izin kullanmam gerekmektedir.",
    talep:
      "Belirttiğim tarihler arasında iznimin onaylanması hususunda gereğini saygılarımla arz ederim.",
  },
];

export function getTemplate(id) {
  return TEMPLATES.find((t) => t.id === id) || TEMPLATES[0];
}
