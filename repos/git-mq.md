# git-mq — Paralel Git çalışmalarını test ederek ana dala sırayla alır

**Repo:** https://github.com/stefanpenner/git-mq · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
git-mq, değişiklikleri ana dala sırayla ve test ederek alan yerel birleştirme kuyruğudur. Bir geliştirici veya ajan işi `git mq submit` ile gönderir. Kuyruk değişikliği güncel ana dalla dener; test geçerse birleştirir. GitHub'daki birleştirme kuyruğunun benzerini kendi bilgisayarında çalıştırır.

## Kullanım alanları
- Birkaç ajanın değişikliğini sırayla birleştirmek.
- Ana dala doğrudan göndermeyi engellemek.
- Testleri birleşmiş sonuç üzerinde çalıştırmak.
- Yerel Git deposunda kuyruk denemek.

## Avantajlar
- **Ana dalı korur:** test, değişiklik güncel dalla birleşmişken yapılıyor.
- **Hızlı deneme:** `git mq init` ve `hook install` ile başlanıyor.
- **Bekleme seçeneği var:** `submit --wait` sonucu ajana geri veriyor.
- **Kuyruk görülebilir:** `git mq ui` işleri ekranda gösteriyor.

## Dezavantajlar
- **Testler varsayılan olarak yalıtılmaz:** gönderilen kod bilgisayarında senin yetkilerinle çalışır.
- **GitHub bağlantısı tamamlanmamış:** ekip deposunda hazır çözüm sayma.
- **Yerel engel aşılabilir:** hook sunucudaki dal koruması yerine geçmez.
- **Tek makineye bağlı:** bilgisayar kapanırsa kuyruk da ilerlemez.
- **İlk sürüm:** v0.1.0'da veri ve komutlar değişebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **163** · Fork: **7** · Açık issue/PR: **1** · Son commit: [2026-12-29](https://github.com/stefanpenner/git-mq/commit/f0096a68a2bc5f470a73af02ed179961ff7fcf5b) · Son sürüm: [v0.1.0](https://github.com/stefanpenner/git-mq/releases/tag/v0.1.0) (2026-12-29) · Son push: 2026-12-29 · Arşiv: hayır · [GitHub](https://github.com/stefanpenner/git-mq)
- Değerlendirme (2026-12-30): **etkin** — v0.1.0 yayımlanmış, son değişiklik 29 Aralık 2026'da. Belgeler incelendi, depo üzerinde kuyruk çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Yedekli küçük bir depoda biri başarılı, biri test bozan iki değişiklik gönder.
- **Senaryo:** Ajan akışı → **Nasıl kullanılır:** Ajanı ana dala göndermek yerine `submit --wait` kullanacak şekilde yönlendir.
- **Senaryo:** Yabancı kod → **Nasıl kullanılır:** Firecracker gibi ayrı ortam kurmadan testi çalıştırma.

## Alternatifler
- **GitHub Merge Queue** — Ekip GitHub kullanıyor ve planı destekliyorsa.
- **Mergify** — Bulutta kural ve kuyruk yönetimi istiyorsan.
- **bors-ng** — Kendi sunucunda sınanmış birleştirme yaklaşımını inceleyeceksen.

## Karar özeti
- ✅ **Kullan:** Kendi makinende birkaç güvenilir ajanın değişikliğini testten geçirerek birleştiriyorsan.
- ❌ **Kullanma:** Dışarıdan gelen kodu yalıtımsız çalıştıracak veya hazır GitHub ekibi kuyruğu bekleyeceksen.
