# git-mq — Paralel Git çalışmalarını test ederek ana dala sırayla alır

**Repo:** https://github.com/stefanpenner/git-mq · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Farklı çalışma ağaçlarındaki commit’ler ortak kuyruğa girer. git-mq değişiklikleri sınar, başarısız olanları ayırır ve geçenleri ana dala gönderir.

## Kullanım alanları
- Birden fazla kodlama ajanının işini birleştirmek.
- Derlemeleri uzak işçilere dağıtmak.

## Avantajlar
- Yerel kuyruk için GitHub gerekmez.
- Paylaşılan derleme önbelleği tekrarları azaltabilir.

## Dezavantajlar
- Doğrudan gönderimleri engelleyen kanca ekibin iş akışını değiştirir.
- Uzak işçiler ve Firecracker yalıtımı ayrı altyapı ister.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **159** · Fork: **7** · Açık issue/PR: **1** · Son commit: [2026-12-27](https://github.com/stefanpenner/git-mq/commit/18e878bf480be46053a33203630eda9a5c47fb5c) · Son sürüm: yok · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/stefanpenner/git-mq)
- Değerlendirme (2026-12-28): Geliştirme sürüyor. Tekrarlanabilir kurulum için commit sabitleyin.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Deneme deposunda bilerek başarısız bir testle kuyruğun davranışını gözleyin.
- **Senaryo:** Otomasyon → **Nasıl kullanılır:** `git mq submit --wait` ile sonucu bekleyin ve çıkış kodunu denetleyin.

## Alternatifler
- **GitHub Merge Queue** — GitHub içinde yönetilen kuyruk için.
- **Bors** — inceleme onayına bağlı birleştirme için.

## Karar özeti
- ✅ **Kullan:** Paralel çalışma ağaçlarını yerelde tek sırada sınamak istiyorsanız.
- ❌ **Kullanma:** Kuyruk altyapısını tamamen barındırma sağlayıcısına bırakacaksanız.
