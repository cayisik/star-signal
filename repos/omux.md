# omux — Mac'te Claude Code ve Codex oturumlarını filo halinde yöneten yerel terminal

**Repo:** https://github.com/onurozcan/omux · **Dil:** Swift · **Lisans:** MIT

## Ne işe yarar?

omux, birden çok Claude Code / Codex oturumunu tek pencerede toplayan, SwiftUI + SwiftTerm ile yazılmış yerel bir macOS uygulaması. Her proje bir kutucuk, her oturum kendi terminali; uygulama hangisinin çalıştığını, hangisinin senden bir şey beklediğini gösteriyor ve izinleri yan panelden onaylamanı sağlıyor. Asıl ayrıştığı yer paralel çalışma: oturum başına ayrı git worktree + dal, yanında PR durumu, diff incelemesi ve satıra not bırakıp ajanı tek mesajla düzeltme. Konuşmalar yeniden başlatmada korunuyor; projeler ssh ile başka bir makinede de koşabiliyor.

## Kullanım alanları

- Aynı anda 4–8 ajan oturumunu farklı projelerde paralel yürütüp aralarında geçiş yapmadan durum izlemek
- Her ajana ayrı worktree/dal vererek çakışmadan paralel iş yürütmek, PR check'lerini ve review'ları yanında görmek
- Diff'i okuyup satır satır not bırakmak ve notları ajana tek mesaj olarak göndermek
- Yerel sunucu (localhost:3000) çıktısını oturumun tarayıcı panelinde açmak, sayfadan öğe seçip HTML/CSS/ekran görüntüsünü prompt'a aktarmak
- Uzun süren işleri ssh'taki bir geliştirme makinesine taşımak (Mac uyusa/kapansa da sürsün)
- `omux` CLI ile bir oturumun başka oturumları listelemesi, ekranını okuması, kendi alt oturumlarını başlatması

## Avantajlar

- **Electron değil:** SwiftUI + SwiftTerm; yerel pencere, hızlı açılış, animasyon/gecikme yok. 2 Kasım'daki ilk analizden bu yana 7 → **183 yıldız**, 38 fork; repo gerçekten kullanılıyor
- Durum bilgisi ekran kazımakla değil, Claude Code'un terminale yazdığı yapısal OSC 7501 çıkış koduyla okunuyor; hook kurulumu gerektirmiyor ve olay tabanlı
- Worktree + dal + PR + diff + satır notu tek akışta: paralel ajanların en büyük sorunu (aynı dosyaya dokunma, ne değiştiğini bilmeme) doğrudan çözülmüş
- Oturum başına tarayıcı paneli, dosya düzenleyici (⌘S), Quick Look önizlemesi, alt ajan (subagent) transkripti — bağlam ajanla aynı pencerede
- Telemetri yok; imzalı + notarized (Gatekeeper "Notarized Developer ID" ile kabul ediyor), Sparkle ile otomatik güncelleme
- Olgun süreç: 41 test dosyası, `swift test`, üç GitHub Actions iş akışı (macOS, Linux, host), 13 katkıcı, PR bazlı katkı

## Dezavantajlar

- **Apple Silicon + macOS 14+ zorunlu:** binary yalnız `arm64`; Intel Mac'ler için evrensel sürüm açık PR/issue (#10) olarak duruyor. Windows/Linux istemci yok
- **"5 MB terminal" iddiası indirmeye yansımıyor:** imzalı zip **34,8 MB**, kurulu uygulama **52 MB** (ana binary 21,8 MB + 26,6 MB uzak makine host arşivleri). RAM/ikili boyutu iddiası, indirme boyutuyla karıştırılıyor
- **Çok genç ve hızlı:** 27 Ekim 2026'da açıldı, 26 günde 24 sürüm (bugün v0.12.6). Arayüz kavramları sürümden sürüme değişiyor (0.12.0'da ray, sekme, turn card'lar geldi); oturum/workspace dosya biçimi hâlâ oynayabilir
- **Gerçek bir güvenlik açığı dün kapandı:** ajanın okuduğu bir metin (web sayfası, README, issue) yanıt üzerinden sayfada gerçek öğeye dönüşüp tıklamayla MCP sunucusu ekleyebiliyor, izin kuralı yazabiliyor veya oturuma komut yazabiliyordu — 0.12.6 (#73) allowlist ile düzeltti. Ajan okuduğu içerikten komut çalıştırabilen bir araç için bu sınıf hata tekrar edebilir
- **Dış CLI'ların özel dosya biçimlerine bağlı:** Claude Code transkriptleri (`~/.claude/projects`) ve Codex thread'leri okunuyor; Codex 0.165.0+ şart. Sağlayıcı biçimi değiştirirse transcript/statistics özellikleri kırılır. Kota göstergesi Anthropic'in **belgelenmemiş** `/api/oauth/usage` ucuna ve Keychain'den okunan logine dayanıyor
- **Tek kişiye bağlı:** 291 commit'in 214'ü sahibinde; kurumsal destek, SLA veya yol haritası taahhüdü yok. Ayrıca isim çakışması var: `Happenmass/omux` (TypeScript, tmux üstünde orkestrasyon) tamamen başka bir proje
- Kurulum yalnız DMG üzerinden: `brew install --cask omux` henüz yok
- Worktree'ler dosyayı ayırıyor ama portu ayırmıyor; iki oturumun sunucusu aynı portta çakışabiliyor

## Repo sağlığı

- Son commit: **22 Kasım 2026** (bugün) · Yıldız: **183** · Fork: 38 · Açık issue: 0 (9 açık PR) · Son sürüm: **v0.12.6** (22 Kasım 2026)
- Değerlendirme: **Çok aktif, üretim öncesi olgunlukta.** 26 günde 291 commit, 24 sürüm, 41 test dosyası ve CI; sorunlar issue yerine PR ile çözülüyor (0 açık issue). Hız aynı zamanda kırılma riski: sürüm notlarında her hafta davranış değişikliği var. Değerlendirme kod, sürüm notları, CI/test dosyaları ve bugün indirilip imzası doğrulanan 0.12.6 paketine dayanıyor; uzun süreli kullanım testi yapılmadı.

## Best practices

- **Deneme:** DMG'yi indir (signed + notarized, uyarı çıkmaz); ilk gün kritik repolarda değil, tek bir yan projede 4–5 paralel oturumla dene. `./build.sh` kaynaktan derlemede `/Applications/omux.app`'in üzerine yazıyor — deneysel dal için `./build.sh --beta` kullan.
- **Paralel iş:** Her oturumu ⌥⌘T ile worktree modunda aç ve proje başına kurulum komutunu (`cp "$OMUX_REPO/.env" . && npm install`) bir kez tanımla. Port çakışması için oturum başına farklı port kuralı koy (ör. `.env`'de `PORT=$((3000 + RANDOM % 100))`).
- **İzin yönetimi:** Varsayılan izin akışını koru; `--dangerously-skip-permissions` / "Skip permission prompts" ayarını yalnız tek kullanımlık, ağ erişimi olmayan klasörlerde aç. Ajan prompt injection'ına karşı 0.12.6+ sürümde kal.
- **Ajan-ajan kontrolü:** `omux` CLI'yı bilinçli kullan — bir oturumun başka oturuma metin yazması güçlü ama zincirleme hata üretir. Ayarlardan "Give sessions the omux command" kapatılabiliyor; ekip makinesinde kapalı tutmak savunulabilir.
- **Uzak makine:** ssh projesi kurarken önce `Test` düğmesiyle bağlantı, sistem ve klasörü doğrula; uzak projelerde worktree ve omux'tan PR açma henüz yok.
- **Güncelleme disiplini:** Sürüm notlarını (CHANGELOG.md) okumadan otomatik güncellemeye bırakma; 0.x döneminde davranış değişiklikleri sık. Kritik iş sürerken güncellemeyi ertele.

## Alternatifler

- **cmux** — Aynı işi daha olgun, çoklu terminal/ajan sekmesi yaklaşımıyla yapıyorsan ve worktree/PR entegrasyonu şart değilse.
- **tmux + git worktree betikleri** — Kendi düzenini kurmuş, arayüz yerine terminalde kalmak isteyenler için; ücretsiz ve taşınabilir, ama durum takibi ve diff incelemesini elle kurarsın.
- **Claude Code'un VS Code uzantısı** — Bir-iki oturum, kodun yanında yeterliyse; filo yönetimi, worktree ve tarayıcı paneli yok.
- **Orca / Herdr / Rex** — Aynı problemi çözen diğer yeni araçlar; macOS'a özgü yerel arayüz yerine farklı ergonomi/özellik dengesi arıyorsan.
- **Claude Code'un kendi terminal akışı** — Tek oturumla çalışıyorsan ek uygulama gereksiz.

## Karar özeti

- ✅ **Kullan:** macOS 14+ Apple Silicon'da, birden fazla Claude Code/Codex oturumunu paralel yürütüyorsan; worktree izolasyonu, PR/diff incelemesi ve tek pencerede durum takibi sana gerçek zaman kazandırıyorsa.
- ❌ **Kullanma:** Intel Mac veya Windows/Linux'ta çalışman gerekiyorsa, kurumsal destek/SLA ya da uzun vadeli kararlılık sözleşmesi arıyorsan, ajanların okuduğu içerikten tetiklenen eylem riskini taşıyamayacağın bir üretim ortamındaysan, veya tek oturumla rahat ediyorsan.
