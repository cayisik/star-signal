# claude-exit — Claude Code oturumlarını yedekleme ve kurulumu kaldırma betikleri

**Repo:** https://github.com/0xSero/claude-exit · **Dil:** Shell · **Lisans:** MIT

## Ne işe yarar?
claude-exit, Claude Code konuşmalarını ve ayarlarını yedekleyip programı bilgisayardan kaldırmak için yazılmış üç Bash betiğidir. İlki arşiv oluşturur, ikincisi Claude dosyalarını siler, üçüncüsü yedeği geri yükler. Yerel konuşmaların varsayılan 30 günlük süreden sonra silinmesini de ertelemeye çalışır. Şu anki sürümde yedek ve önizleme hataları bulunduğu için körlemesine kullanılmamalı.

Üç betiğin sırası önemlidir. `salvage.sh` önce konuşmaların silinme süresini 9999 güne çıkarır, sonra dosyaları arşive koyup sayısını karşılaştırır. `purge.sh` süreci durdurup farklı kurulum yollarını ve ayarları kaldırır. `restore.sh` ise özetini kontrol ettiği arşivi ev klasörüne açar. Anlatım güven verse de ilk iki adımın kapsamı bugün aynı değildir; yedeğe girmeyen bir klasör sonraki adımda silinebilir.

Bu yüzden projeyi hazır çözümden çok kontrol listesi olarak okumak daha güvenlidir. Hangi dosyaların `.claude` dışında kaldığını ve kaldırmadan önce neden ayrı bir kopya gerektiğini iyi hatırlatıyor.

## Kullanım alanları
- Claude Code geçmişini yeni bilgisayara taşımayı incelemek.
- `.claude` dışında kalan ayar dosyasını yedeklemek.
- Kaldırılacak dosyaların listesini çıkarmak.
- Kendi yedekleme betiğine örnek almak.
- Kurum bilgisayarı değişmeden önce saklanması gereken dosyaların listesini çıkarmak.
- Betik incelemesinde yedek ile silme kapsamını karşılaştırma alıştırması yapmak.
- Otuz günlük konuşma temizliği ayarının nerede olduğunu öğrenmek.

## Avantajlar
- **Ana dizin dışını da hatırlar:** `~/.claude.json` kapsanıyor.
- **Bütünlük denetimi:** dosya sayısı ve sağlama toplamı karşılaştırılıyor.
- **Şifreleme seçeneği:** arşiv GPG ile korunabiliyor.
- **Kısa ve okunabilir;** ağ isteği yalnız senin istediğin kopyalama için, lisans MIT.
- **Önce yedek mantığı doğru kurulmuş:** kaldırma betiği, doğrulanmış arşiv veya açık risk kabulü istiyor. Uygulamada açıklar bulunsa da sıranın kendisi iyi örnek.
- **Tek komutla uzak kopya düşünülmüş:** `-d` seçeneği arşivi SSH ile ikinci makineye gönderebiliyor; aynı diskteki kopyanın gerçek yedek olmadığını hatırlatıyor.
- **Neyin atlandığı yazılı:** önbellek, telemetri ve servis günlükleri gibi yeniden oluşabilen bölümler bilerek arşive alınmıyor.
- **Okunacak dosya az:** depoda üç ana betik var. Silme komutlarını çalıştırmadan önce baştan sona incelemek makul bir iş.

## Dezavantajlar
- **Yedek eksik olabilir:** bekleyen düzeltme; hook, görev, iş ve bazı Claude Desktop oturumlarının arşive girmediğini bildiriyor, kaldırma betiği ise bu klasörleri silebiliyor ([PR #4](https://github.com/0xSero/claude-exit/pull/4)).
- **Önerilen önizleme çalışmıyor:** `purge.sh --dry-run` tek başına hata veriyor; kod yine `--yes` istiyor. Bunu kaynakta doğruladık.
- **Yanlış süreci kapatabilir:** aynı PR, komutunda "anthropic" geçen başka programların da hedef olabildiğini söylüyor.
- **Arşivde sır bulunabilir:** dosya izinlerini ve şifrelemeyi kendin kontrol et.
- **Windows ana dalda doğrudan desteklenmiyor;** macOS'ta ek araç gerekebilir. Bakım 10 Aralık'ta durmuş.
- **Sağlama toplamı eksik dosyayı bulmaz:** arşivin bozulmadığını gösterir. Yanlış seçilmiş ya da hiç eklenmemiş klasör varsa özet yine kusursuz çıkar.
- **"Bütün izler" sözü doğru değil:** macOS'ta bazı uygulama ve önbellek kalıntılarının kaldığı açık kayıtta anlatılıyor (#5).
- **Ayar değiştirerek başlıyor:** yedek alma adımı bile saklama süresini `settings.json` içinde değiştiriyor. Salt okunur bir işlem sanmamalısın.
- **Eski yedeği geri açmak risklidir:** dosyalar doğrudan ev klasörüne dönebilir ve yeni ayarının üstüne yazabilir; ayrı kullanıcıda denemek gerekir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **458** · Fork: **40** · Açık issue/PR: **5** · Son commit: [2026-12-10](https://github.com/0xSero/claude-exit/commit/48e51211b2bf0f2de98e5ab570a97e9818bc3353) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/0xSero/claude-exit)
- Değerlendirme (2026-12-30): **durgun ve riskli** — 10 Aralık 2026'da açıldı, aynı gün son kez değişti. Kod ve açık PR'lar incelendi, silme betiği çalıştırılmadı.

## Best practices
- **Senaryo:** Yedek → **Nasıl kullanılır:** Önce bütün `~/.claude`, `~/.claude.json` ve Claude Desktop klasörlerini genel bir yedekleme aracıyla kopyala.
- **Senaryo:** Doğrulama → **Nasıl kullanılır:** Kopyayı ayrı kullanıcıda aç, eski bir oturumu ve özel ayarlarını tek tek bul.
- **Senaryo:** Kaldırma → **Nasıl kullanılır:** PR #4 birleşene kadar `purge.sh` yerine Claude'un kendi kaldırma yolunu kullan.
- **Senaryo:** Ön hazırlık → **Nasıl kullanılır:** Bütün Claude oturumlarını kapat ve kopyalamayı onlardan bağımsız bir terminalde yap. Açık oturum dosyası kopyalanırken değişirse sayılar tutsa da içerik eksik kalabilir.
- **Senaryo:** Kapsam karşılaştırma → **Nasıl kullanılır:** `salvage.sh` içindeki klasör listesiyle `purge.sh` silme listesini yan yana koy. Yalnız ikinci listede bulunan her yolu elle yedekle.
- **Senaryo:** Şifreli kopya → **Nasıl kullanılır:** Arşivde anahtar bulunabileceğini varsay. Diskini şifrele, dosyaya yalnız kendi hesabının erişmesini sağla ve parolayı arşivle aynı yere koyma.
- **Senaryo:** Gerçek sınama → **Nasıl kullanılır:** Arşivi `/tmp` gibi ayrı bir yere aç, eski bir konuşmayı ara ve `~/.claude.json` dosyasını bul. Yalnız arşivin varlığını başarı sayma.
- **Senaryo:** Saklama süresi → **Nasıl kullanılır:** Sorunun sadece otuz günlük silinmeyse programı kaldırma. Güncel ayar adını resmî belgeden doğrulayıp saklama süresini kendin uzat.
- **Senaryo:** Kaldırdıktan sonra → **Nasıl kullanılır:** En az bir ay ilk yedeği silme. Yeni kurulumda birkaç oturumu gerçekten sürdürebildiğini gördükten sonra ikinci kopyayı azalt.

## Alternatifler
- **Time Machine** — Mac'in bütününü geri dönülebilir biçimde yedekleyeceksen.
- **restic** — Şifreli ve düzenli klasör yedeği istiyorsan.
- **Elle kopyalama** — Yalnız konuşma ve ayar dosyalarını taşıyacaksan.
- **BorgBackup** — Şifreli, sıkıştırılmış ve sürümlü klasör yedeği istiyorsan.
- **chezmoi** — Konuşmaları değil, ayar dosyalarını bilgisayarlar arasında yönetmek yeterliyse.

## Karar özeti
- ✅ **Kullan:** Betikleri okuyup yalnız yedekleme mantığını örnek alacak ve sonucu ayrıca doğrulayacaksan.
- ❌ **Kullanma:** Tek kopyan buysa, güvenli önizleme bekliyorsan veya silme işlemini denetlemeden çalıştıracaksan.
