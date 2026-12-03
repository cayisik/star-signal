# devlet-arsivleri-soykutugu — e-Devlet'in "kütük duvarını" Devlet Arşivleri defterleriyle 1500'lere kadar aşan ajan becerisi

**Repo:** https://github.com/shnfatih-hash/devlet-arsivleri-soykutugu · **Dil:** Python + JavaScript · **Lisans:** MIT

> ⚠️ 2026-12-03: repo GitHub API'de **404** — silinmiş ya da özelleştirilmiş (erişim kapanmış). Aşağıdaki analiz 2026-11-24 anlık görüntüsüdür; o gün 150 yıldız, 5 commit vardı. Beceri yerelde `~/.agents/skills/` altında kurulu olabilir, ama upstream sayfası doğrulanamıyor.

## Ne işe yarar?
e-Devlet *Alt-Üst Soy Bilgisi* belgesi çoğu ailede 1881–1905 arasında kesilir ("kütük duvarı"). Bu paket, bir kod ajanına (Google Antigravity, Claude Code, Codex, Cursor) o duvarı **T.C. Cumhurbaşkanlığı Devlet Arşivleri Kataloğu**'nda aşmayı öğretiyor: kullanıcı kendi Chrome'unda e-Devlet ile giriş yapar, ajan `chrome-devtools-mcp` üzerinden sekmeye bağlanıp nüfus (`NFS.d`), temettuat (`ML.VRD.TMT.d`), kadı sicili (`MŞH.ŞSC.d`), avârız (`MAD.d`) ve tahrir (`TT.d`) fonlarında arama yapar, defterin tamamını satın almadan önce **fihrist testi** yaptırır, sonra indirilen `.zip/.jpg` sayfaları `crop_and_verify.py` ile sağ/sol varağa bölüp 1:1 piksel kesitlerle okutur. Çıktı bir soy ağacı değil, **kanıt seviyesi etiketli** (kesin / güçlü / isim izi) bir araştırma dosyası. Repo 51 KB: uzun bir `SKILL.md` + 23 KB README, 2 referans rehberi, 3 betik ve 4 hazır istem şablonu.

## Kullanım alanları
- e-Devlet belgesi 1840–1905'te kesilen Türk ailelerinde anne/baba tarafı üst soy araştırması
- Köyün/mahallenin Osmanlıca eski adı, bağlı olduğu kaza/nahiye ve idari evrimini çıkarmak
- Balkanlar, Girit, Adalar ve Kafkasya göçmeni/mübadil ailelerde iskân ve tasfiye kayıtlarına inmek (`BCA 130.16.13.2`, `DH.SN.THR`, `Y.PRK.KOM`)
- Nüfus/temettuat/kadı sicili gibi el yazması defterlerde hane, yaş, meslek ve miras (tereke) satırı okumak
- Hicrî–Rûmî–Milâdî tarih çevrimi ve 1917 Rûmî ıslahı öncesi Jülyen farkını doğru hesaplamak
- Arşiv metodolojisini (kuşak matematiği, poz↔varak kayması, kanıt seviyeleri) öğretmek veya başka bir arşiv işine taşımak

## Avantajlar
- **Yöntem gerçek, prompt süsü değil:** fon kodları tablosu, "önce fihrist → nokta atışı indirme" bütçe taktiği, `+ΔYıl` kuşak matematiği, 15 terimlik Osmanlıca sözlük ve "en sık yapılan 5 hata" bölümü var. Benzer "AI soy ağacı" içeriklerinde eksik olan kısım tam olarak bu.
- **Mahremiyet tasarımı doğru:** e-Devlet şifresi ve T.C. kimlik numarası istenmiyor; giriş kullanıcının kendi tarayıcısında yapılıyor, ajan yalnızca açık sekmeye bağlanıyor. `SKILL.md` bunu zorunlu kural olarak tekrar ediyor.
- **WAF farkındalığı kodda:** `scripts/dab_helpers.js` istekleri asla paralel atmıyor, varsayılan 1800 ms bekliyor, `HTTP 418` veya "Erişim Engellendi" görünce otomatik durup kullanıcıya manuel açma talimatı veriyor; oturum düşünce giriş ekranını da yakalıyor.
- **Yardımcı betikler gerçekten çalışıyor:** `tarih_cevirici.py`'yi denedim — H. 10 C 1143 → 21 Aralık 1730, R. 21 Kânûn-ı Evvel 1311 → 2 Ocak 1896 (Jülyen +12 gün doğru uygulanmış), üç takvimi birlikte veriyor, `--json` ve TTK doğrulama bağlantısı var.
- **Kesme aracı sağlamlaştırılmış:** `crop_and_verify.py` zip-slip ve zip bombasına karşı sınır koyuyor (4 GB / 5.000 dosya), sağ-sol varak ve üst-orta-alt şerit üretiyor; ikinci katkıcının PR'ı Py 3.8 uyumunu da düzeltmiş.
- **Küçük, okunabilir, MIT:** toplam ~480 satır betik, bağımlılık yalnızca Pillow + `npx chrome-devtools-mcp`. Fork'layıp kendi fon kodlarınızı eklemek kolay.

## Dezavantajlar
- **İki günlük ve tek yazarlı:** 22 Kasım 2026'da açılmış, yazarın 4 commit'i + 1 birleşmiş dış PR var; issue, sürüm etiketi, test, CI ve lint yok. 12 fork'un çoğu açılıştan 5 dakika sonra alınmış; 150 yıldız hızlı ama **topluluk doğrulaması yok** — üçüncü taraf incelemesi, karşılaştırmalı doğruluk testi bulunamadı.
- **Doğruluk modelin paleografisine emanet:** "1:1 kanıt" yalnızca kesitin alınmasını garanti eder; harfin doğru okunmasını değil. Repoda etiketli bir test sayfası/benchmark yok, bu yüzden ajanın okuma hatası oranını önceden bilemezsiniz.
- **Paralı ve değişken maliyet:** katalogda arama ücretsiz ama filigransız görüntüler e-Satış'ta **poz başına ücretli**. Beceri bütçeyi küçültüyor, sıfırlamıyor; 10 ailelik bir araştırma ciddi bir kalem olabilir.
- **Hukuki gri alan:** bir kamu portalında tarayıcı otomasyonu çalıştırıyor; sitenin `HTTP 418` ile engellemesi otomatik erişimi sevmediğini gösteriyor. Toplu/kurumsal kullanımda site koşulları ve KVKK (Alt-Üst Soy PDF'i yaşayan akrabaların kişisel verisini içerir) ayrıca değerlendirilmeli.
- **Kırılgan çalışma zamanı:** Chrome + `chrome://inspect` uzaktan hata ayıklama + Node/`npx` + `chrome-devtools-mcp` + Python/Pillow. README `chrome-devtools-mcp@latest` istiyor (sürüm sabit değil, kilit dosyası yok); portal arayüzü değişince JavaScript yardımcıları sessizce kırılabilir.
- **Yalnızca Türkçe ve iddia–kanıt makası:** tüm dokümanlar ve istemler Türkçe, İngilizce README yok. Başlıktaki "1500'lere kadar 1:1 kanıtlı" ifadesi garanti gibi okunuyor; oysa 1831 öncesi zincir çoğunlukla `[İSİM/SÜLALE İZİ]` seviyesinde kalır (beceri bunu doğru söylüyor, pazarlama cümlesi abartıyor).

## Repo sağlığı
- Son commit: **23 Kasım 2026** · Yıldız: **150** · Açık issue: **0** · Son sürüm: **yok** (tag/release yok; ilk commit "v1.0.0" diyor)
- Değerlendirme: **çok yeni / aktif ama tek kişilik** — 5 commit, 2 katkıcı, 12 fork, 0 issue. Yıldız/çatal patlaması hızlı; buna karşın tartışma, hata bildirimi ve bağımsız doğrulama henüz yok. Kullanmadan önce kendi sayfanızda doğrulayın.

## Best practices
- **Bütçeyi fihrist testiyle koruyun:** ajan ilk turda yalnızca `Mi=1..5` fihrist pozlarını okusun, defterin dönemini/nahiyesini ve **poz ↔ varak kayma farkını** hesaplasın. "Aradığın köy Poz 33–37 arası" cevabını almadan sepete 300 sayfa atmayın; sonra sadece o 3–10 pozu satın alın.
- **Önce bilinen sayfada kalibrasyon yapın:** Alt-Üst Soy PDF'inde adı ve doğum yılı kesin olan bir atanın geçtiği sayfayı bulup ajana okutun, sizin bildiğiniz isimleri birebir okuyabiliyor mu bakın. Yanlış okuyorsa o model/görüntüyle devam etmeyin; `crop_and_verify.py` kesitlerini kendiniz inceleyin.
- **Araştırma defteri tutun (kanıt izlenebilirliği):** her iddia için fon kodu + defter no + poz + varak + tarih + kesit dosyası yolu + kanıt seviyesi satırı yazın; çıktıyı Markdown/CSV olarak saklayın. Becerinin üç seviyeli etiketlemesi bunu zaten üretiyor, siz yalnızca kalıcı hale getirin.
- **PDF'i olduğu gibi buluta vermeyin:** yaşayan akrabaların ad ve doğum tarihlerini ayıklayıp ajana yalnızca en eski 3–5 ata satırı + köyün eski adı + idari birim notunu verin. Gerekiyorsa T.C. kimlik numarasını PDF'ten silin.
- **Sabit sürüm ve ayrı profil:** repoyu sabit bir klasöre klonlayın, `chrome-devtools-mcp@latest` yerine belirli bir sürümü kurun, ayrı bir Chrome profili kullanın ve otomasyon sürerken başka sekmede gezmeyin. `HTTP 418` alırsanız hemen durun, birkaç saat bekleyin — beceri de bunu söylüyor.
- **İşi ikiye bölün:** nüfus/temettuat/tahrir defterleri için bu paket, ferman/berat/irade gibi resmî evraklar için yazarın kardeş becerisi `osmanlica-resmi-evrak`; tek pakete her şeyi yaptırmaya çalışmayın.

## Alternatifler
- **Elle DAB kataloğu + e-Satış** — otomasyon riski ve model hatası istemiyorsanız, az sayıda defter için en güvenilir yol; saatler sürer, ama her okuma sizin gözünüzden geçer.
- **Transkribus / Kraken / Tesseract (HTR)** — yüzlerce sayfayı toplu transkripsiyon etmek istiyorsanız sayfa başı maliyet LLM görüntü okumasından düşük; ama Osmanlı el yazısına model eğitmek/kalibre etmek gerekir, hane/kuşak mantığı ve kanıt seviyesi yoktur.
- **Antigravity/Gemini veya Claude'a doğrudan sayfa görselleri vermek** — katalog araması ve hız sınırı korumasını kaybedersiniz, ama birkaç sayfalık tek seferlik bir iş için MCP kurulumundan hızlıdır.
- **shnfatih-hash/osmanlica-resmi-evrak** — aynı yazarın ferman, berat, mazbata gibi resmî evrak için transkripsiyon becerisi; arşiv defterleri yerine belge okumak istiyorsanız.
- **ISAM kadı sicilleri, TTK yayınları, yayımlanmış temettuat transkripsiyonları** — mahkeme/miras gibi resmî bir işte atıf yapılabilir akademik kaynak gerekiyorsa; AI okuması delil yerine geçmez.
- **MyHeritage / Ancestry / FamilySearch** — göç sonrası (1923 sonrası) dalı ve yaşayan akrabaları takip etmek için; Osmanlı defterlerinde işinize yaramaz.

## Karar özeti
- ✅ **Kullan:** Elinizde e-Devlet Alt-Üst Soy PDF'i varsa, Chrome/Node/Python kurulumunu yapabiliyorsanız, e-Satış ücretini göze alıyorsanız ve sonucu **ipucu** olarak görüp kritik satırları kendiniz de kontrol edecekseniz. Özellikle göçmen/mübadil ailelerde fon kodu rehberi tek başına işe yarıyor.
- ❌ **Kullanma:** Tek tuşla soy ağacı bekliyorsanız; sonucu mahkeme/miras gibi resmî bir işte kanıt olarak sunacaksanız; çok sayıda ailenin kişisel verisini işleyecekseniz (KVKK); sitenin koşullarına aykırı otomatik erişim riskini alamıyorsanız; İngilizce doküman veya çok katkıcılı, test edilmiş bir araç arıyorsanız.
