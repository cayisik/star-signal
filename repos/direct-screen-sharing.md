# direct-screen-sharing — İki Mac arasında Thunderbolt üzerinden ekran paylaşımı

**Repo:** https://github.com/jaytel0/direct-screen-sharing · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?
İkinci Mac’in masaüstünü ana Mac’te Mission Control içinde 5K bir alan olarak açar. Aynı klavye ve fareyle iki bilgisayar arasında geçiş yapabilirsiniz.

## Kullanım alanları
- Mac mini’yi dizüstünden yönetmek.
- İki test makinesinde aynı arayüzü karşılaştırmak.

## Avantajlar
- Dock simgesiyle de geçiş yapılabilir.
- Oturum açıldığında yeniden bağlanır.

## Dezavantajlar
- Apple Silicon ve macOS 14 veya üstü gerekir.
- Kablo doğrudan iki Mac’e takılmalı. Monitör veya hub üzerinden bağlantı desteklenmiyor.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **141** · Fork: **8** · Açık issue/PR: **6** · Son commit: [2026-12-14](https://github.com/jaytel0/direct-screen-sharing/commit/c389a715ee5080c5fea7f0ef6640400330823426) · Son sürüm: [v0.7.0](https://github.com/jaytel0/direct-screen-sharing/releases/tag/v0.7.0) (2026-12-14) · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/jaytel0/direct-screen-sharing)
- Değerlendirme (2026-12-28): Yakın tarihli 0.7 sürümü var. Pano davranışıyla ilgili açık bildirim bulunuyor.

## Best practices
- **Senaryo:** Eşleştirme → **Nasıl kullanılır:** Ekranın bağlı olduğu cihazı Main Mac seçin ve diğerinde Pair & Allow ile onaylayın.
- **Senaryo:** Kabul testi → **Nasıl kullanılır:** Oturumu yeniden açıp bağlantıyı ve iki yönde metin kopyalamayı sınayın.

## Alternatifler
- **macOS Ekran Paylaşımı** — ağ üzerinden erişim.
- **Universal Control** — ayrı ekranlarda ortak klavye ve fare.

## Karar özeti
- ✅ **Kullan:** Yan yana duran iki uyumlu Mac’i tek ekrandan yönetiyorsan.
- ❌ **Kullanma:** İnternet üzerinden erişim veya Intel Mac desteği gerekiyorsa.
