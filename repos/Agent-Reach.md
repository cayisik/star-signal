# Agent Reach — ajanlara farklı internet platformlarında arama ve okuma araçları sağlayan CLI

**Repo:** https://github.com/Panniantong/Agent-Reach · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Agent Reach, tek bir CLI ve agent skill üzerinden web araması/okuması ile YouTube, Bilibili, GitHub, V2EX, Reddit, X, Xiaohongshu ve diğer platformlarda arama/okuma akışlarını bir araya getiriyor. Her kanalın araçlarını kurup hazırlar; bazı kanallarda başarısızlıkta yedek araca geçer. Genel bir arama motoru veya tüm platformları eşit ve sürekli çalıştırmayı garanti eden API değil: yetenekler platforma, giriş durumuna ve kullanılan araca göre değişiyor.

## Kullanım alanları
- Bilibili ve YouTube video bilgisi/alınabilen altyazıları toplamak
- GitHub repo, README, issue ve PR bilgilerini okumak
- V2EX, Reddit ve diğer topluluklarda içerik aramak
- İsteğe bağlı kanallarla Xiaohongshu, Xueqiu, BOSS, LinkedIn ve X/Twitter erişimini denemek
- Birden çok CLI/ajan için aynı yerel kurulum ve platform araçlarını yönetmek

## Avantajlar
- Çok sayıda platformu tek `agent-reach <kanal> <eylem>` arayüzüyle birleştiriyor
- Beceriler, kanalların nasıl kullanılacağını ve kurulum/teşhis adımlarını ajanlara aktarıyor
- Bazı akışlarda bir araç çalışmazsa yedek araç deneniyor
- Yerel durum, kanal kontrolü ve platform bazında ekle/kaldır/giriş işlemleri var
- Dokümantasyon, kanal yeteneklerinin sınırlarını ve sonuçların her zaman tam olmayabileceğini belirtiyor
- MIT lisanslı; temel kanallar API anahtarı olmadan denenebiliyor

## Dezavantajlar
- **Her kanal aynı olgunlukta değil:** README’de beş kanal varsayılan, altısı isteğe bağlı, üçü deneysel. İçerik/yorum kapsamı platforma ve oturuma göre değişiyor; “destekliyor” her eylemin çalıştığı anlamına gelmiyor
- **Bakım kırılganlığı:** Açık issue sayısı 257; son issue’larda Bilibili boş kimlik bilgisiyle başarılı giriş raporlaması, Windows’ta Xiaohongshu bağlantı hataları, TLS proxy ile YouTube ve tarayıcı port çakışması gibi sorunlar var
- “Ücretsiz” kullanım evrensel değil: YouTube/podcast transkripsiyonu için Groq veya OpenAI anahtarı gerekebiliyor; anahtar kullanımı ücret doğurabilir
- Giriş gereken platformlarda Chrome’dan siteye özel çerezleri kendi özel tarayıcısına kopyalayabiliyor. README şifre kasasına erişmediğini söylüyor; yine de oturum çerezleri hassas kimlik bilgisidir ve platformlar otomatik erişimi sınırlayabilir
- Web scraping/otomatik erişim platform koşullarına, oran limitlerine veya hesap kısıtlamalarına takılabilir; proje de girişli platformlar için küçük hesap öneriyor
- Windows, macOS ve Linux kurulumu aynı değil; bazı araçlar, tarayıcı köprüsü ve platform kanalları işletim sistemine göre farklı davranabiliyor
- PyPI’de aynı adlı paketin bu repo olmadığı konusunda özellikle uyarıyor; yanlış kaynaktan kurulum riski var

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **116.828** · Fork: **10.546** · Açık issue/PR: **180** · Son push: 2026-11-24 · Son sürüm: **v1.6.1** (2026-11-01)
- Son commit: **25 Ekim 2026** · Yıldız: **104.830** · Açık issue: **257** · Son sürüm: **v1.6.0 (23 Ekim 2026)**
- Değerlendirme: **Çok aktif ve hızlı gelişiyor**, fakat popülerlik kararlı kanal davranışı demek değil. Sürüm 1.6’da bazı platformlar için yakın tarihli hata raporları var; kanal bazında kontrol etmek gerekir.

## Best practices
- **İlk kurulum:** Yalnızca resmi GitHub release/install yönergesini kullan; PyPI’deki `agent-reach` paketini kurma. `agent-reach setup` sonrasında `agent-reach channels` ve `agent-reach doctor --text` ile durumu incele.
- **Belirli kanal:** Kullanacağın eylemi `agent-reach check <kanal> --text` ile gerçekten test et; kanalın listede olması veya kurulumun başarılı olması veri alınabildiğini kanıtlamaz.
- **Giriş isteyen site:** Mümkünse ayrı/küçük hesap kullan; oturum çerezlerini gizli tut ve kullanıcı girişini yalnızca gerçekten `NEED_LOGIN` olduğunda iste.
- **Transkripsiyon:** YouTube veya Xiaoyuzhou transkripsiyonu gerekiyorsa önce anahtarsız yolu dene; API anahtarı eklemeden önce maliyeti ve saklanma yerini doğrula.
- **Araştırma verisi:** Sonucu eksiksiz kabul etme; örnek URL’lerde elle doğrula, eksik yorum/altyazıyı açıkça belirt ve rate limit durumunda tekrar tekrar deneme.

## Alternatifler
- **Resmî platform API’leri** — izinli, kararlı ve yüksek hacimli veri erişimi gerekiyorsa; bazıları ücretli veya erişim kısıtlı olabilir.
- **yt-dlp** — YouTube/Bilibili gibi desteklenen kaynaklardan video/altyazı indirmek için daha dar kapsamlı araç.
- **Playwright MCP / Playwright CLI** — özel web akışlarını tarayıcıdan keşfetmek için; platforma özgü adaptörler Agent Reach kadar hazır değil.

## Karar özeti
- ✅ **Kullan:** Birden çok platformdan araştırma amaçlı veri okumayı tek yerel araçla denemek ve her sonucu ayrıca doğrulamak istiyorsan.
- ❌ **Kullanma:** Kesintisiz/garantili erişim, tüm yorumların eksiksiz alınması, sıfır maliyet veya platform kurallarından bağımsız scraping bekliyorsan.
