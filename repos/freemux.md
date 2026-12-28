# freemux — Kodlama ajanlarını tek terminalden yöneten Rust aracı

**Repo:** https://github.com/adam0307a/freemux · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
freemux, Codex ve Claude Code gibi komut satırı araçlarına görev dağıtır. Bir ajanın incelemesini diğerine aktarabilir veya aynı soruya paralel yanıtlar alabilirsiniz.

## Kullanım alanları
- Bir hataya iki bağımsız teşhis almak.
- IDE sohbetini terminalde sürdürmek.
- Bir değişikliği ayrı Git çalışma dizininde denemek.

## Avantajlar
- Terminal arayüzü MCP kurmadan çalışır.
- Görevler varsayılan olarak salt okunurdur.
- Yerel oturum geçmişini okumak model çağrısı gerektirmez.

## Dezavantajlar
- Her aracın kendi kurulum ve erişim gereksinimleri vardır.
- Paralel çağrılar birden fazla kotayı tüketebilir.
- Geçmişi başka sağlayıcıya aktarmak özel kodu paylaşabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **197** · Fork: **24** · Açık issue/PR: **0** · Son commit: [2026-12-22](https://github.com/adam0307a/freemux/commit/052d3e828b029d9cab24a15405c3771227b9127d) · Son sürüm: [v0.5.3](https://github.com/adam0307a/freemux/releases/tag/v0.5.3) (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/adam0307a/freemux)
- Değerlendirme (2026-12-28): Aktif. Sürüm paketleri yayımlanıyor.

## Best practices
- **Senaryo:** İnceleme → **Nasıl kullanılır:** İki ajana aynı değişikliği gösterip bulguları testlerle karşılaştırın.
- **Senaryo:** Düzeltme → **Nasıl kullanılır:** `--worktree` ile çalışıp birleştirmeden önce farkı okuyun.
- **Senaryo:** Devir → **Nasıl kullanılır:** Ctrl+G ile oturumu seçip aktarılacak içeriği gözden geçirin.

## Alternatifler
- **Codex CLI** — tek ajanla çalışmak için.
- **tmux** — terminalleri elle yönetmek için.
- **Aider** — Git odaklı etkileşimli düzenleme için.

## Karar özeti
- ✅ **Kullan:** Farklı kodlama araçları arasında iş devrediyorsan.
- ❌ **Kullanma:** Tek bir sağlayıcıyla basit bir sohbet yeterliyse.
