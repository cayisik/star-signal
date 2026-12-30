# freemux — Kodlama ajanlarını tek terminalden yöneten Rust aracı

**Repo:** https://github.com/adam0307a/freemux · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
freemux, bir kodlama ajanının başka ajanlara iş vermesini ve cevabı geri almasını sağlayan `fmx` komutudur. Claude Code ile Codex gibi 10 komut satırı aracını tanır. Rust ile yazılmış yaklaşık 12 MB'lık tek programdır. Verilen iş varsayılan olarak dosyaları yalnız okuyabilir.

## Kullanım alanları
- Kodu ikinci ajana inceletmek.
- Zor soruda birkaç modelin görüşünü almak.
- Ayrı çalışma klasöründe değişiklik yaptırmak.
- Terminaldeki işi başka ajana devretmek.

## Avantajlar
- **Güvenli başlangıç:** görevler varsayılan olarak salt okunur açılıyor.
- **Değişiklikler ayrılabilir:** `--worktree` ana klasöre dokunmadan ayrı Git kopyası kullanıyor.
- **Devralma kolay:** Ctrl+G ile ajanın oturumuna geçilebiliyor.
- **İndirme denetleniyor:** kurulum betiği dosyanın SHA256 özetini doğruluyor.

## Dezavantajlar
- **Her ajan ayrı kota harcar:** aynı soruyu birkaçına sormak maliyeti artırır.
- **Hesap ve araçlar hazır gelmez:** kullanacağın her komut satırı aracı kurulu ve giriş yapılmış olmalı.
- **Salt okunur gizli demek değildir:** görev verilen ajan dosya içeriğini kendi sağlayıcısına gönderebilir.
- **Ayrı klasör tam yalıtım değildir:** worktree Git değişikliğini ayırır, komutları sandbox içine almaz.
- **Sürüm erken:** v0.5.3'te seçenekler değişebilir; aracı güncelleyince akışını sına.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **198** · Fork: **24** · Açık issue/PR: **2** · Son commit: [2026-12-22](https://github.com/adam0307a/freemux/commit/052d3e828b029d9cab24a15405c3771227b9127d) · Son sürüm: [v0.5.3](https://github.com/adam0307a/freemux/releases/tag/v0.5.3) (2026-12-22) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/adam0307a/freemux)
- Değerlendirme (2026-12-30): **etkin** — son değişiklik 22 Aralık 2026'da. Açık kayıtlar yalnız bağımlılık güncellemesi. Belgeler incelendi, ajan devri yapılmadı.

## Best practices
- **Senaryo:** İkinci görüş → **Nasıl kullanılır:** Kısa bir diff ve kabul ölçütüyle salt okunur inceleme iste.
- **Senaryo:** Kod değişikliği → **Nasıl kullanılır:** `--worktree` kullan, testten sonra farkı elle birleştir.
- **Senaryo:** Çok ajan → **Nasıl kullanılır:** Önce iki ajanla başla ve kota kullanımını karşılaştır.

## Alternatifler
- **tmux** — Birkaç terminali kendin yönetmek yeterliyse.
- **Claude Code alt ajanları** — Bütün iş aynı araç içinde kalacaksa.
- **Orca** — Ajan ve worktree yönetimi için görsel uygulama istiyorsan.

## Karar özeti
- ✅ **Kullan:** Kurulu birden fazla kodlama ajanın var ve küçük, denetlenen işler paslamak istiyorsan.
- ❌ **Kullanma:** Tek ajan yetiyorsa veya kodun ikinci bir sağlayıcıya gitmemesi gerekiyorsa.
