# proof-of-humanity — Web arşivlerini ve yazım sürecini inceleyen deneysel Web4 platformu

**Repo:** https://github.com/soflomart/proof-of-humanity · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Proof of Humanity, yapay zekâ metinleri yaygınlaşmadan önceki webi aratan Web4 deneyidir. 29 Kasım 2022'ye kadar olan arşiv sayfalarını gösterir. Yeni yazılarda ise yazım ritmine bakarak metnin insan tarafından yazılıp yazılmadığını tahmin eder. Çalışan site, planlanan protokolün ilk sürümüdür.

## Kullanım alanları
- Eski web sitesini yılına göre bulmak.
- 2022 öncesi kaynakları aramak.
- Yazım ritmiyle insan kontrolünü incelemek.
- Bot engelleme tasarımını denemek.

## Avantajlar
- **Gerçek arşiv kullanır:** Internet Archive, Wikipedia, Hacker News ve Stack Exchange bağlanmış.
- **Tarih görünür:** açılan sayfanın hangi günden kaldığı üst çubukta yazıyor.
- **Yazılan harf kaydedilmiyor:** kontrol yalnız tuş zamanlarını topladığını belirtiyor.
- **Beta sınırı açık:** şimdiki ürün ile planlanan protokol ayrı tabloda.

## Dezavantajlar
- **İnsan olduğunu kanıtlamaz:** sekiz dokunuş basit betiği durdurur, kararlı saldırganı durdurmaz.
- **Gerçek yazarı reddedebilir:** ekran okuyucu, sesli yazma veya farklı yazım alışkanlığı puanı etkileyebilir.
- **Tam metin araması yok:** Web sekmesi site adı ve açıklamasını arıyor.
- **Arşiv kusursuz değil:** sayfa 3–10 saniyede açılabilir, içindeki bağlantı 2022 sonrasına gidebilir.
- **Kod tek gün değişmiş:** 14 Aralık'tan beri ana dalda bakım görünmüyor.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **21** · Fork: **2** · Açık issue/PR: **6** · Son commit: [2026-12-14](https://github.com/soflomart/proof-of-humanity/commit/94ed202b7b518b77e178481900e6085fc6f6d987) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/soflomart/proof-of-humanity)
- Değerlendirme (2026-12-30): **durgun** — 14 Aralık 2026'da açıldı ve aynı gün son kez değişti; resmî sürüm yok. Belgeler incelendi, insan testi yapılmadı.

## Best practices
- **Senaryo:** Eski kaynak → **Nasıl kullanılır:** Üst çubuktaki tarihi not al ve aynı adresi Wayback Machine'de doğrula.
- **Senaryo:** Kendi sitesi → **Nasıl kullanılır:** Puanı tek başına engelleme nedeni yapma, insan itirazı için yol bırak.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Klavye, sesli yazma ve ekran okuyucu kullanan kişilerle ayrı deneme yap.

## Alternatifler
- **Wayback Machine** — Belirli bir adresin bütün arşiv geçmişine bakacaksan.
- **Cloudflare Turnstile** — Sitede basit bot ve form spamini azaltmak yeterliyse.
- **WebAuthn** — İnsanlığı değil, hesabın sahibini güvenle doğrulayacaksan.

## Karar özeti
- ✅ **Kullan:** Eski webi gezmek veya yazım ritmi kontrolünün sınırlarını incelemek istiyorsan.
- ❌ **Kullanma:** Kimlik, sınav veya yazarlık hakkında kesin karar vereceksen.
