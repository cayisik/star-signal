# sherlock — bir kullanıcı adını 480+ sitede arayan OSINT aracı

**Repo:** https://github.com/sherlock-project/sherlock · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Verdiğiniz kullanıcı adını yüzlerce sitenin profil adresinde deneyerek "bu sitede hesap var mı?" sorusunu yanıtlar. Her site için bulundu / bulunamadı / belirsiz sonucu üretir ve sonuçları terminale basıp `.txt`, `.csv` veya `.xlsx` dosyasına yazar. Tek komutla çalışır; API anahtarı, hesap veya yapılandırma istemez.

## Kullanım alanları
- Kendi dijital ayak izini denetlemek: hangi sitelerde açık hesabınız kalmış?
- Pentest ve red team işlerinde keşif: hedefin kullanıcı adından saldırı yüzeyi çıkarmak.
- Marka koruma ve sahte/taklit hesap avı.
- Gazetecilik ve OSINT doğrulaması: bir kullanıcı adının hangi platformlarda karşılığı var?
- Eğitim, demo ve CTF: OSINT mantığını öğretmek için en bilinen başlangıç aracı.
- Otomasyon: Python modülü olarak kendi tarama hattınıza gömmek.

## Avantajlar
- **Sıfır kurulum eşiği:** `pipx install sherlock-project`, tek komut (`sherlock kullaniciadi`) ve çalışır; Docker imajı da var, veritabanı/anahtar gerekmez.
- **Geniş ve güncel kapsam:** `data.json` içinde **481 site** (19'u NSFW, varsayılan kapalı); site tanımları tek JSON'da, denetlenebilir.
- **Hızlı:** 20 paralel istek (`requests-futures`); tek çağrıda birden fazla kullanıcı adı ve `--site` ile daraltılmış tarama.
- **Pratik çıktı:** Kullanıcı başına `.txt`, `--csv`, `--xlsx`; `--print-all/--print-found`, `--browse` ile sonuçları tarayıcıda açma.
- **Olgun ekosistem:** 2018'den beri açık, 315 katkıcı, MIT, Docker, dağıtım paketleri (dnf/Homebrew/Kali), kendi dokümantasyon sitesi, pytest + CI.
- **Doğruluk için istisna listesi:** yanlış pozitif veren siteler günlük CI ile `exclusions` dalında güncellenip çalışma anında indiriliyor; `--ignore-exclusions` ile kapatılabiliyor.
- **Python API:** `sherlock(username=..., site_data=...)` fonksiyonu doğrudan import edilebiliyor; testlerde ağ taklidi kolay.

## Dezavantajlar
- **Yalnızca kullanıcı adı:** e-posta, telefon veya isim araması yok; bu talep 2019'dan beri açık bir issue olarak duruyor.
- **Doğruluk siteye bağlı:** giriş duvarı, JavaScript ile render, Cloudflare ve bot koruması yüzünden kaçınılmaz yanlış pozitif/negatif var. Bu yüzden **131 site** `removed-sites.md`'ye taşınmış; 114 açık issue'nun önemli kısmı "false positive/negative" bildirimi.
- **Bakım hızı düşük:** son 30 günde 1 commit, son 90 günde 5 PR birleşmiş; buna karşılık **263 açık PR** bekliyor. Site düzeltmeleri ve yeni platformlar aylarca gecikebiliyor.
- **Tarama maliyeti:** varsayılan istek zaman aşımı 60 sn; en yavaş site toplam süreyi belirliyor. 20 paralel istek hedef sitelerde rate-limit veya IP bloğuna yol açabiliyor, dahili gecikme/rotasyon yok.
- **Ağır bağımlılıklar:** `pandas` + `openpyxl` yalnızca CSV/XLSX için gerekli ama zorunlu bağımlılık; pandas importu tek başına ~1 sn, CLI açılışını yavaşlatıyor.
- **Varsayılan çalışma ağa bağlı:** istisna listesi GitHub'dan çekilir (10 sn timeout); çevrimdışı veya birebir tekrarlanabilir ortam için `--local` / `--ignore-exclusions` şart.
- **Hukuki/etik boşluk:** README'de belirgin bir yasal uyarı yok; site kullanım şartları, KVKK/GDPR ve profil çıkarma riski tamamen kullanıcıda. Üçüncü taraf Ubuntu 24.04 ve Parrot paketleri bozuk.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **120.586** · Fork: **13.705** · Açık issue/PR: **440** · Son push: 2026-12-03 · Son sürüm: **v0.16.2** (2026-09-08)
- Son commit: **1 Kasım 2026** · Yıldız: **102.968** · Fork: 12.094 · Açık issue: **114** · Açık PR: **263** · Son sürüm: **v0.16.2 (8 Eylül 2026)**
- 315 katkıcı · 4 tag / 3 GitHub release · MIT · 24 Aralık 2018'de açıldı · ~19 MB repo
- Değerlendirme: **bakımda ama yavaş** — sürüm ve CI disiplini var, kritik düzeltmeler geliyor; ancak katkı kuyruğu erimiyor, büyüyor. "Terk edilmiş" değil, "darboğazda".

## Best practices
- **Senaryo:** Kendi hesap envanterinizi çıkarmak → **Nasıl kullanılır:** `pipx install sherlock-project` sonrası `sherlock kullaniciadi --print-found --csv`; çıkan CSV'yi gözden geçirin, `--browse` ile şüpheli sonuçları tek tek doğrulayın.
- **Senaryo:** Kurumsal keşif/pentest → **Nasıl kullanılır:** Kapsamı daraltın: `--site GitHub --site Reddit --site Instagram`, `--timeout 20`, gerekiyorsa `--proxy socks5://...`. Sonuçları `--csv` ile kanıt dosyası olarak saklayın; otomatik "bulundu" sonucunu rapora yazmadan önce elle doğrulayın.
- **Senaryo:** Yanlış pozitifleri elemek → **Nasıl kullanılır:** Şüpheli hit'lerin profil URL'sini tarayıcıda açın; giriş duvarı/redirect varsa sonucu "belirsiz" sayın. `--ignore-exclusions` yalnızca hata ayıklarken kullanın, üretimde varsayılan istisna listesini koruyun.
- **Senaryo:** Tekrarlanabilir/çevrimdışı çalışma → **Nasıl kullanılır:** `--local --ignore-exclusions` ile repodaki `data.json`'a sabitleyin; sürümü `pyproject.toml`/`sherlock --version` ile kaydedin ki sonuçlar sonradan aynı listeyle yeniden üretilebilsin.
- **Senaryo:** Kendi aracınıza gömmek → **Nasıl kullanılır:** `from sherlock_project.sherlock import sherlock` ile `site_data` verip `QueryStatus` sonuçlarını işleyin; testlerde ağı `requests_mock`/fixture ile taklit edin, canlı testleri `@pytest.mark.online` ile ayırın.
- **Senaryo:** Yeni site eklemek → **Nasıl kullanılır:** `sherlock_project/resources/data.json`'a `url`, `urlMain`, `errorType`, `username_claimed` alanlarıyla kayıt ekleyin; `pytest tests/test_manifest.py` ve `--site YeniSite test` ile doğrulayın, sonra PR açın.

## Alternatifler
- **Maigret** (39,9k ⭐, MIT, çok aktif) — 5.900 site, etiket/ülke filtreleri, Tor/I2P, HTML/PDF/GraphML rapor ve AI analizi. Derinlik, raporlama ve güncel site listesi gerekiyorsa Sherlock yerine bunu seçin.
- **Blackbird** (10k ⭐, lisanssız) — 600+ platformda kullanıcı adı + e-posta, AI profilleme, PDF/CSV. Hız ve hazır rapor istiyorsanız; lisansı olmadığı için ticari/kurumsal kullanımda hukuki belirsizlik var.
- **WhatsMyName** (3k ⭐) — site veri seti + basit doğrulayıcı. Sherlock'un listesine güvenmiyorsanız veya kendi aracınıza veri arıyorsanız.
- **social-analyzer** (24,5k ⭐, JS, AGPL) — web arayüzü ve API. Hazır servis istiyorsanız; AGPL lisansı dağıtımda kısıt getirir.
- **holehe** (15,6k ⭐) — e-posta ile kayıtlı hesap taraması; farklı bir iş. Kullanıcı adı değil e-posta odaklıysanız ve 2024'ten beri durgun olduğunu bilerek.
- **Manuel arama / Google dorking** — birkaç hedef için en doğru, en az gürültülü ve en savunulabilir yöntem.

## Karar özeti
- ✅ **Kullan:** Hızlı ilk tarama, kendi hesap envanterin, eğitim/demo, Python hattına gömme ve MIT lisansı şart olan projeler için. Sonuçları elle doğrulamayı kabul ediyorsan.
- ❌ **Kullanma:** Hukuki delil veya kesin sonuç gereken işlerde, e-posta/telefon aramasında, 5.000+ site derinliğinde taramada (Maigret), sürekli güncel site listesi kritikse veya kurumsal destek/SLA bekliyorsan.
