# supergif — Sıkıştırma maliyetine göre renk seçen Rust GIF kodlayıcısı

**Repo:** https://github.com/jordanful/supergif · **Dil:** Rust, Python · **Lisans:** MIT

## Ne işe yarar?
Supergif, videodan daha küçük GIF hazırlamaya çalışan komut satırı aracıdır. Renkleri yalnız görünüşe göre değil, dosyada ne kadar yer kaplayacağına göre seçer. Önceki kareden değişmeyen bölgeleri tekrar kullanır. Boyut ile ayrıntı dengesini `--rate` ayarıyla değiştirirsin. Çıktı normal GIF olduğu için yaygın uygulamalarda açılır.

GIF her renk bölümünde en çok 256 renkle çalışır ve pikselleri tekrarlanan kalıplar hâlinde saklar. Alışılmış araç önce en yakın rengi seçer, sonra dosyayı sıkıştırır. Supergif ise renk seçerken "bu seçim dosyayı ne kadar büyütür?" sorusunu da sorar. Göze yakın iki renkten ucuz olanı kullanması, kaliteyi çok bozmadan yer kazandırabilir.

Bu yaklaşım GIF biçimini değiştirmez. Alıcı özel oynatıcı kurmaz, normal bir `.gif` görür. Karşılığında kodlama daha dikkatli hesap ve geçici disk ister. MP4 veya WebP kabul eden bir sayfada, en iyi GIF aracından bile daha küçük sonuç alabileceğini unutmamalısın.

## Kullanım alanları
- README'ye küçük ekran kaydı koymak.
- E-postada GIF zorunluysa boyutu azaltmak.
- Aynı klibin üç kalite sürümünü karşılaştırmak.
- GIF sıkıştırma yöntemini incelemek.
- Hata bildirimine kısa tekrar eden ekran kaydı eklemek.
- Aynı belge klasöründeki eski GIF'leri kaynağından yeniden hazırlamak.
- Sahneye göre seçilen renk paletinin sonucunu karşılaştırmak.

## Avantajlar
- **Belirgin yayımlanmış kazanç:** 11 klipte rakiplerden ortalama %26-32 küçük dosya bildiriliyor.
- **Tek ana ayar:** düşük `rate` ayrıntıyı, yüksek `rate` boyutu öne çıkarır.
- **Ham sonuç ve tekrar yolu açık;** rapor yalnız başlık sayısı vermiyor.
- **Homebrew kurulumu** ve MIT lisansı var.
- **Karşılaştırma aynı klipten yapılmış:** gün batımı örneğinde iki dosya, süre, ölçü ve ayarlar birlikte gösteriliyor; yalnız farklı boyutta iki resim koyulmuyor.
- **Sahne paleti ayrılıyor:** kesmeden sonra yeni renkler gelince bütün video tek ortak palete zorlanmıyor.
- **Kodlayıcı ayrı kullanılabiliyor:** Rust programı temel sıkıştırmayı kendi kodunda yapıyor; FFmpeg yalnız videoyu okumak için ön tarafta duruyor.
- **Deney günlüğü paylaşılmış:** teknik rehber, ham ölçüm, görüntü listesi ve inceleme notu aynı depoda. Kötü sonuç veren denemeyi de arayabilirsin.

## Dezavantajlar
- **Her videoda aynı kazanç yok:** renkli çekim ve ekran kaydı farklı davranır.
- **Küçük yazı bozulabilir:** genel kalite puanı ince harfi yakalamayabilir.
- **Geçici alan ister:** 854 × 480 ve 20 FPS'de dakika başına yaklaşık 1,5 GB kullanıyor.
- **Windows paketi belirtilmiyor;** elle kurulum Python 3.11+ ve ffmpeg gerektirir.
- **Değişken kare hızlı video desteği PR'da;** telefon kaydında zamanlamayı kontrol et.
- **30 FPS tam tutmayabilir:** GIF süreleri yüzde bir saniyeyle yazıldığından düzenli 30 kare doğrudan ifade edilemez. 20 veya 25 kare daha öngörülebilir seçimdir.
- **Saydam video desteklenmiyor:** kodlayıcı opak RGB görüntü için yazılmış; logosu saydam klipte arka planı önceden belirlemelisin.
- **Beş saniyelik ölçüm uzun kaydı anlatmaz:** palet ve disk ihtiyacı birkaç dakikalık ekran dersinde değişebilir.
- **Üç program birlikte gerekir:** elle kurulumda Python, FFmpeg ve iki çalıştırılabilir dosyayı aynı yerde tutmazsan komut bulunamayabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **244** · Fork: **7** · Açık issue/PR: **2** · Son commit: [2026-12-25](https://github.com/jordanful/supergif/commit/0ef2ad85e8d61cf0df1fc37758349c32ef53e5e6) · Son sürüm: [v0.1.2](https://github.com/jordanful/supergif/releases/tag/v0.1.2) (2026-12-25) · Son push: 2026-12-25 · Arşiv: hayır · [GitHub](https://github.com/jordanful/supergif)
- Değerlendirme (2026-12-30): **aktif, erken sürüm** — 18 Aralık 2026'da açıldı, 0.1.2 yayımlandı, son değişiklik 25 Aralık. Belgeler incelendi, kendi GIF testimiz yapılmadı.

## Best practices
- **Senaryo:** Ekran kaydı → **Nasıl kullanılır:** 5 saniyeyi geçme, 640 piksel ve `--rate 0.5` ile başlayıp küçük yazıyı oku.
- **Senaryo:** Dosya sınırı → **Nasıl kullanılır:** Aynı genişlikte `rate` 1 ve 2,5 sonuçlarını yan yana izle.
- **Senaryo:** Telefon videosu → **Nasıl kullanılır:** Önce sabit FPS'li MP4'e çevir, sonra GIF süresini özgünle karşılaştır.
- **Senaryo:** Biçim seçimi → **Nasıl kullanılır:** Önce hedef sitenin MP4 veya animasyonlu WebP kabul edip etmediğini kontrol et. GIF yalnız gerçekten zorunluysa bu araca geç.
- **Senaryo:** Klip hazırlığı → **Nasıl kullanılır:** Baş ve sondaki hareketsiz bölümü kes. Genişliği 640'a, kareyi 20'ye indirmek çoğu zaman `rate` ayarından önce boyutu düşürür.
- **Senaryo:** Yazı denemesi → **Nasıl kullanılır:** En küçük menü ve terminal harfini telefon ekranında oku. Yazı bozuluyorsa `rate` değerini düşür, yine olmuyorsa pencereyi büyütüp yeniden kaydet.
- **Senaryo:** Döngü → **Nasıl kullanılır:** İlk ve son kareyi yan yana koy. İmleç veya sayfa yeri sıçrıyorsa yeni kayıt, sıkıştırma ayarından daha iyi çözümdür.
- **Senaryo:** Disk → **Nasıl kullanılır:** Bir dakikalık klipten önce en az birkaç gigabayt boş yer bırak. İş kesilirse geçici dosyanın kaldığını sistem klasöründe kontrol et.
- **Senaryo:** Son teslim → **Nasıl kullanılır:** Hem açık hem koyu sayfada göster. Dosya küçük olsa bile dikkat dağıtan sürekli hareket için kullanıcıya durağan görsel seçeneği bırak.

## Alternatifler
- **gifski** — Daha yerleşik ve kalite odaklı araç istiyorsan.
- **WebP / AVIF** — Hedef site hareketli modern biçimleri kabul ediyorsa.
- **MP4** — Ses, küçük dosya veya uzun video gerekiyorsa.
- **gifsicle** — Var olan GIF'i kesmek, küçültmek ve hızla iyileştirmek istiyorsan.
- **LICEcap** — Kodlama ayarı düşünmeden kısa ekran kaydını doğrudan GIF yapmak yeterliyse.

## Karar özeti
- ✅ **Kullan:** GIF kullanmak zorundaysan ve kısa klipte dosya boyutunu gerçek örnekle düşürmek istiyorsan.
- ❌ **Kullanma:** Video biçimi serbestse, uzun kayıt yapacaksan veya Windows'ta hazır kurulum gerekiyorsa.
