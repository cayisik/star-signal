# Lucian UX/UI Prompt — denenebilir 400 UI öğesini kod veya AI prompt’u olarak sunan galeri

**Repo:** https://github.com/Seokwoooo/lucian-uxui-prompt · **Dil:** HTML · **Lisans:** MIT

## Ne işe yarar?
Lucian UX/UI Prompt, tarayıcıda denenebilen 400 arayüz öğesinden oluşan etkileşimli galeridir: 200 UI parçası ve 200 web sitesi bölümü/animasyonu. Öğeler AI kodlama aracına aktarılacak prompt, ham HTML/CSS/JS veya tema değiştiricili tekil HTML dosyası olarak kopyalanabilir. Repo, bağımlılıksız yerel derleme ve öğe başına yapısal kurallar sunuyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/Seokwoooo/lucian-uxui-prompt/tree/8749838ddc0987a0f7356ba9e2968fe419e7e06a) GitHub tarafından listelenen 1458 dosyanın 4 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `api/` (965), `src/` (488) ve `.github/` (1). `api/` altında en sık görülen uzantıların dağılımı 960 `.txt`, 2 `.tsv` ve 2 `.css`.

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
- **Veri tarihi 2026-12-22:** Yıldız: **580** · Fork: **67** · Açık issue/PR: **2** · Son commit: **2026-11-23** · Son sürüm: **yok** · Son push: 2026-11-23 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-11-23 ile 30 günlük pencerenin sınırında; hiç sürüm yayınlanmamış.

**Geliştirme geçmişi.** [Ana dalda incelenen 16 kayıt](https://github.com/Seokwoooo/lucian-uxui-prompt/commits/8749838ddc0987a0f7356ba9e2968fe419e7e06a/) 2026-10-12 ile 2026-11-23 arasındaki 5 ayrı güne dağılıyor. Bunların 4 tanesi birden fazla üst commit içeren birleştirme kaydı. Bu tarihler kodun ana dala girdiği zamanı gösteriyor. Dağıtım paketine hangi değişikliklerin alındığını öğrenmek için kullandığınız sürümün etiketine bakın.

- [2026-11-23 · 1fa67f3](https://github.com/Seokwoooo/lucian-uxui-prompt/commit/1fa67f3aa2da49279c54e9f3caa4086fe822e226) — 102 dosyada 15153 satır eklenmiş, 59 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/elements/459-dynamic-island.html` ve `api/v1/ko/e/459.txt`.

- [2026-11-22 · 600c507](https://github.com/Seokwoooo/lucian-uxui-prompt/commit/600c50765ab68dc0500a0d6e203e7084e02b26f4) — 1 dosyada 32 satır eklenmiş, 4 satır silinmiş. Değişen dosyalar — `src/gallery/gallery.js`.

- [2026-11-22 · 16f77a3](https://github.com/Seokwoooo/lucian-uxui-prompt/commit/16f77a37d67c4eb622d107f7dd5147512f49b305) — 2 dosyada 6 satır eklenmiş, 12 satır silinmiş. Değişen dosyalar — `src/gallery/gallery.js` ve `src/gallery/gallery.css`.

## Best practices

**Arayüzü farklı koşullarda sınama**

Lucian örneğini dar bir kenar çubuğunda ve tam genişlikte yayın akışında karşılaştırın. Önce sistemin varsayılan yazı ve ekran ölçeğiyle küçük bir örnek kaydedin. Ardından yalnızca bir ayarı değiştirin. Yakınlaştırma, pencere genişliği ve giriş yöntemi aynı anda değişirse hatanın hangi koşulda ortaya çıktığını anlamak güçleşir. Bir ikinci ekrana geçerken işletim sisteminin kendiliğinden değiştirdiği ölçek değerlerini de not alın. Ekran görüntüsünü paylaşırken fiziksel piksel sayısıyla uygulamanın kullandığı mantıksal genişliği ayırın.

Galerideki örnek öğeyi kendi uygulamanızdaki üst kapsayıcıya yerleştirin. Galerinin renk değişkenlerini ve varsayılan yazı tiplerini kaldırınca boşlukların nasıl değiştiğine bakın. Hazır kodun hangi global stillere ihtiyaç duyduğunu bilmek, yalnız görünen bileşeni kopyaladıktan sonra çıkan farkları açıklayabilir. İstemi de aynı tasarım değişkenlerini açıkça belirterek yeniden deneyin. Sonuçları aynı tarayıcı genişliğinde ve aynı içerikle karşılaştırın.

- **Senaryo:** React/Next/Vue projesine öğe ekleme → **Nasıl kullanılır:** Önce galeri öğesini dene, sadece gereken kodu al ve proje tema token’larına eşle; olay yönetimi, dar ekran ve klavye kullanımını test et.
- **Senaryo:** AI ile sayfa oluşturma → **Nasıl kullanılır:** Prompt’taki yerleştirme/hedef alanlarını doldur; ajandan mevcut framework ve stil sistemini kontrol etmesini iste, sonucu diff üzerinden incele.
- **Senaryo:** Animasyonlu bileşen → **Nasıl kullanılır:** Reduced-motion tercihini ve dokunmatik davranışı doğrula; animasyonun içerik veya kontrol erişimini engellemediğinden emin ol.
- **Senaryo:** Ürün veya müşteri projesinde yeniden kullanım → **Nasıl kullanılır:** MIT koşullarını ve her öğenin kaynak atıf yorumunu koru; üçüncü taraf varlıkları varsa lisansını ayrıca denetle.

**Uygulama örneği.** Galeriden tek bir kart seçip başlığını iki kat uzun Türkçe bir metinle değiştirin. Kod örneğiyle aynı öğeyi istemden üretilen sürümde dar ekrana koyun. Taşma, odak sırası ve boş görsel durumu üzerinden karşılaştırın. İki ekranın aynı renkte olması bileşen davranışlarının eşdeğer olduğunu göstermez.

İlgili kaynak — [src/tokens.css](https://github.com/Seokwoooo/lucian-uxui-prompt/blob/8749838ddc0987a0f7356ba9e2968fe419e7e06a/src/tokens.css).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/Seokwoooo/lucian-uxui-prompt/blob/8749838ddc0987a0f7356ba9e2968fe419e7e06a/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık.

## Alternatifler
- shadcn/ui — React/Tailwind tabanlı, üretim uygulamasına entegre edilebilir bileşen kaynağı istediğinde.
- DaisyUI veya Flowbite — Tailwind ile hazır ve daha yapılandırılmış bileşen sınıfları gerektiğinde.
- CodePen veya UIverse — daha geniş topluluk örnekleri arasında keşif yapmak istediğinde; lisans ve erişilebilirlik her örnek için ayrıca incelenmeli.

## Karar özeti
- ✅ **Kullan:** Tasarım fikri keşfetmek, etkileşimli örnekleri denemek ve başlangıç kodunu mevcut projeye uyarlamak için.
- ❌ **Kullanma:** Test edilmiş, framework’e özgü, sürüm garantili üretim bileşen kütüphanesi veya hazır kurumsal tasarım sistemi arıyorsan.
