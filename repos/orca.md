# orca — birden fazla kodlama ajanını paralel çalıştırıp yönetmeye yarayan açık kaynak ajan IDE'si

**Repo:** https://github.com/stablyai/orca · **Dil:** TypeScript (yanında Rust, Swift, Kotlin) · **Lisans:** MIT

## Ne işe yarar?
Orca, kendi aboneliklerinle kullandığın CLI kodlama ajanlarını (Claude Code, Codex, OpenCode, Grok, Cursor ve daha fazlası) aynı arayüzden başlatıp yönetmeni sağlayan bir masaüstü uygulaması. Her ajanı ayrı bir git worktree'sinde izole çalıştırır; diff inceleme, tarayıcı, terminal ve görev listesi aynı pencerede durur. Kendi modelini sunmaz: ajanları ve faturalarını sen getirirsin. Desktop (macOS/Windows/Linux), mobil (iOS/Android), uzak SSH/VM runtime ve bir CLI içerir.

## Kullanım alanları
- Aynı repoda birden çok ajanı paralel worktree'lerde çalıştırma
- Ajan çıktısını diff üzerinde satır satır inceleyip notu doğrudan ajana geri gönderme
- Slack, Linear veya GitHub'dan bot çağırarak bug düzeltme → test edilmiş PR
- Uzun süren işleri SSH host veya VM'de sürdürme, laptop kapalıyken devam etme
- Telefondan bildirim alıp ajan sana ihtiyaç duyduğunda cevap verme
- Zamanlanmış otomasyonlar: gece dependency bump, haftalık triage, flaky test taraması

## Avantajlar
- MIT lisanslı ve ücretsiz; herhangi bir CLI ajanıyla çalışır, model vendor'ına kilitlemez
- Tüm masaüstü platformları + mobil uygulama; tek çatı altında geniş kapsam
- Worktree izolasyonu, orchestration, kod inceleme, botlar ve CLI tek üründe
- Uzak runtime, SSH ve bulut VM desteğiyle esnek çalışma
- Çok hızlı gelişiyor: neredeyse günlük sürüm, 162 bin+ yıldız, 10 bin+ fork
- Arayüzden her şey CLI'dan da yapılabiliyor; plugin ekosistemi var

## Dezavantajlar
- Genç ve çok hızlı değişen proje (Mart 2026): sık davranış/arayüz değişikliği, kırılganlık riski
- 11.500'ü aşkın açık issue; destek ve temizlik büyümeye yetişmeyebilir
- Asıl maliyet ajan abonelikleri/API anahtarları; Orca bunları sağlamaz
- Mobil ve uzak bağlantılar Orca relay'inden geçebilir; her şey kendi altyapında kalmaz
- Masaüstü uygulama ağırlıklı: saf terminal akışına göre daha fazla kurulum ve ayar
- Dokümantasyon hızlı değişimi yakalamakta zorlanabilir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **202.953** · Fork: **13.161** · Açık issue/PR: **15.352** · Son commit: **2026-12-22** · Son sürüm: **v1.4.318** (2026-12-22) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-22'de (2026-12-22), aynı gün v1.4.318 sürümü yayınlandı; 202.953 yıldızlı repo günde birden çok sürüm çıkarıyor ve 15.352 açık issue/PR birikmiş durumda.

## Best practices
- **Senaryo:** Tek repoda 3-4 bağımsız görev → her görevi ayrı worktree'ye ver; aynı dosyaya dokunacaklarsa tek koordinatör ajanda topla.
- **Senaryo:** Büyük ve bölünebilir iş → orchestration ile koordinatör ajana ver; işi işçilere dağıtsın, sonuçları tek yerde toplasın.
- **Senaryo:** Kod incelemesi → diff'e satır notu bırak ve notu ajana gönder; commit/PR metnini diff'ten ürettir.
- **Senaryo:** Uzun süren işler → remote SSH/VM'de çalıştır, laptop kapalıyken sürsün; telefondan kontrol et.
- **Senaryo:** Tekrarlayan bakım → bot schedule/trigger kur (PR açılınca, check fail olunca); botun `SOUL.md` ve `MEMORY.md` dosyalarını düzenle.

## Alternatifler
- **Conductor** — sadece macOS, kapalı kaynak ve yeni kullanıcıya kapalı; tek Mac'te odaklı bir döngü istiyorsan (artık önerilmez).
- **Emdash** — açık kaynak ama yalnızca düzeltme alıyor; daha az değişen, stabil bir araç istiyorsan.
- **Superset** — ticari ajan workspace'i; ekip yönetimi ve fatura düzeni önemliyse.
- **Cursor / VS Code + worktree eklentisi** — tanıdık editör ve tam kontrol istiyorsan.
- **Saf terminal: git worktree + tmux/zellij** — en az bağımlılık, ücretsiz ve UI istemiyorsan.

## Karar özeti
- ✅ **Kullan:** Birden çok CLI ajanını paralel yönetmek, inceleme + bot + worktree'yi tek yerde toplamak, MIT ve çok platformlu bir çözüm istiyorsan; uzaktan/telefondan kontrol gerekiyorsa.
- ❌ **Kullanma:** Tek ajanla sıradan iş yapıyorsan, kararlı uzun vadeli bir arayüz/API istiyorsan, tüm trafiğin kendi altyapında kalması şartsa veya modeli lokalde çalıştırmak istiyorsan.
