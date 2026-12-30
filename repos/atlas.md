# atlas — Claude Code içinde kodun ve değişikliklerin etkileşimli haritası

**Repo:** https://github.com/papapitufo/atlas · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Atlas, bir kod tabanını açılıp kapanan kutular hâlinde gösteren Claude Code eklentisidir. `/atlas` çalışınca Claude dosyaları yaptıkları işe göre gruplar; araç gerçek içe aktarmaları, veritabanı tablolarını ve Git geçmişini ekler. Zaman çizelgesinden bir commit veya Claude turu seçip değişen bölümleri görebilirsin. `/flow` komutu ise tek bir isteğin kod içindeki yolunu adım adım çizer.

## Kullanım alanları
- Yeni bir projenin yapısını hızlı kavramak.
- Ödeme isteğinin veritabanına nasıl ulaştığını izlemek.
- Claude'un son turda değiştirdiği bölümleri incelemek.
- Bir tablonun hangi dosyalarda kullanıldığını bulmak.
- Yeni ekip üyesine ana iş akışını anlatmak.

## Avantajlar
- **Yerinde açılır:** sayfa değiştirmeden uygulamadan dosyaya inersin.
- **Anlam ve olgu birlikte:** Claude grupları adlandırır, bağlantılar koddan çıkarılır.
- **Değişiklik zaman çizelgesi:** henüz commit edilmemiş Claude işleri de görünür.
- **Veritabanı desteği:** SQL, Prisma, Drizzle, JPA ve başka şemaları okuyabilir.
- **Yerel kip var** ve MIT lisanslı.

## Dezavantajlar
- **Varsayılan sayfa yerel değildir:** `/atlas`, özel Claude artifact'i yayımlar. Bu kopyada kod parçaları, farklar ve istemlerin bulunur.
- **Paylaşım genişletir:** sayfayı açabilen herkes gömülü kodu okuyabilir; yalnız `--no-source` bunu dışarıda bırakır.
- **Dinamik bağlantılar kaçabilir:** çalışma anında kurulan SQL veya çağrılar oklarda görünmeyebilir.
- **Gruplama yorumdur:** Claude'un verdiği ad ve sınırlar gerçek ekip mimarisinden farklı olabilir.
- **PHP desteği eksik:** `use` bağlantıları için istek açık ([#41](https://github.com/papapitufo/atlas/issues/41)).
- **Claude Code'a bağlı;** ilk büyük harita token harcar.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.027** · Fork: **81** · Açık issue/PR: **1** · Son commit: [2026-12-29](https://github.com/papapitufo/atlas/commit/1ce5a93397afa7cbc0e16fb5a76f91fa5e780019) · Son sürüm: [v0.9.1](https://github.com/papapitufo/atlas/releases/tag/v0.9.1) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/papapitufo/atlas)
- Değerlendirme (2026-12-30): **aktif** — 7 Aralık 2026'da açıldı, 0.9.1'e geldi ve tek açık kaydı var. Belgeler incelendi, harita üretilmedi.

## Best practices
- **Senaryo:** Özel depo → **Nasıl kullanılır:** İlk komut olarak `/atlas local` kullan veya `.atlas/model.json` içinde `"publish": false` ayarla.
- **Senaryo:** Paylaşım → **Nasıl kullanılır:** `--no-source` ile üret, sayfada istem ve fark kalıp kalmadığını açıp kontrol et.
- **Senaryo:** Kod inceleme → **Nasıl kullanılır:** Değişen kutudan başla, sonra gerçek farkı ve testi oku; oku tek başına kanıt sayma.
- **Senaryo:** Akış anlatmak → **Nasıl kullanılır:** `/flow` için gerçek kişisel veri yerine test örneği ver.

## Alternatifler
- **owlr-ai** — Ajanı editörde canlı izlemek ve farklı ajan kullanmak istiyorsan.
- **Mermaid** — Küçük ve elle bakımı yapılan bir şema yetiyorsa.
- **OpenTelemetry** — Üretimde gerçekten hangi çağrıların yapıldığını ölçmek istiyorsan.

## Karar özeti
- ✅ **Kullan:** Claude Code kullanıyor, büyük projeyi ve son değişikliklerini haritada incelemek istiyorsan.
- ❌ **Kullanma:** Kodun hiçbir bölümünün yayımlanan sayfaya girmemesi gerekiyor ama yerel ayarı zorunlu tutamıyorsan.
