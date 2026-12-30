# halcyon — Home Assistant için temalar ve cihaza göre şekillenen kartlar

**Repo:** https://github.com/M1ck0/halcyon · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Halcyon, Home Assistant ekranlarını tek tasarım altında toplayan kart ve tema paketidir. Kurulum sihirbazı evdeki aygıtlardan pano hazırlar. 11 tema ve 30 kart içerir. card-mod kurman veya uzun YAML ayarları yazman gerekmez.

## Kullanım alanları
- Duvardaki tablet için ev paneli hazırlamak.
- Işık, ısı ve enerji bilgilerini toplamak.
- Telefonda sade bir ana ekran kullanmak.
- Dağınık kartları ortak tasarıma geçirmek.

## Avantajlar
- **Hazır başlangıç:** sihirbaz aygıtlara göre pano kuruyor.
- **Geniş seçim:** 11 tema ve 30 kart aynı görünümü paylaşıyor.
- **Az bağımlılık:** card-mod veya elle YAML şart değil.
- **MIT lisanslı;** kaynak değiştirilip kullanılabilir.

## Dezavantajlar
- **Yeni sürüm gerekiyor:** Home Assistant 2026.6 veya üstü şart.
- **Eski tablet zorlanabilir:** saydamlık ve hareket efektleri zayıf cihazı yavaşlatır.
- **Night teması yalnız koyu;** açık ve koyu arasında otomatik değişmez.
- **Demo gerçek evi göstermez:** aygıtlar hayali, kendi sensörlerinde boş alan çıkabilir.
- **Güncelleme panoyu etkileyebilir:** Home Assistant ile kart paketini aynı gün yükseltmek hatayı bulmayı zorlaştırır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **185** · Fork: **10** · Açık issue/PR: **3** · Son commit: [2026-12-29](https://github.com/M1ck0/halcyon/commit/961c90edac31cedf4b092dc1ff33e53cfea7b8a5) · Son sürüm: [v1.15.2](https://github.com/M1ck0/halcyon/releases/tag/v1.15.2) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/M1ck0/halcyon)
- Değerlendirme (2026-12-30): **etkin** — v1.15.2 yayımlanmış. Belgeler incelendi, Home Assistant'a kurulmadı.

## Best practices
- **Senaryo:** İlk pano → **Nasıl kullanılır:** Var olan ekranı silmeden sihirbazla ayrı bir pano oluştur.
- **Senaryo:** Duvar tableti → **Nasıl kullanılır:** Asıl cihazda kaydırma ve 24 saat açık kalma testini yap.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Yedek al, önce Home Assistant'ı, sorun yoksa sonra Halcyon'u yükselt.

## Alternatifler
- **Mushroom** — Küçük, yaygın ve sade kartları kendin dizeceksen.
- **Bubble Card** — Telefonda açılır pencereli gezinme istiyorsan.
- **Yerleşik Home Assistant kartları** — En az ek parçayla uzun ömürlü pano gerekiyorsa.

## Karar özeti
- ✅ **Kullan:** Home Assistant'ın güncel ve YAML yazmadan bütünlüklü bir panel istiyorsan.
- ❌ **Kullanma:** 2026.6 öncesinde kalıyorsan veya eski tabletin animasyonları kaldıramıyorsa.
