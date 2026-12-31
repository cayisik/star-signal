# rscode — Visual Studio Code'un Rust ile yeniden yazılmış, Electron'suz yerel sürümü

**Repo:** https://github.com/rokartur/rscode · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
RSCode, VS Code 1.151.0'ın arayüzünü, editörünü ve servislerini Electron yerine Rust + GPUI ile baştan yazar; eklentiler ise Bun üzerinde çalışan VS Code extension host'unda değişmeden çalışır. Ayarlarını, kısayollarını ve eklentilerini VS Code'dan taşır (macOS, Linux, Windows); varsayılan eklenti mağazası Open VSX. Telemetri, Microsoft servisleri, AI özellikleri ve uzak bağlantı/tünel desteği bilinçli olarak çıkarılmış; README kendi ölçümünde daha hızlı açılış ve çok daha düşük bellek kullanımı iddia ediyor.

## Kullanım alanları
- Electron/VS Code'un bellek ve açılış yükünden şikâyetçiyseniz ama VS Code düzenini ve kısayollarını bırakmak istemiyorsanız
- VS Code eklentilerine (özellikle webview kullanmayanlara) ihtiyaç duyup AI/Microsoft servisleri istemiyorsanız
- Telemetrisiz, açık kaynaklı (Apache-2.0, VS Code MIT kodu üzerine) bir editör arayan kurumlar
- Eski/zayıf donanımlı dizüstünde hafif bir editör denemek isteyenler
- Rust/GPUI tabanlı editör geliştirmelerini incelemek veya beslemek isteyen meraklılar

## Avantajlar
- VS Code ayarları, kısayolları ve eklenti ekosistemiyle uyum: "import from VS Code" ve Open VSX desteği var
- Native GPUI + Bun host: Electron yok; README'ye göre 442 parçanın 419'u upstream ile 1:1, 659/683 iş tamam
- Telemetri ve Microsoft'a veri gönderimi yok; kurumsal gizlilik için cazip
- Çok hızlı gelişiyor: 26 günde 14.3K+ yıldız, neredeyse her gün yeni sürüm, macOS/Windows otomatik güncelleme, Homebrew/Scoop/APT/DNF/Nix paketleri
- Kurulum tek komut (`curl -fsSL https://rscode.app/install | python3 -I -`) ve SHA-256 doğrulaması
- Bir HN yorumcusu webview'suz kendi eklentisinin Ubuntu'da "neredeyse hiç değişiklik yapmadan çalıştığını" bildirdi

## Dezavantajlar
- **Tek geliştiricili, 26 günlük proje:** Artur Rok tarafından çoğunlukla AI ajanlarıyla yazıldı (README'de ~$11.251, 159.058 çağrı, 2.349 oturum maliyet belirtiliyor). HN'de baskın endişe sürdürülebilirlik ve VS Code'un aylık sürümlerine yetişip yetişemeyeceği; yazar kendisi tartışmada soruları yanıtlamakta zorlandı/geç kaldı
- **Eksikler bilinçli:** AI özellikleri, remote/tunnels, devcontainer/SSH uzak geliştirme yok; bu yüzden VS Code/Zed ile kıyaslanırken "ağır işleri" kapsamıyor
- **Webview boşlukları:** Açık 9 webview gap'i var (DBCode render, dosya seçici, CSP frame-ancestors engelleri gibi) — webview'a dayanan eklentiler sorun çıkarabilir
- **Taze sürüm hataları:** Son sürüm v1.151.0.5'te macOS'ta açılışta çökme bildirildi (#1444, #1445); haftada 4+ sürüm çıktığı için regresyon riski yüksek
- **Açık yük:** 395 açık issue/PR; Linux webview'ları X11 istiyor, Linux'ta dahili güncelleyici yok, Windows CI şu an manuel/duraklatılmış
- **Sahte site uyarısı:** `rscode.dev` ve `rscode.org` projeyle ilgisiz; yalnızca GitHub Releases veya rscode.app'tan indirilmeli
- Yalnızca kendi ölçümünde (README/benchmark) VS Code ve Zed'den hızlı; bağımsız üçüncü taraf ölçüm yok

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **14.600** · Fork: **898** · Açık issue/PR: **407** · Son commit: **2026-12-21** · Son sürüm: **v1.151.0.5** (2026-12-21) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son sürüm v1.151.0.5 (2026-12-21) ile günlük commit temposu sürüyor; 27 günlük projede 14.600 yıldız ve 407 açık issue/PR, tek kişilik bakım riskini de beraberinde getiriyor.

## Best practices
- **İlk deneme (izole):** `brew install --cask rscode` (veya `scoop install extras/rscode`) → mevcut VS Code ayarlarını import et → bir hafta kendi repo'nla, tamamlayıcı/Cursor/Claude eklentilerinle çalıştır. Eklentilerin webview'larını tek tek test et; kırılanları kaydet.
- **Kararlılık tercihi:** En son sürümü değil, bir önceki etiketli sürümü (ör. v1.151.0.4) birkaç gün bekletip indir; bir önceki gün çıkmış sürümlerde çökme bildirimleri yeni kapanmış oluyor.
- **Hafiflik hedefi:** Webview kullanmayan, host tarafında kalan eklentiler (git, language server, terminal) seç; AI asistanı için terminalde ayrı ajan kullan — RSCode'da AI özellikleri yok.
- **Kurumsal/kurulum:** Linux'ta APT/DNF paketi yerine `curl … | python3 -I -` yerine Homebrew/Scoop/APT/DNF gibi paket yöneticisini tercih et; yalnızca GitHub Releases veya rscode.app'tan indir, SHA-256 kontrolünü doğrula.
- **Katkı/uzun ömür:** Kendi kritik eklentiniz veya düzeltme ihtiyacınız varsa `port/ledger.md` ile hangi parçanın kapsandığını kontrol et ve PR aç; proje PR sayısı yüksek, upstream ile uyumu ledger takip ediyor.

Günlük projenizin bir kopyasında önce kullandığınız dil sunucusunu, ardından biçimlendiriciyi deneyin. Aynı dosyayı özgün editörde ve burada kaydedip Git farkını karşılaştırın. Satır sonu veya girinti değişiklikleri varsa ekip ayarlarının hangi bölümünün okunmadığını araştırın. Eklenti bağımlılıklarını ayrı listeleyin.

## Alternatifler

- **[openidea](https://star-signal.winternai.workers.dev/repos/openidea/)** — IntelliJ IDEA'nın tuş düzeni ve çalışma biçimini Rust çekirdekli masaüstü IDE'ye taşıyan açık kaynak deneme.

## Karar özeti
- ✅ **Kullan:** VS Code düzenini/eklentilerini düşük bellekli, telemetrisiz, açık kaynaklı bir editörde denemek istiyorsan; AI/uzak geliştirme bağımlı olmayan, deneysel ve izole bir geliştirme ortamına açıksan; son sürüm regresyonlarını sorun etmeyecek kadar erken deneme yapmayı planlıyorsan.
- ❌ **Kullanma:** Üretimde veya tek kritik geliştirme ortamıysan; devcontainer/SSH remote, AI entegrasyonu veya stabil eklenti uyumluluğu şartsa; sürdürülebilirlik ve uzun vadeli güvenceli bakım (tek kişi + 26 günlük proje) arıyorsan; Windows'ta tam destekli, test edilmiş sürüm gerekliyse.
