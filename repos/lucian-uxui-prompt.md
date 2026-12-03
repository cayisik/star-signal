# Lucian UX/UI Prompt — denenebilir 400 UI öğesini kod veya AI prompt’u olarak sunan galeri

**Repo:** https://github.com/Seokwoooo/lucian-uxui-prompt · **Dil:** HTML · **Lisans:** MIT

## Ne işe yarar?
Lucian UX/UI Prompt, tarayıcıda denenebilen 400 arayüz öğesinden oluşan etkileşimli galeridir: 200 UI parçası ve 200 web sitesi bölümü/animasyonu. Öğeler AI kodlama aracına aktarılacak prompt, ham HTML/CSS/JS veya tema değiştiricili tekil HTML dosyası olarak kopyalanabilir. Repo, bağımlılıksız yerel derleme ve öğe başına yapısal kurallar sunuyor.

## Kullanım alanları
- Web uygulaması için buton, form, kart, grafik ve iş akışı öğeleri seçmek
- Hero, fiyatlandırma, içerik bölümü ve animasyon örneklerini incelemek
- Öğeleri Claude Code, Cursor, Codex gibi araçlarla mevcut framework’e uyarlamak
- Ham HTML/CSS/JS’yi elle port etmek veya tek HTML dosyası olarak denemek
- Açık/koyu tema ve erişilebilir hareket tercihlerini örneklemek

## Avantajlar
- Öğeler galeride etkileşimli denenebiliyor; kodu almadan önce davranış görülüyor
- AI prompt’u ve ham kaynak kodu seçenekleri var
- README’ye göre öğeler bağımlılıksız; açık/koyu tema, pointer/klavye/dokunma ve reduced motion desteği hedeflenmiş
- Öğeler birbirinden yalıtılmış seçici adları ve ortak `--ux-*` tema token’ları kullanıyor
- Node.js dışında paket kurulumu olmadan galeri yerelde derlenebiliyor
- MIT lisansı kişisel ve ticari projelerde kullanıma izin veriyor; kaynak atıf satırını korumak isteniyor

## Dezavantajlar
- Bu, framework’e özgü doğrulanmış bir bileşen paketi değil; kodu projeye port etmek, test etmek ve erişilebilirliğini doğrulamak geliştiriciye kalıyor
- 400 öğe arasında kalite ve tutarlılık değişebilir; hazır örnekleri ürün tasarım sistemi gibi doğrudan kabul etmemek gerekir
- Korece kaynak metin ve İngilizce eşlemeler bulunuyor; her öğenin metin/yerelleştirme kalitesi eşit olmayabilir
- AI prompt’una kopyalanan kod proje bağlamına göre uyarlama gerektirir; lisans atıf yorumunu ve davranış testlerini silmemek gerekir
- Repo yeni ve yayımlanmış GitHub Release yok; uzun dönem bakım geçmişi kısa

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **461** · Fork: **54** · Açık issue/PR: **1** · Son push: 2026-11-23 · Son sürüm: yok
- Son commit: 16 Ekim 2026 · Yıldız: 234 · Açık issue: 1 · Son sürüm: Yok
- Değerlendirme: **Aktif, erken aşamada** — 12 Ekim 2026’da açılmış, README 400 öğelik katalog için güncellenmiş. Son commit 16 Ekim; uzun vadeli bakım geçmişi henüz sınırlı. Veriler 23 Ekim 2026’da GitHub API’den alındı.

## Best practices
- **Senaryo:** React/Next/Vue projesine öğe ekleme → **Nasıl kullanılır:** Önce galeri öğesini dene, sadece gereken kodu al ve proje tema token’larına eşle; olay yönetimi, dar ekran ve klavye kullanımını test et.
- **Senaryo:** AI ile sayfa oluşturma → **Nasıl kullanılır:** Prompt’taki yerleştirme/hedef alanlarını doldur; ajandan mevcut framework ve stil sistemini kontrol etmesini iste, sonucu diff üzerinden incele.
- **Senaryo:** Animasyonlu bileşen → **Nasıl kullanılır:** Reduced-motion tercihini ve dokunmatik davranışı doğrula; animasyonun içerik veya kontrol erişimini engellemediğinden emin ol.
- **Senaryo:** Ürün veya müşteri projesinde yeniden kullanım → **Nasıl kullanılır:** MIT koşullarını ve her öğenin kaynak atıf yorumunu koru; üçüncü taraf varlıkları varsa lisansını ayrıca denetle.

## Alternatifler
- shadcn/ui — React/Tailwind tabanlı, üretim uygulamasına entegre edilebilir bileşen kaynağı istediğinde.
- DaisyUI veya Flowbite — Tailwind ile hazır ve daha yapılandırılmış bileşen sınıfları gerektiğinde.
- CodePen veya UIverse — daha geniş topluluk örnekleri arasında keşif yapmak istediğinde; lisans ve erişilebilirlik her örnek için ayrıca incelenmeli.

## Karar özeti
- ✅ **Kullan:** Tasarım fikri keşfetmek, etkileşimli örnekleri denemek ve başlangıç kodunu mevcut projeye uyarlamak için.
- ❌ **Kullanma:** Test edilmiş, framework’e özgü, sürüm garantili üretim bileşen kütüphanesi veya hazır kurumsal tasarım sistemi arıyorsan.
