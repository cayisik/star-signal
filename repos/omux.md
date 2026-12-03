# omux — Mac'te Claude Code ve Codex oturumlarını filo halinde yöneten yerel terminal

**Repo:** https://github.com/onurozcan/omux · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?

omux, birden çok Claude Code / Codex oturumunu tek pencerede toplayan, SwiftUI + SwiftTerm ile yazılmış yerel bir macOS uygulaması. Her proje bir kutucuk, her oturum kendi terminali; uygulama hangisinin çalıştığını, hangisinin senden bir şey beklediğini gösteriyor ve izinleri yan panelden onaylamanı sağlıyor. Asıl ayrıştığı yer paralel çalışma: oturum başına ayrı git worktree + dal, yanında PR durumu, diff incelemesi ve satıra not bırakıp ajanı tek mesajla düzeltme. Konuşmalar yeniden başlatmada korunuyor; projeler ssh ile başka bir makinede de koşabiliyor.

## Kullanım alanları

- Aynı anda 4–8 ajan oturumunu farklı projelerde paralel yürütüp aralarında geçiş yapmadan durum izlemek
- Her ajana ayrı worktree/dal vererek çakışmadan paralel iş yürütmek, PR check'lerini, çakışmaları ve review'ları yanında görmek
- Diff'i okuyup satır satır not bırakmak, dosyaları "görüldü" işaretlemek ve notları ajana tek mesaj olarak göndermek
- Yerel sunucu (localhost:3000) çıktısını oturumun tarayıcı panelinde açmak, sayfadan öğe seçip HTML/CSS/ekran görüntüsünü prompt'a aktarmak
- Uzun süren işleri ssh'taki bir geliştirme makinesine taşımak (Mac uyusa/kapansa da sürsün)
- Haftalık kullanımı görmek ve paylaşmak: Statistics (⇧⌘Y) ve Home ekranı; token/commit/session grafiğini 1600×900 kart olarak dışa aktarmak
- `omux` CLI ile bir oturumun başka oturumları listelemesi, ekranını okuması, kendi alt oturumlarını başlatması

## Avantajlar

- **Electron değil:** SwiftUI + SwiftTerm; yerel pencere, hızlı açılış, animasyon/gecikme yok. 2 Kasım'daki ilk analizden bu yana 7 → **191 yıldız**, 41 fork, 18 katkıcı; repo gerçekten kullanılıyor
- Durum bilgisi ekran kazımakla değil, Claude Code'un terminale yazdığı yapısal OSC 7501 çıkış koduyla okunuyor; hook kurulumu gerektirmiyor ve olay tabanlı
- Worktree + dal + PR + diff + satır notu tek akışta: paralel ajanların en büyük sorunu (aynı dosyaya dokunma, ne değiştiğini bilmeme) doğrudan çözülmüş. 0.12.7 ile çakışan PR'lar "Ask Session to Resolve Conflicts" olarak ajana devredilebiliyor
- Oturum başına tarayıcı paneli, dosya düzenleyici (⌘S), Quick Look önizlemesi, alt ajan (subagent) transkripti — bağlam ajanla aynı pencerede
- **Raporlama ve paylaşım:** Statistics sayfası (24 saat / 7 gün / 30 gün / ay) token, commit ve aktif süreyi gösteriyor; Share kart ya da rapor üretiyor, proje adı–oturum başlığı–commit mesajı gizleme anahtarlarıyla
- **Klavye ve erişilebilirlik ciddiye alınmış:** ⌘D / ⇧⌘D pane, ⌥⌘+ok ile pane gezinme, ⌘F scrollback arama, ⌘K hızlı geçiş; renk körü dostu Okabe–Ito durum paleti, sistem temasına uyum, Vesper dahil temalar
- Telemetri yok; imzalı + notarized (Gatekeeper "Notarized Developer ID" ile kabul ediyor), Sparkle ile otomatik güncelleme
- Olgun süreç: 47 test dosyası, `swift test`, üç GitHub Actions iş akışı (macOS, Linux, host), 18 katkıcı, PR bazlı katkı (0.12.7 maddelerinin çoğu dış katkıcı PR'ı: #72–#89)

## Dezavantajlar

- **Apple Silicon + macOS 14+ zorunlu:** binary yalnız `arm64`. Evrensel sürüm talebi (#10) **27 Kasım'da kapatıldı** — "Intel'den talep yok, ileride ayrı bir `build.sh` değişikliği olarak dönebilir". Yani Intel desteği yol haritasında değil; Windows/Linux istemci de yok (uzak makine *host*'u Linux'ta çalışıyor, istemci değil)
- **"Küçük indirme" iddiası göreli:** zip **35,2 MB**, dmg **37,0 MB**, kurulu uygulama **53 MB** (ana binary 22 MB + 13 MB'lık iki Linux host arşivi). Rakip Electron uygulamalarından küçük ama "5 MB terminal" beklentisiyle inen için sürpriz
- **Çok genç ve hızlı:** 27 Ekim 2026'da açıldı, 32 günde 334 commit ve 25 sürüm (bugün v0.12.7). Arayüz kavramları sürümden sürüme değişiyor; `workspace.json` biçimi hâlâ oynayabilir
- **Güvenlik hatası sınıfı tekrar ediyor:** 0.12.6 ajanın okuduğu metnin sayfada öğeye dönüşüp tıklanmasını (#73) kapatmıştı; 0.12.7 iki aynı sınıf açık daha kapattı — tüm oturumların tek `omux` token'ını paylaşması (bir oturum kardeşine `OMUX_TAB_ID` ile yazabiliyordu, #83) ve Changes notlarının ajan kapalıyken shell'de `$(…)` çalıştırması (#76). MCP sunucusu ekleme artık kendi penceresinde onay istiyor. Ajan çıktısını çalıştıran bir araçta bu sınıf hatanın 0.x boyunca tekrar etmesi normal; üretimde sürüm takibi şart
- **Dış CLI'ların belgelenmemiş biçimlerine bağlı:** Claude Code transkriptleri (`~/.claude/projects`, `CLAUDE_CONFIG_DIR`), Codex thread'leri (Codex 0.165.0+), kota göstergesi Anthropic'in **belgelenmemiş** `/api/oauth/usage` ucuna ve Keychain'den okunan logine dayanıyor. Sağlayıcı biçimi değişirse transcript/istatistik kırılır
- **Tek kişiye bağlı:** 334 commit'in 237'si (%71) sahibinde; 18 katkıcının çoğu tek PR. Kurumsal destek, SLA veya yol haritası taahhüdü yok. İsim çakışması da var: `Happenmass/omux` (TypeScript, tmux üstünde orkestrasyon) tamamen başka bir proje
- Kurulum yalnız DMG (veya kaynaktan `./build.sh`): `brew install --cask omux` yok. Açık hata #87: pane'i × ile kapatmak oturumu ekranda ve çalışır bırakıyor
- Worktree'ler dosyayı ayırıyor ama portu ayırmıyor; iki oturumun sunucusu aynı portta çakışabiliyor

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **194** · Fork: **42** · Açık issue/PR: **5** · Son push: 2026-11-29 · Son sürüm: **v0.12.7** (2026-11-29)

- Son commit: **29 Kasım 2026** (bugün) · Yıldız: **191** · Fork: 41 · Açık issue: 1 (#87) · Açık PR: 1 (#90) · Son sürüm: **v0.12.7** (29 Kasım 2026)
- Hacim: 334 commit, 25 sürüm, 47 test dosyası, 18 katkıcı, son 8 günde 68 commit ve 18 PR birleşti
- Değerlendirme: **Çok aktif, üretim öncesi olgunlukta.** Haftada bir sürüm, sorunlar issue yerine çoğunlukla PR ile çözülüyor; dış katkı payı artıyor. Hız aynı zamanda kırılma riski: her sürümde davranış değişikliği var. Değerlendirme kod, CHANGELOG, CI/test dosyaları ve bugün indirilip imzası doğrulanan 0.12.7 paketine dayanıyor; uzun süreli kullanım testi yapılmadı.

## Best practices

- **Deneme:** DMG'yi indir (signed + notarized, uyarı çıkmaz); ilk gün kritik repolarda değil, tek bir yan projede 4–5 paralel oturumla dene. `./build.sh` kaynaktan derlemede `/Applications/omux.app`'in üzerine yazıyor — deneysel dal için `./build.sh --beta`.
- **Paralel iş:** Her oturumu ⌥⌘T ile worktree modunda aç, proje başına kurulum komutunu (`cp "$OMUX_REPO/.env" . && npm install`) bir kez tanımla. Port çakışması için oturum başına farklı port kuralı koy (ör. `.env`'de `PORT=$((3000 + RANDOM % 100))`).
- **İzin yönetimi:** Varsayılan izin akışını koru; `--dangerously-skip-permissions` / "Skip permission prompts" yalnız tek kullanımlık, ağ erişimi olmayan klasörlerde. **0.12.7+ sürümde kal** — CLI token'ı artık oturum başına.
- **Ajan-ajan kontrolü:** `omux` CLI güçlü ama zincirleme hata üretir; "Give sessions the omux command" ayarını ekipte kapalı tutmak savunulabilir. Ajanın okuduğu içerikten tetiklenen eylem riski için MCP sunucusu ekleme onayını açık bırak.
- **Paylaşım:** Statistics/Home Share çıktısı almadan önce gizleme anahtarlarını kontrol et (proje adı, oturum başlığı, commit mesajı); Home kartında proje adları varsayılan olarak gizli, Statistics'ta seçim senin.
- **Uzak makine:** ssh projesi kurarken önce `Test` düğmesiyle bağlantı, sistem ve klasörü doğrula; uzak projelerde worktree ve omux'tan PR açma yok.
- **Güncelleme disiplini:** CHANGELOG'u okumadan otomatik güncellemeye bırakma; 0.x döneminde davranış değişiklikleri sık. Her sürümde bir güvenlik düzeltmesi çıkıyor — kritik iş sürerken güncellemeyi ertele, boşlukta güncelle.

## Alternatifler

- **Muxy** (muxy-app/muxy, ~2,4B yıldız) — hafif terminal multiplexer'ı; omux 0.12.7'de ondan proje ve ayar taşıyan bir geçiş aracı ekledi, yani denemek tek yönlü değil. Daha olgun ama worktree/PR/diff akışı yok.
- **cmux** — Aynı işi daha olgun, çoklu terminal/ajan sekmesi yaklaşımıyla yapıyorsan ve worktree/PR entegrasyonu şart değilse.
- **tmux + git worktree betikleri** — Kendi düzenini kurmuş, arayüz yerine terminalde kalmak isteyenler için; ücretsiz ve taşınabilir, ama durum takibi ve diff incelemesini elle kurarsın.
- **Claude Code'un VS Code uzantısı** — Bir-iki oturum, kodun yanında yeterliyse; filo yönetimi, worktree ve tarayıcı paneli yok.
- **Orca / Herdr / Rex** — Aynı problemi çözen diğer yeni araçlar; macOS'a özgü yerel arayüz yerine farklı ergonomi arıyorsan.
- **Claude Code'un kendi terminal akışı** — Tek oturumla çalışıyorsan ek uygulama gereksiz.

## Karar özeti

- ✅ **Kullan:** macOS 14+ Apple Silicon'da, birden fazla Claude Code/Codex oturumunu paralel yürütüyorsan; worktree izolasyonu, PR/diff incelemesi, tek pencerede durum takibi ve haftalık kullanım raporu sana gerçek zaman kazandırıyorsa. 0.12.7 veya üstünde kal.
- ❌ **Kullanma:** Intel Mac veya Windows/Linux istemcisinde çalışman gerekiyorsa (evrensel sürüm kapandı), kurumsal destek/SLA ya da uzun vadeli kararlılık sözleşmesi arıyorsan, ajanın okuduğu içerikten tetiklenen eylem riskini taşıyamayacağın bir üretim ortamındaysan, veya tek oturumla rahat ediyorsan.
