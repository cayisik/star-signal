# Bento — Paralel kodlama ajanlarını ayrı Git çalışma dizinlerinde yöneten geliştirme ortamı

**Repo:** https://github.com/ThreeDotsLabs/bento · **Dil:** Go · **Lisans:** GPL-3.0-only

## Ne işe yarar?
Bento her görev için bir dal ve çalışma dizini açıp ajanı başlatır. Aynı pencerede değişiklikleri inceleyebilir, ajana yorum bırakabilir ve çekme isteği açabilirsiniz.

## Kullanım alanları
- İki bağımsız hatayı eşzamanlı ele almak.
- Onay bekleyen ajanları bulmak.
- Değişiklikleri terminalde test etmek.
- İnceleme yorumlarını ajana iletmek.

## Avantajlar
- Görev değiştirirken değişiklikleri rafa kaldırmak gerekmez.
- Genel görünüm hangi ajanın yanıt beklediğini gösterir.
- Editör ve fark görünümü yan yanadır.
- Bento hesabı gerekmez.

## Dezavantajlar
- Beta aşamasında. Windows sürümü henüz yok.
- Mac’te Apple Silicon ve macOS 12 veya üzeri gerekir.
- Desteklenen bir ajan ayrıca kurulmalıdır.
- Ayrı dizinlerdeki görevler aynı satırları değiştirirse birleştirme çakışabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **155** · Fork: **7** · Açık issue/PR: **21** · Son commit: [2026-12-22](https://github.com/ThreeDotsLabs/bento/commit/df43e102e5c221f3c1b9c97a36e0cd774dba925f) · Son sürüm: [v0.2.5](https://github.com/ThreeDotsLabs/bento/releases/tag/v0.2.5) (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/ThreeDotsLabs/bento)
- Değerlendirme (2026-12-27): aktif beta. Linux’ta Podman ile oturumun korunamadığı bildirilmiş.

## Best practices
- **Senaryo:** Görev dağıtımı → **Nasıl kullanılır:** Her ajana ayrı bir modül ve kabul testi verin.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Fark görünümünde eksik hata durumunu işaretleyip regresyon testi isteyin.
- **Senaryo:** Birleştirme → **Nasıl kullanılır:** İlk dal birleşince ikinci dalı güncelleyerek testleri tekrarlayın.

## Alternatifler
- **Git worktree** — dizinleri terminalden kendiniz yönetmek için.
- **VS Code** — mevcut eklenti düzeninizi korumak için.

## Karar özeti
- ✅ **Kullan:** Linux veya Apple Silicon Mac’te birkaç ajanın değişikliklerini tek ekrandan incelemek istiyorsan.
- ❌ **Kullanma:** Windows ya da Intel Mac desteği gerekiyorsa.
