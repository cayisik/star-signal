# dsh-web — DSH Web GUI'yi görev panosu, cron otomasyonu, ajan takımları ve CDP tarayıcı görünümüyle kurumsallaştıran eklenti ailesi

**Repo:** https://github.com/zhu1090093659/dsh-web · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
DeepSeek Harness'ın web arayüzünü çatallamadan, resmi profile mekanizmasıyla üstüne eklenti takan bir monorepo. `@linxin666/dsh-web-all` paketi tek komutla ~20 eklentiyi kuruyor: Host tarafında çalışan görev panosu (5 sütun, Cron/tek sefer zamanlama, alt görev ağacı, GitHub Issues ve telefon eşlemesi), "LiangShen" modu (minimal persona + kodla araç çağırma), ajan takımları, sağ panelde CDP canlı tarayıcı görünümü, telefon uzaktan erişim köprüsü, web SSH/SFTP, token-maliyet paneli ve oturum arşivi. Tema, evcil hayvan ve ajan presetleri ayrı dağıtım sitesinden (dsh-market.com) geliyor; işlev kodu ile görsel varlıklar bilinçli olarak ayrılmış.

## Kullanım alanları
- **Gece boyu otomasyon:** Cron'a bağlı kartların tarayıcı kapalıyken Host'ta çalışması; uyku engelleme (caffeinate / systemd-inhibit) ile sabaha kadar süren bakım işleri.
- **Büyük işi alt göreve bölme:** 1–3 katmanlı alt görev ağacı, ana kartın kendi kendine `subagent` dağıtması, bağımsız kartlar için eşzamanlılık sınırı (`runLaunchWidth`).
- **Issue'dan PR'a akış:** GitHub Issues senkronu; hatayı kart olarak alıp ajanın düzeltmesi, test koşması ve PR açması.
- **Tarayıcı işleri:** Sağ paneldeki CDP yayınıyla ajanın gördüğü sayfayı izlemek, 11 tarayıcı aracıyla form ve dolaşım testi yapmak.
- **Uzaktan erişim:** Telefondan QR ile eşleşip aynı oturumu sürmek; ya da web terminal/SFTP ile sunucuya bağlanmak.
- **Maliyet disiplini:** Günlük token tüketimi, sağlayıcı bakiyesi ve kart başına `spendBudgetTokens` ile harcama sigortası.
- **Görsel kişiselleştirme:** Skin/pet/preset mağazasından yazmadan deneme (try-on), beğenince uygulama.

## Avantajlar
- **Zamanlayıcı Host'ta:** Kart akışı ve cron tetikleri `dsh web` arka ucunda; tarayıcı sekmesi kapansa da çalışır. Ön yüzde poll eden panolardan temel farkı ve en güçlü tarafı bu.
- **DSH'yi çatallamıyor:** Resmi profile/eklenti mekanizması; kaldırınca `dsh web` temiz kalıyor, `--dump-config` ile katman doğrulanabiliyor.
- **Modüler kurulum:** Tamamı ya da tek tek (`dsh-task-board`, `dsh-browser-view`, `dsh-ssh`, …) kurulabiliyor; aile kimlikleri `web-ui-` önekli olduğu için tekil paketlerle loader çakışmıyor.
- **Somut mühendislik detayı:** Şema v7 işlem defteri, Fail-Closed pin doğrulaması, izin kapısı (Permission Gate), donmuş devir paketi (`<<<FREEZE`), çalışan kart başına tek oturum.
- **Masaüstü istemcisi desteği:** Resmi DeepSeek Harness Desktop'ın `desktop` profiline de kuruluyor; `dsh web` ile aynı `~/.dsh` dizinini kullanıyor.
- **Olgun kadans:** 69 sürüm, son sürüm v0.4.19 (16 Kasım 2026), günlük commit; README gerçek kurulum tuzaklarını (pnpm `allowBuilds`, isolated linker, `minimumReleaseAge`) tek tek yazıyor.

## Dezavantajlar
- **Repo ağırlığı:** ~1,5 GB; kaynaktan derlemek Node ≥24.9 + pnpm ≥9 istiyor. Ajan bağlamına ya da CI cache'ine tamamını almak pahalı.
- **Kurulum kırılganlığı:** `allowBuilds` üç paket için de map biçiminde önceden yazılmalı; liste biçimi sessiz yarım-kuruluma yol açıyor (exit 0, ama `dsh.profile.bundles` satırı yok). pnpm 11'in yayın yaşı kapısı taze sürümü eski sürüme düşürebiliyor.
- **Varsayılan uzaktan erişim:** Telefon köprüsü varsayılan olarak genel röle üzerinden açık geliyor; kullanmıyorsan kapatmak sana kalıyor. SSH parola/anahtar parolaları `~/.dsh/dsh-ssh.json` içinde 0600 ile duruyor ve kopan bağlantıda komut tekrar gönderilebiliyor.
- **Sürüm pini:** DSH `>= 0.2.2-rc.3` istiyor; eski host'ta yüklenmiyor, hızlı rc hattında geride kalma riski var.
- **İnce bakım tabanı:** 100+ katkıcı görünse de yüzey çok geniş (SSH, köprü, CDP, zamanlayıcı); hata ayıklamak için Çince paket README'lerine inmek gerekiyor (İngilizce çeviri var ama geriden geliyor).
- **Issue sinyali yok:** Açık issue 0; sorun takibi Discord/QQ'ya taşınmış görünüyor — "0 issue = sorun yok" okuması yanıltıcı.
- **Bağımsız ölçüm yok:** "Kurumsal" iddiaların çoğu README'den; yük/performans testi yayınlanmamış.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **10.720** · Fork: **654** · Açık issue/PR: **0** · Son push: 2026-12-03 · Son sürüm: **v0.4.22** (2026-11-24)
- Son commit: **17 Kasım 2026** (`1d0ee42`) · Yıldız: **10.484** · Açık issue: **0** · Son sürüm: **v0.4.19 (16 Kasım 2026)**, 69 sürüm
- Kuruluş: 12 Ağustos 2026 · ~1,5 GB · 100+ katkıcı · Apache-2.0 · DSH ≥ 0.2.2-rc.3
- Değerlendirme: **çok aktif** — günde birkaç commit ve sürüm; risk teknik değil operasyonel (kurulum, varsayılanlar, tek yürütücü ağırlığı)

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Temiz bir `web` profile'da `pnpm-workspace.yaml` içine `allowBuilds` map'ini (cloudflared, cpu-features, ssh2) yaz, sonra `dsh plugin --profile web add @linxin666/dsh-web-all`; `dsh --profile web --dump-config` ile katmanı doğrula ve `dsh web`'i tamamen yeniden başlat.
- **Senaryo:** Üretimde güvenlik → **Nasıl kullanılır:** Telefon köprüsünü kullanmıyorsan röleyi kapat; SSH kimliklerini ayrı bir kullanıcı hesabıyla sınırla; kartlara çalışma alanı + izin + model pini koy ve izin kapısını açık bırak.
- **Senaryo:** Gece koşan iş → **Nasıl kullanılır:** Kartı `cron` ile zamanla, `maxRuns` ve `spendBudgetTokens` bütçesi ver, uyku engellemeyi aç; sabah kartın `record-external-outcome` çıktısını oku. Beklenmeyen saatte çalışan iş olursa önce röle/telefon eşleşmesini kontrol et.
- **Senaryo:** Sadece tek özellik → **Nasıl kullanılır:** Tamamı yerine `@linxin666/dsh-task-board` veya `@linxin666/dsh-ssh` gibi tek paketi kur; aile kimlikleri tekilleştiği için sonradan tamamına geçmek çakışma yaratmaz.
- **Senaryo:** Ajan bağlamı → **Nasıl kullanılır:** Repoyu komple verme; ilgili paketin `README.zh.md` + `docs/plugins.md` dosyasını ver, gerisini `dsh --dump-config` çıktısıyla doğrula.

## Alternatifler
- **DSH'nin kendi eklentileri (tek tek)** — yalnızca bir bildirim/tema istiyorsan aile kurmak gereksiz ağırlık.
- **dsh-TUI** — terminalde uzun oturum sürüyorsan; pano ve telefon köprüsü yerine klavye hızı önemliyse.
- **GitHub Issues + Actions** — zamanlanmış ajan işini Harness dışında tutmak istiyorsan; Host'a bağımlılık olmaz.
- **Arşivdeki dsh-agent-conductor / DS-Bot** — çoklu ajan orkestrasyonu için daha dar kapsamlı, tek amaçlı eklentiler.

## Karar özeti
- ✅ **Kullan:** DSH'yi gün boyu açık bir iş istasyonuna çevirmek istiyorsan (zamanlanmış kartlar, alt görev ağacı, Issue→PR, telefon/SSH erişimi) ve kurulumun ilk seferdeki sürtünmesini kabul ediyorsan.
- ❌ **Kullanma:** Tek bir küçük özellik için tamamını kurmayı düşünüyorsan; varsayılan açık röle ve geniş yetki yüzeyiyle uğraşmak istemiyorsan; repo boyutunu ve Çince öncelikli dokümanı sorun ediyorsan.
