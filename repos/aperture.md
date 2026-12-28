# aperture — Yapay zekâ ajanlarının cihazlardaki işlemlerini izleyen güvenlik platformu

**Repo:** https://github.com/therandomsecurityguy/aperture · **Dil:** Go · **Lisans:** BSD-3-Clause

## Ne işe yarar?
Cihaz sensörleri ajanları, çalıştıkları hesapları ve araç erişimlerini merkezi sunucuda bir araya getirir. Ekipler olası erişimle kaydedilen işlemleri karşılaştırabilir.

## Kullanım alanları
- Kurumsal ajan envanteri çıkarmak.
- MCP bağlantılarını gözden geçirmek.
- Olay incelemesinde işlem sırasını belirlemek.

## Avantajlar
- macOS, Linux ve Windows desteği var.
- Konuşma kaydı isteğe bağlı.
- Gözlemden engellemeye kademeli geçilebilir.

## Dezavantajlar
- Merkezi kurulum PostgreSQL bakımı gerektirir.
- Bulgular insan incelemesi ister.
- Hatalı engelleme meşru işleri durdurabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **191** · Fork: **15** · Açık issue/PR: **0** · Son commit: [2026-12-28](https://github.com/therandomsecurityguy/aperture/commit/6a058590a97a735595682892e0ebd24b9b3d9bc1) · Son sürüm: [v0.36.0](https://github.com/therandomsecurityguy/aperture/releases/tag/v0.36.0) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/therandomsecurityguy/aperture)
- Değerlendirme (2026-12-28): Yakın zamanda sürüm yayımlandı. Politika değişikliklerini pilot cihazlarda doğrulayın.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Yalnızca gözlemle başlayın.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Kayıt saklama süresini belirleyip konuşma kaydını kapalı tutun.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Uyarıyı onaylı görev ve hesap bilgisiyle karşılaştırın.

## Alternatifler
- **osquery** — cihaz envanteri.
- **Wazuh** — genel uç nokta izleme.

## Karar özeti
- ✅ **Kullan:** Birden çok cihazdaki ajan faaliyetlerini denetleyeceksen.
- ❌ **Kullanma:** Merkezi kayıt altyapısını yönetemiyorsan.
