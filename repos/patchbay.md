# Patchbay — Claude Code, Codex ve OpenCode oturumlarını canlı gösteren yerel panel

**Repo:** https://github.com/ktataa/patchbay · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Patchbay son 24 saatin oturumlarını proje klasörüne göre gruplar. Bir isteğin hangi alt ajanları başlattığını, hangi komutların çalıştığını ve nerede onay beklendiğini gösterir.

## Kullanım alanları
- Yanıt bekleyen oturumları bulmak.
- Uzun bir isteği animasyon olarak yeniden izlemek.
- Oturumlar arasında tekrarlanan işleri belirlemek.

## Avantajlar
- npm bağımlılığı veya derleme adımı yok.
- Claude Code ve Codex kayıtlarını yerelde okur.
- Onay bekleyen oturumları üste taşır ve sekme başlığında sayar.

## Dezavantajlar
- Node.js 20 veya üzeri gerekir.
- OpenCode V2 için çalışan yerel servis ve PATH üzerinde opencode gerekir.
- Panelden ajan başlatamaz veya durduramazsınız.
- Terminali öne getirme işlevi macOS’ta Claude Code ile sınırlıdır.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **177** · Fork: **15** · Açık issue/PR: **0** · Son commit: [2026-12-21](https://github.com/ktataa/patchbay/commit/5499197105b3c94a4ba1818285ea8a9487a7235e) · Son sürüm: yok · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/ktataa/patchbay)
- Değerlendirme (2026-12-27): aktif, henüz paketlenmiş GitHub sürümü yok.

## Best practices
- **Senaryo:** İlk çalıştırma → **Nasıl kullanılır:** Depo klasöründe npm start çalıştırıp localhost:4317 adresini açın.
- **Senaryo:** Eksik oturum → **Nasıl kullanılır:** opencode service status çıktısında yerel adresi kontrol edin.
- **Senaryo:** Tekrarlanan işler → **Nasıl kullanılır:** İki oturumu yeniden oynatıp aynı dosya aramalarını proje talimatlarına ekleyin.

## Alternatifler
- **tmux** — Birden fazla terminali doğrudan yönetmek için.
- **Langfuse** — Uygulama düzeyinde model çağrılarını ekipçe incelemek için.

## Karar özeti
- ✅ **Kullan:** Aynı bilgisayardaki ajanları ve bekleyen onayları tek ekranda görmek istiyorsan.
- ❌ **Kullanma:** Uzak makinelerdeki ajanlara panelden komut vermen gerekiyorsa.
