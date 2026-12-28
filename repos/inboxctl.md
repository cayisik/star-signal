# inboxctl — macOS için klavyeyle yönetilen, yerel aramalı e-posta istemcisi

**Repo:** https://github.com/exlee/inboxctl · **Dil:** Rust · **Lisans:** MIT-NoClaude (MITNC-1.0)

## Ne işe yarar?
inboxctl, IMAP, JMAP ve POP3 hesaplarını yerel bir veritabanına eşitler. Aramada denediğiniz bir koşulu gelen iletileri otomatik düzenleyen bir kurala dönüştürebilirsiniz.

## Kullanım alanları
- GitHub bildirimlerini ayrı klasöre taşımak.
- Test sonuçlarını gelen kutusunda renkle ayırmak.
- Markdown ile yanıt hazırlamak.
- Seçili iletileri MCP üzerinden bir ajana okutmak.

## Avantajlar
- Arama ve kurallar aynı ifadeleri kullanır.
- Görünüm kuralları liste satırlarını özelleştirir.
- Yanıtı yazarken önizleyebilirsiniz.
- Uzak görseller siz yükleyene kadar engellenir.

## Dezavantajlar
- Ana hedef macOS. Linux panosu için açık bir özellik talebi var.
- Yerel posta kopyaları diskte yer kaplar.
- Geri alma işlemi sunucuya da yansır.
- Özel lisans Anthropic’i kapsam dışında bırakır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **168** · Fork: **13** · Açık issue/PR: **3** · Son commit: [2026-12-23](https://github.com/exlee/inboxctl/commit/d32a85819bff8e7f31c42aee7be50e239b9dd7eb) · Son sürüm: [v1.0.9](https://github.com/exlee/inboxctl/releases/tag/v1.0.9) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/exlee/inboxctl)
- Değerlendirme (2026-12-27): aktif. Hesap kurulum ekranında metin kesilmesi bildirilmiş.

## Best practices
- **Senaryo:** Filtre → **Nasıl kullanılır:** Önce from:notifications@github.com aramasını deneyin, sonra taşıma kuralını ekleyin.
- **Senaryo:** Liste → **Nasıl kullanılır:** Konu satırını kısaltırken proje adını görünür bırakın.
- **Senaryo:** MCP → **Nasıl kullanılır:** Tek bir deneme iletisini paylaşın ve ajanın erişebildiği listeyi kontrol edin.

## Alternatifler
- **Thunderbird** — birden çok masaüstü işletim sistemi için.
- **Apple Mail** — macOS ile gelen istemciyi tercih ediyorsanız.

## Karar özeti
- ✅ **Kullan:** Mac’te yoğun bildirim trafiğini klavye ve kurallarla yönetiyorsan.
- ❌ **Kullanma:** Postanın yerel veritabanında tutulmasına izin verilmiyorsa.
