# halcyon — Home Assistant için temalar ve cihaza göre şekillenen kartlar

**Repo:** https://github.com/M1ck0/halcyon · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Halcyon, seçtiğiniz cihazın kontrollerini ve sensörlerini tek panelde toplar. Temaları, kartları ve açılır pencereyi ayrı ayrı kullanabilirsiniz.

## Kullanım alanları
- Duvar tabletinde ısıtma kontrolü
- Telefonda açık kapı takibi
- Oda bazında aydınlatma
- Araç şarj durumunu izleme

## Avantajlar
- Adaptive kartı ana kontrolü öne çıkarır.
- Right now kartı o an dikkat isteyen cihazları süzer.
- Örnek telefon ve tablet düzenleri var.
- card-mod veya YAML düzenlemesi gerekmez.

## Dezavantajlar
- Home Assistant 2026.6 veya üstü gerekir.
- Eski tablet tarayıcıları sorun çıkarabilir.
- Night temasının açık modu yok.
- Örnek panolardaki cihazlar kurgusal, kendi cihazlarınızı eşleştirmelisiniz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **184** · Fork: **10** · Açık issue/PR: **1** · Son commit: [2026-12-24](https://github.com/M1ck0/halcyon/commit/5a72ed47ab34933ad5c39c7223283b11765c8829) · Son sürüm: [v1.15.0](https://github.com/M1ck0/halcyon/releases/tag/v1.15.0) (2026-12-24) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/M1ck0/halcyon)
- Değerlendirme (2026-12-28): Aktif. Kararlı sürümden sonra beta paketleri de yayımlanmış.

## Best practices
- **Senaryo:** Koridor → **Nasıl kullanılır:** Right now kartında kapıyı açıp kapatarak uyarının kaybolduğunu doğrulayın.
- **Senaryo:** Termostat → **Nasıl kullanılır:** Adaptive kartında hedef sıcaklık ile ölçümü karşılaştırın.
- **Senaryo:** Geçiş → **Nasıl kullanılır:** Önce tek tarayıcıda deneyin ve eski panoyu saklayın.

## Alternatifler
- **Mushroom** — kartları tek tek seçmek için.
- **Home Assistant Sections** — yalnızca yerleşimi değiştirmek için.

## Karar özeti
- ✅ **Kullan:** Telefon ve tablette ortak bir cihaz paneli istiyorsanız.
- ❌ **Kullanma:** Eski bir Home Assistant sürümünde kalmanız gerekiyorsa.
