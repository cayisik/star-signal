# dsh-web — DSH Web GUI'yi görev panosu, cron otomasyonu, ajan takımları ve CDP tarayıcı görünümüyle kurumsallaştıran eklenti ailesi

**Repo:** https://github.com/zhu1090093659/dsh-web · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
DeepSeek Harness'ın web arayüzünü çatallamadan, resmi Cordis bundle/profile mekanizmasıyla üstüne eklenti takan bir monorepo. `@linxin666/dsh-web-all` paketi tek komutla 23 kardeş paketi + 4 uydu repoyu kuruyor: Host tarafında çalışan görev panosu (5 sütun, Cron/tek sefer zamanlama, 1–3 katman alt görev ağacı, GitHub Issues ve telefon eşlemesi), "LiangShen" modu (minimal persona + PTC `run_code` araç çağırma), ajan takımları (Claude Code / Codex / Kimi Code / Antigravity CLI adaptörleriyle), sağ panelde CDP canlı tarayıcı görünümü (16 araç), iOS uygulaması için `/ios/v1` uzaktan erişim köprüsü, SSH/SFTP/web terminal, token-maliyet paneli ve oturum arşivi. Tema (68 skin), evcil hayvan (12) ve ajan presetleri (33) ayrı dağıtım sitesinden (dsh-market.com) geliyor; işlev kodu ile görsel varlıklar bilinçli olarak ayrılmış.

## Kullanım alanları
- **Gece boyu otomasyon:** Cron'a bağlı kartların tarayıcı kapalıyken Host'ta çalışması; "güç koruması" (caffeinate / systemd-inhibit) ile sabaha kadar süren bakım işleri.
- **Büyük işi alt göreve bölme:** 1–3 katmanlı alt görev ağacı, ana kartın kendine `subagent` dağıtması, kart başına token bütçesi (`spendBudgetTokens`) ve çalıştırma sayısı üst sınırı.
- **Issue'dan PR'a akış:** GitHub Issues/PR çift yönlü senkronu; hatayı kart olarak alıp ajanın düzeltmesi, test koşması ve PR açması.
- **Tarayıcı işleri:** Sağ paneldeki CDP yayınıyla ajanın gördüğü sayfayı izlemek; 16 `browser_*` aracıyla form ve regresyon testi; istenirse kendi açılan Chrome/Edge'ine (`realBrowserEnabled`) bağlanmak.
- **Uzaktan erişim:** Telefondan QR ile eşleşip aynı oturumu sürmek, izin onaylarını telefondan vermek; ya da SSH/web terminal/SFTP ile Linux sunuculara bağlanmak.
- **Maliyet disiplini:** Günlük token tüketimi, Çin resmi saatine göre zirve/dip dönem fiyat tahmini, sağlayıcı bakiyesi ve "Token bankası".
- **Görsel kişiselleştirme:** Skin/pet/preset mağazasından yazmadan deneme (try-on), beğenince uygulama.

## Avantajlar
- **Zamanlayıcı Host'ta:** Kart akışı ve cron tetikleri `dsh web` arka ucunda; tarayıcı sekmesi kapansa da çalışır. Ön yüzde poll eden panolardan temel farkı ve en güçlü tarafı bu.
- **DSH'yi çatallamıyor:** Resmi profile/eklenti mekanizması; kaldırınca `dsh web` temiz kalıyor, `dsh --profile web --dump-config` ile katman doğrulanabiliyor. Agrega paketi npm'den ya da doğrudan `github:` adresinden kurulabiliyor.
- **Modüler kurulum:** Tamamı ya da tek tek (`@linxin666/dsh-client-ui-task-board`, `dsh-ssh`, `dsh-liangshen`, …) kurulabiliyor; aile kimlikleri `web-ui-` önekli ve çift yükleme koruması var.
- **Somut mühendislik detayı:** Host'ta şema v7 işlem defteri, izin kapısı, donmuş devir paketi, çalışan kart başına tek oturum; SSH kimlikleri AES-256-GCM ile OS anahtar zincirinde; kadans olarak `manual` izin modu mevcut.
- **Masaüstü istemcisi desteği:** Resmi DeepSeek Harness Desktop'ın `desktop` profiline de kuruluyor (uygulama içi "Eklentiler" sayfasından); `dsh web` ile aynı `~/.dsh` dizinini kullanıyor.
- **Çok hızlı geliştirme:** 4 ayda 83 sürüm, son 24 saatte ~30 commit, günlük sürüm; README gerçek kurulum tuzaklarını (`allowBuilds` map biçimi, isolated linker, `minimumReleaseAge`) açıkça yazıyor.

## Dezavantajlar
- **Repo ağırlığı:** ~1,5 GB; kaynaktan derlemek Node.js 24.x (`>= 24.22.3`) veya `>= 26.13.1` + pnpm 11 istiyor. Ajan bağlamına ya da CI cache'ine tamamını almak pahalı.
- **Kurulum kırılganlığı:** `allowBuilds` üç paket (cloudflared, cpu-features, ssh2) için de map biçiminde önceden yazılmalı; liste biçimi sessiz yarım-kuruluma yol açıyor (exit 0, ama `dsh.profile.bundles` satırı yok). pnpm 11'in yayın yaşı kapısı taze sürümü eski sürüme düşürebiliyor; bağımlılık sürümü kayması geçmişte de kırılma yarattı (aşağıda).
- **Hızlı sürüm = kırılma geçmişi:** Topluluk raporlarında `dsh-agents@0.4.11`'in `^0.2.1-rc.3`宿主 bağımlılığı `rc.4`'e çözülüp DSH Desktop 0.2.1-rc.3'te açılışı bozduğu (açılmayan 33 eklenti, "1 required plugin did not activate" — issue #1965/#1970) kayıtlı. Bu yüzden minimal宿主 sürümü artık `>= 0.3.0-rc.4`; eski DSH ile agrega paketi yüklenmiyor.
- **Varsayılan uzaktan erişim:** Telefon köprüsünün genel rölesi varsayılan olarak açık geliyor; kullanmıyorsan kapatmak sana kalıyor. SSH'te `ssh_exec`/`ssh_cluster` çıktısı maskelenmiyor, kopan bağlantıda komut tekrar gönderilebiliyor; eşleşmiş cihaz iptali yeniden başlatma gerektiriyor.
- **Topluluk tavsiyesi pakete karşı:** Başka bir DSH uzaktan erişim eklentisi (dsh-remote-mobile) "agrega paketi kurmayın, mobilde yüzen girişler çakışabilir; tek tek kurun" diyor. Web arayüzünü tarayıcıdan telefondan kullanma özelliği (`dsh-remote-web-ui`) yeni sürümlerde App köprüsüne devredilmiş durumda — eski doküman/makalelerle karışabiliyor.
- **İnce bakım tabanı ve doküman dili:** 100+ katkıcı görünse de yüzey çok geniş (SSH, köprü, CDP, zamanlayıcı, 29 npm paketi); aile README'leri Çince öncelikli, İngilizce çeviri geriden geliyor. Kod yazmadıysan hata ayıklamak için Çince paket dokümanlarına inmek gerekiyor.
- **Issue sinyali yanıltıcı:** Açık issue 0 görünüyor, ama numaralar 2150+'ya dayanmış ve son 24 saatte açılan hatalar da kapalı; ya çok hızlı triyaj ya da toplu kapatma var — "0 açık issue = sorun yok" okuması yanlış. Sürüm notları da 83 sürüme rağmen kısa.

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **10.870** · Fork: **657** · Açık issue/PR: **0** · Son push: 2026-12-21 · Son sürüm: **v0.4.33** (2026-12-21)
- Son commit: **0019bd92** · **21 Aralık 2026** (son 24 saatte ~30 commit) · Yıldız: **10.870** · Açık issue: **0** · Son sürüm: **v0.4.33 (21 Aralık 2026)**, toplam 83 sürüm
- Kuruluş: 12 Ağustos 2026 · ~1,5 GB · 100+ katkıcı · Apache-2.0 · DSH ≥ 0.3.0-rc.4 · **arşivlenmemiş** (`archived: false`)
- Değerlendirme: **aktif** — günde birkaç commit ve sürüm, son sürüm bugün; arşiv işareti yok. Risk teknik değil operasyonel (kurulum, varsayılanlar, tek yürütücü ağırlığı, sürüm kayması)

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Temiz bir `web` profile'da `pnpm-workspace.yaml` içine `allowBuilds: {cloudflared: true, cpu-features: true, ssh2: true}` map'ini ve `minimumReleaseAgeExclude: ['@linxin666/*']` satırını yaz, sonra `dsh plugin --profile web add @linxin666/dsh-web-all@latest`; `dsh --profile web --dump-config` ile katmanı doğrula ve `dsh web`'i tamamen yeniden başlat. Yüklü gelmiş ama "görünmüyor" dersen SSH (`web-ui-ssh`) ve skill merkezi (`web-ui-skill-explorer`) varsayılan kapalıdır, Eklentiler sayfasından aç.
- **Senaryo:** Üretimde güvenlik → **Nasıl kullanılır:** Telefon köprüsünü kullanmıyorsan röleyi kapat; dış CLI Harness'larda izin modunu `manual` yap; SSH kimliklerini ayrı kullanıcıyla sınırla; `proxyCommand` host yetkisiyle çalışır, güvenilmeyen repolarda kullanma. Kartlara çalışma alanı + izin + model pini koy, izin kapısını açık bırak.
- **Senaryo:** Gece koşan iş → **Nasıl kullanılır:** Kartı `cron` ile zamanla (IANA saat dilimi), `maxRuns` ve `spendBudgetTokens` bütçesi ver, güç korumasını aç. Host kapanır veya uyursa kaçan tetikler telafi edilmez; sabah kartın `record-external-outcome` çıktısını oku.
- **Senaryo:** Sadece tek özellik → **Nasıl kullanılır:** Tamamı yerine `@linxin666/dsh-client-ui-task-board` veya `@linxin666/dsh-ssh` gibi tek paketi kur; mobil arayüzde yüzen giriş çakışması ya da ağırlık istemiyorsan agrega paketinden kaçın. Aile kimlikleri tekilleştiği için sonradan tamamına geçmek çakışma yaratmaz.
- **Senaryo:** Sürüm güncellemesi → **Nasıl kullanılır:** DSH宿主 sürümünü önce `>= 0.3.0-rc.4`'e çıkar, eklenti güncellemesini tek tek yap ve her seferinde yeniden başlat; "açılmıyor / eklenti etkin değil" hatasında ilk bakılacak yer `package.json` içindeki `dsh.engines.dsh` ve `pnpm ls @deepseek-ai/dsh-*` çıktısı.
- **Senaryo:** Ajan bağlamı → **Nasıl kullanılır:** Repoyu komple verme; ilgili paketin `README.zh.md` + `docs/plugins.md` dosyasını ver, gerisini `dsh --profile web --dump-config` çıktısıyla doğrula.

## Alternatifler
- **Tek tek `@linxin666/dsh-*` paketleri** — yalnızca bir bildirim/tema/panel istiyorsan aile kurmak gereksiz ağırlık ve mobilde çakışma riski.
- **dsh-remote-mobile (IceApriler)** — amacın sadece telefondan güvenli erişimse (QR, RSA şifreleme, brute-force koruması) ve agrega paketinin yüzen girişlerini istemiyorsan.
- **deepseek-harness-relay (sorsama)** — sadece güvenli uzaktan erişim rölesi yeterliyse; dsh-web'in geniş yetki yüzeyini açmak zorunda kalmazsın.
- **dsh-TUI** — terminalde uzun oturum sürüyorsan; pano ve telefon köprüsü yerine klavye hızı önemliyse.
- **GitHub Issues + Actions** — zamanlanmış ajan işini Harness dışında tutmak istiyorsan; Host'a bağımlılık olmaz.
- **Arşivdeki dsh-agent-conductor / DS-Bot** — çoklu ajan orkestrasyonu için daha dar kapsamlı, tek amaçlı eklentiler.

## Karar özeti
- ✅ **Kullan:** DSH'yi gün boyu açık bir iş istasyonuna çevirmek istiyorsan (zamanlanmış kartlar, alt görev ağacı, Issue→PR, telefon/SSH erişimi) ve kurulumun ilk seferdeki sürtünmesini kabul ediyorsan; günlük sürüm hattını takip edebileceksen.
- ❌ **Kullanma:** Tek bir küçük özellik için tamamını kurmayı düşünüyorsan; varsayılan açık röle ve geniş yetki yüzeyiyle uğraşmak istemiyorsan; DSH宿主 sürümünü sabit tutup seyrek güncelliyorsan (sürüm kayması açılışı bozabilir); repo boyutunu ve Çince öncelikli dokümanı sorun ediyorsan.
