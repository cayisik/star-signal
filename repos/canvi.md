# canvi — Tailscale ağında ajanlarla birlikte düzenlenebilen belgeler

**Repo:** https://github.com/sybil-solutions/canvi · **Dil:** JavaScript · **Lisans:** Belirtilmemiş

## Ne işe yarar?
Ajan bir HTML raporu yayımlar, ekip tarayıcıda yorum bırakır. Yorumlar raporu yayımlayan ajan oturumuna döner.

## Kullanım alanları
- Haftalık raporda bir grafiği tartışmak.
- Sunum metnini ekipçe düzeltmek.

## Avantajlar
- Eski yayınlar geri yüklenebilir.
- Tailscale kimliğiyle kişi bazında yorum yetkisi verilebilir.

## Dezavantajlar
- MagicDNS ve HTTPS sertifikaları gerekir.
- Sayfa yalıtımı dış API çağrılarına dayanan raporları kısıtlar.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **267** · Fork: **25** · Açık issue/PR: **17** · Son commit: [2026-12-11](https://github.com/sybil-solutions/canvi/commit/d60390e5ec738a1cc60ec40be32b0fd74fb921e4) · Son sürüm: [latest](https://github.com/sybil-solutions/canvi/releases/tag/latest) (2026-12-11) · Son push: 2026-12-11 · Arşiv: hayır · [GitHub](https://github.com/sybil-solutions/canvi)
- Değerlendirme (2026-12-28): Son yayın etiketi latest. Kurduğunuz derlemeyi ayrıca kaydedin.

## Best practices
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Tek kişiye yorum yetkisi verip geri bildirimin oturuma ulaştığını doğrulayın.
- **Senaryo:** Grafik → **Nasıl kullanılır:** Örnek veriyi HTML içine gömerek dış bağlantısız deneyin.

## Alternatifler
- **HedgeDoc** — ortak Markdown yazımı için.
- **Excalidraw** — hızlı çizimler için.

## Karar özeti
- ✅ **Kullan:** Ekip zaten Tailscale kullanıyor ve ajanla aynı rapor üzerinde çalışıyorsa.
- ❌ **Kullanma:** Ağ dışındaki müşterilere herkese açık bağlantı gerekiyorsa.
