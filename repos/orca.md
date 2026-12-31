# orca — birden fazla kodlama ajanını paralel çalıştırıp yönetmeye yarayan açık kaynak ajan IDE'si

**Repo:** https://github.com/stablyai/orca · **Dil:** TypeScript (yanında Rust, Swift, Kotlin) · **Lisans:** MIT

## Ne işe yarar?
Orca, kendi aboneliklerinle kullandığın CLI kodlama ajanlarını (Claude Code, Codex, OpenCode, Grok, Cursor ve daha fazlası) aynı arayüzden başlatıp yönetmeni sağlayan bir masaüstü uygulaması. Her ajanı ayrı bir git worktree'sinde izole çalıştırır; diff inceleme, tarayıcı, terminal ve görev listesi aynı pencerede durur. Kendi modelini sunmaz: ajanları ve faturalarını sen getirirsin. Desktop (macOS/Windows/Linux), mobil (iOS/Android), uzak SSH/VM runtime ve bir CLI içerir.

**Depo yapısı.** [İncelenen sürümde](https://github.com/stablyai/orca/tree/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345) GitHub tarafından listelenen 51424 dosyanın 15 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (43728), `mobile/` (4730) ve `config/` (1104). `src/` altında en sık görülen uzantıların dağılımı 38118 `.ts`, 4779 `.tsx` ve 328 `.json`. Test adlandırmasına uyan 5245 kaynak dosyası arasında [tests/playwright.config.ts](https://github.com/stablyai/orca/blob/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/tests/playwright.config.ts) ve [tests/playwright-is-agent.ts](https://github.com/stablyai/orca/blob/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/tests/playwright-is-agent.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 66 iş akışı tanımı var. [.github/workflows/pr.yml](https://github.com/stablyai/orca/blob/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/.github/workflows/pr.yml) ve [.github/workflows/e2e.yml](https://github.com/stablyai/orca/blob/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/.github/workflows/e2e.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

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

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/stablyai/orca/commits/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/) aynı güne (2026-12-30) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

- [2026-12-30 · e8c9a6b](https://github.com/stablyai/orca/commit/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345) — 1 dosyada 1 satır eklenmiş, 0 satır silinmiş. Değişen dosyalar — `config/unused-file-baseline.txt`.

- [2026-12-30 · 377ba76](https://github.com/stablyai/orca/commit/377ba76854f9c45f64dbd0477b160ec6bf1ed328) — 29 dosyada 1291 satır eklenmiş, 204 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `src/renderer/src/components/editor/save/queue/editor-save-wake.test.ts` ve `src/renderer/src/components/editor/save/queue/editor-save-queue.ts`.

## Best practices
- **Senaryo:** Tek repoda 3-4 bağımsız görev → her görevi ayrı worktree'ye ver; aynı dosyaya dokunacaklarsa tek koordinatör ajanda topla.
- **Senaryo:** Büyük ve bölünebilir iş → orchestration ile koordinatör ajana ver; işi işçilere dağıtsın, sonuçları tek yerde toplasın.
- **Senaryo:** Kod incelemesi → diff'e satır notu bırak ve notu ajana gönder; commit/PR metnini diff'ten ürettir.
- **Senaryo:** Uzun süren işler → remote SSH/VM'de çalıştır, laptop kapalıyken sürsün; telefondan kontrol et.
- **Senaryo:** Tekrarlayan bakım → bot schedule/trigger kur (PR açılınca, check fail olunca); botun `SOUL.md` ve `MEMORY.md` dosyalarını düzenle.

**Uygulama örneği.** İki ajana sırasıyla bir arayüzü değiştirme ve o arayüzü kullanan testi inceleme işi verin. İkinci ajanın hangi commit’i gördüğünü kaydedin. İlk iş tamamlandığında eski sürüm için yazılmış incelemeyi yeni sürümün onayı gibi kullanmayın. Mobil bildirimden dönerken doğru çalışma alanını doğrulayın.

İlgili kaynak — [Casks/orca.rb](https://github.com/stablyai/orca/blob/e8c9a6b6bdaf1ba856ecb6f47db50eb2860d7345/Casks/orca.rb).

## Alternatifler

- **[bento](https://star-signal.winternai.workers.dev/repos/bento/)** — Paralel kodlama ajanlarını ayrı Git çalışma dizinlerinde yöneten geliştirme ortamı.
- **[t3code](https://star-signal.winternai.workers.dev/repos/t3code/)** — Claude Code, Codex ve diğer kodlama ajanlarını her cihazdan yöneten açık kaynak kontrol düzlemi.
- **[freemux](https://star-signal.winternai.workers.dev/repos/freemux/)** — Kodlama ajanlarını tek terminalden yöneten Rust aracı.
- **[herdr](https://star-signal.winternai.workers.dev/repos/herdr/)** — kodlama ajanlarının içinde yaşadığı terminal çalışma ortamı.
- **[infinitary-apps](https://star-signal.winternai.workers.dev/repos/infinitary-apps/)** — Birden çok yapay zekâ ajanını yöneten masaüstü uygulaması.
- **[OpenFactory](https://star-signal.winternai.workers.dev/repos/OpenFactory/)** — Farklı sağlayıcılardaki mevcut kodlama aboneliklerinizi tek terminalde toplayıp ajanlara iş dağıtmak istiyorsanız.
- **[alma](https://star-signal.winternai.workers.dev/repos/alma/)** — herdr'da koşan kod ajanlarını sohbet gibi gösteren ve kendisi de çok sağlayıcılı ajan olan masaüstü + telefon istemcisi (harness — ajan iskeleti).
- **[omux](https://star-signal.winternai.workers.dev/repos/omux/)** — Mac'te Claude Code ve Codex oturumlarını filo halinde yöneten yerel terminal.

## Karar özeti
- ✅ **Kullan:** Birden çok CLI ajanını paralel yönetmek, inceleme + bot + worktree'yi tek yerde toplamak, MIT ve çok platformlu bir çözüm istiyorsan; uzaktan/telefondan kontrol gerekiyorsa.
- ❌ **Kullanma:** Tek ajanla sıradan iş yapıyorsan, kararlı uzun vadeli bir arayüz/API istiyorsan, tüm trafiğin kendi altyapında kalması şartsa veya modeli lokalde çalıştırmak istiyorsan.
