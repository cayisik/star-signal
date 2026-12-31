# cmux — AI kodlama ajanları için Ghostty tabanlı macOS terminali

**Repo:** https://github.com/manaflow-ai/cmux · **Dil:** Swift · **Lisans:** Masaüstü uygulaması GPL-3.0-or-later; `web/` ve belirtilen sunucu servisleri BSL 1.1

## Ne işe yarar?
cmux, Ghostty’nin terminal render motorunu kullanan yerel macOS terminal uygulamasıdır. Dikey sekmeler, bölünmüş paneller, ajan bildirimleri ve gömülü tarayıcıyı tek çalışma alanında birleştirir; CLI ve socket API ile panelleri/çalışma alanlarını otomatikleştirebilir. Claude Code, Codex ve terminalde çalışan diğer ajanları yönetmeye yarar; ajanları kendi başına çalıştıran bir model veya orkestrasyon servisi değildir.

**Kurulum notu.** [package.json](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `@opentui/core`, `prosemirror-commands`, `prosemirror-model`, `prosemirror-state` ve `prosemirror-view` yer alıyor.

**Depo yapısı.** [İncelenen sürümde](https://github.com/manaflow-ai/cmux/tree/80801f653fd928f7f154e7702548d808d4c270b8) GitHub tarafından listelenen 23500 dosyanın 58 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `Packages/` (9654), `Sources/` (2781) ve `web/` (2618). `Packages/` altında en sık görülen uzantıların dağılımı 9419 `.swift`, 49 `.md` ve 41 `.png`. Test adlandırmasına uyan 5019 kaynak dosyası arasında [tests/cmux.py](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/tests/cmux.py) ve [tests_v2/cmux.py](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/tests_v2/cmux.py) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 260 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/.github/workflows/ci.yml) ve [.github/workflows/cla.yml](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/.github/workflows/cla.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

## Kullanım alanları
- Birden çok Claude Code/Codex/OpenCode oturumunu yan yana yönetmek
- Ajan tamamlandı/bekliyor bildirimlerini panellerde görmek
- Terminal yanında yerleşik tarayıcıda web uygulamasını test etmek
- CLI/socket API ile workspace, split ve komutları betiklemek
- SSH üzerinden uzak makine ve tmux oturumlarına bağlanmak

## Avantajlar
- Swift/AppKit yerel macOS uygulaması; Ghostty yapılandırması, tema ve fontlarını kullanabiliyor
- Dikey sekmelerde git branch, PR, çalışma dizini ve bildirim bilgileri gösteriliyor
- Terminal bildirim protokolü ve ajan hook’ları farklı kodlama ajanlarıyla çalışabiliyor
- CLI, socket ve gömülü tarayıcı otomasyonu ileri düzey iş akışlarına açık
- Oturum düzeni, çalışma dizini ve tarayıcı geçmişi geri yüklenebiliyor; yerel tmux entegrasyonu canlı süreçleri sürdürmeye yardımcı oluyor

## Dezavantajlar
- **macOS odaklı/yalnızca macOS:** Windows ve Linux masaüstü alternatifi değil; iOS uygulaması README’de beta olarak belirtiliyor
- Geniş ve hızlı değişen özellik seti; GitHub’da **3.741 açık issue** var. Bu sayı doğrudan aynı sayıda hata demek değildir, ancak issue kuyruğu ve sürüm olgunluğu için dikkate değer
- Socket/CLI API’si komut gönderme, terminal içeriği okuma ve tarayıcı etkileşimi sağlayabiliyor; erişimi verilen ajanları ve otomasyonları güvenilir kabul etmek gerekir
- Uygulama ile sunucu bileşenlerinin lisansları farklı: uygulama GPL-3.0-or-later, belirtilen `web/`/sunucu kodları BSL 1.1; BSL kapsamındaki üretim kullanımı/self-hosting lisans şartlarına tabi
- Sadece terminal isteyen kullanıcılar için tmux/WezTerm/Ghostty’ye kıyasla daha fazla arayüz ve ayar getiriyor

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **29.272** · Fork: **2.776** · Açık issue/PR: **16.154** · Son commit: **2026-12-21** · Son sürüm: **v0.65.2.2** (2026-10-27) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-21 ve son push 2026-12-22; ancak son sürüm 2026-10-27'de kalmış ve 16.154 açık issue/PR birikmiş.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/manaflow-ai/cmux/commits/80801f653fd928f7f154e7702548d808d4c270b8/) 2026-12-25 ile 2026-12-29 arasındaki 5 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-29 · 80801f6](https://github.com/manaflow-ai/cmux/commit/80801f653fd928f7f154e7702548d808d4c270b8) — 3 dosyada 148 satır eklenmiş, 3 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/test_prism_local_dev.py` ve `scripts/dev/prism-local-setup.sh`.

- [2026-12-29 · b2c9669](https://github.com/manaflow-ai/cmux/commit/b2c96693f5f6b2d5adb28aa53e28d05258592bb1) — 3 dosyada 286 satır eklenmiş, 11 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/test_prism_local_dev.py` ve `scripts/dev/prism-local-setup.sh`.

- [2026-12-28 · ead41c8](https://github.com/manaflow-ai/cmux/commit/ead41c8ada3c495039f0eeb94ac85334479074e1) — 2 dosyada 206 satır eklenmiş, 8 satır silinmiş. Değişen dosyalar — `scripts/verify-local.py` ve `tests/test_prism_local_dev.py`.

## Best practices
- **Paralel ajanlar:** Her görev için ayrı workspace aç; sekme adları ve git branch bilgileriyle işleri ayır.
- **Bildirim kurulumu:** `cmux hooks setup` ile ajan hook’larını kur; bildirimlerin doğru panele geldiğini basit bir görevle test et.
- **Tarayıcı otomasyonu:** Gömülü tarayıcıya oturum/cookie aktarırken güvenlik kapsamını gözden geçir; API’yi yalnızca güvendiğin ajan ve otomasyonlara aç.
- **Oturum devamı:** Layout geri yüklemesini canlı proses devamı sanma; uzun ömürlü süreç gerekiyorsa local tmux/SSH tmux akışını kullan.
- **Ürün kullanımı:** Dağıtım veya değiştirilmiş sürüm planında GPL ve BSL kapsamlarını ayrı ayrı incele.

**Uygulama örneği.** Aynı dal adını kullanan iki çalışma alanında farklı dizinlerden komut çalıştırın. Uzun süren işi arka plana alıp bildirim geldiğinde hangi panele döndüğünüzü kontrol edin. Terminal sekmesinde görünen başlık yerine komutun gerçek çalışma dizinini doğrulamak özellikle birden fazla kopyası bulunan projelerde yanlış dosyayı düzenleme riskini azaltır.

İlgili kaynak — [CHANGELOG.md](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/CHANGELOG.md).

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/manaflow-ai/cmux/blob/80801f653fd928f7f154e7702548d808d4c270b8/SECURITY.md).

## Alternatifler

- **[harp](https://star-signal.winternai.workers.dev/repos/harp/)** — Claude Code ve Codex oturumlarını tek kenar çubuğunda izleyen macOS terminali.
- **[omux](https://star-signal.winternai.workers.dev/repos/omux/)** — Mac'te Claude Code ve Codex oturumlarını filo halinde yöneten yerel terminal.
- **[herdr](https://star-signal.winternai.workers.dev/repos/herdr/)** — kodlama ajanlarının içinde yaşadığı terminal çalışma ortamı.
- **[tern](https://star-signal.winternai.workers.dev/repos/tern/)** — Terminal oturumlarını ve proje dosyalarını aynı pencerede tutar.

## Karar özeti
- ✅ **Kullan:** macOS’ta birden fazla AI kodlama ajanını ayrı panellerde çalıştırıyor ve bildirim/CLI otomasyonu istiyorsan.
- ❌ **Kullanma:** Windows/Linux desteği, sade terminal deneyimi veya BSL kapsamındaki sunucu bileşenlerini serbestçe üretimde self-host etme şartın varsa.
