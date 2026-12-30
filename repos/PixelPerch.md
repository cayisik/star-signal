# PixelPerch — Windows için açılır bilgi paneli ve isteğe bağlı görev çubuğu

**Repo:** https://github.com/Rover1218/PixelPerch · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
PixelPerch, Windows ekranının üstüne saat gösteren küçük bir panel ekler. Üzerine gelince müzik, arama, pano geçmişi, notlar, takvim, dosya rafı ve hızlı ayarlar açılır. İstersen görev çubuğunun yerine cam görünümlü bir dock, ayrıca kendi Başlat, Arama ve Alt+Tab ekranını açabilirsin. Bu ek parçalar başlangıçta kapalıdır.

## Kullanım alanları
- Müzik, ses ve parlaklığı tek yerden yönetmek.
- Dosyayı panele bırakıp başka pencerede geri almak.
- Sık kullanılan metinleri panoda sabitlemek.
- Uygulama kullanım süresini görmek.
- Windows arayüzünü adım adım sadeleştirmek.

## Avantajlar
- **Küçük:** kurulum dosyası yaklaşık 3 MB; bütün parçalar açıkken 50-70 MB bellek bildiriliyor.
- **Geri alınabilir:** her özelliğin anahtarı var, kapatınca Windows'un kendi arayüzü dönüyor.
- **Türkçe arayüz ve video anlatım** bulunuyor.
- **Hesap ve izleme yok:** veriler bilgisayardaki tek klasörde tutuluyor.
- **Kurulumsuz sürüm** ile x64 ve ARM64 paketleri var.

## Dezavantajlar
- **Eski sürüm kullanma:** 1.4.1 öncesinde iki güvenlik sorunu vardı; güncel sürümde giderilmiş.
- **GitHub kurulumu imzasız:** SmartScreen uyarısı çıkar, Smart App Control tamamen engelleyebilir. Store sürümü 1,99 dolar.
- **Bildirimler için güven izni ister:** yönetici onayıyla bilgisayara özel sertifika eklenir; kaldırınca silinir.
- **Pano gizli veri tutabilir:** kopyalanan parola ve kişisel metinler geçmişte kalabilir.
- **Çoklu masaüstünde sorun:** dock diğer sanal masaüstündeki pencereyi göstermeyip yeni süreç açabiliyor ([#497](https://github.com/Rover1218/PixelPerch/issues/497)).
- **Ekran kartı gecikmesi:** iki ekran kartlı sistemde takılma bildirilmiş ([#506](https://github.com/Rover1218/PixelPerch/issues/506)).

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **3.055** · Fork: **275** · Açık issue/PR: **74** · Son commit: [2026-12-29](https://github.com/Rover1218/PixelPerch/commit/b5407edbb6a10d535ee1f5accb7b3f9725551793) · Son sürüm: [v1.4.2](https://github.com/Rover1218/PixelPerch/releases/tag/v1.4.2) (2026-12-28) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/Rover1218/PixelPerch)
- Değerlendirme (2026-12-30): **çok aktif** — 7 Aralık 2026'da açıldı, haftalık güncelleme hedefliyor. README ve açık kayıtlar incelendi, Windows'ta kurulmadı.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Önce yalnız paneli kullan. Dock, Başlat ve Alt+Tab'ı birer gün arayla aç ki sorunun kaynağı belli olsun.
- **Senaryo:** Güvenli indirme → **Nasıl kullanılır:** Yalnız GitHub veya Microsoft Store'dan al; 1.4.1'den eski sürümü hemen güncelle.
- **Senaryo:** Ekran paylaşımı → **Nasıl kullanılır:** Toplantıdan önce pano ve bildirim sekmelerini temizle veya kapat.
- **Senaryo:** Oyun bilgisayarı → **Nasıl kullanılır:** Tam ekran ve çift ekran kartı davranışını önce tek oyunda dene.

## Alternatifler
- **Flow Launcher** — Yalnız klavyeyle uygulama ve dosya aramak istiyorsan.
- **Rainmeter** — Masaüstüne özelleştirilebilir göstergeler koyacaksan.
- **PowerToys** — Microsoft'un sürdürdüğü daha yalın araçlar yetiyorsa.

## Karar özeti
- ✅ **Kullan:** Windows'ta müzik, pano, not ve hızlı ayarları tek küçük panelde toplamak istiyorsan.
- ❌ **Kullanma:** Yönetilen iş bilgisayarı kullanıyorsan, imzasız uygulama yasaksa veya yalnız arama gerekiyorsa.
