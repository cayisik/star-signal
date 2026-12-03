# day-trader-skill — Claude için 11 parçalı gün içi işlem araç seti (tarayıcı, giriş zamanlayıcı, risk kapısı, "zaman makinesi")

**Repo:** https://github.com/Jakeschincariol/day-trader-skill · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Bir gün içi işlemin (day trade) etrafındaki işleri 11 ayrı Claude skill'ine böler: grafik tarayıcı, haber takibi, giriş zamanlayıcı, çıkış planlayıcı, olasılık simülatörü, risk kontrolü, pozisyon boyutlandırma, emir bileti, fiyat alarmı, bilanço analizi ve kongre işlem takibi. Araçlar saf standart kütüphane Python'u; Yahoo Finance, Nasdaq Trader sembol listeleri, SEC EDGAR ve Temsilciler Meclisi kayıtlarından ücretsiz veri okur. API anahtarı istemez, varsayılan olarak paper (kâğıt) işlem modundadır ve tek bir emir bile onayın olmadan gitmez.

## Kullanım alanları
- Sabah taraması: ~5.900 ABD hissesi arasında açılış aralığı kırılımı, bayrak ve aşırı satım dönüşü kurulumlarını bulmak.
- İşleme girmeden önce "gerçekten avantaj var mı?" testi: Time Machine ile aynı kurulumun olasılıklarını görmek.
- Pozisyon boyutlandırma ve risk disiplini pratiği: hesap büyüklüğü + işlem başına max zarar → hisse adedi.
- Paper trading alışkanlığı kurmak; broker bağlamadan uçtan uca akışı denemek.
- Bilanço ve haber akışını tek yerde toplamak (SEC EDGAR 8-K/10-Q, Yahoo başlıkları).
- Kongre işlem bildirimlerini (STOCK Act PTR) takip etmek.
- Claude Code'da "tek iş yapan" skill mimarisini örnek almak.

## Avantajlar
- **Sıfır sürtünme:** `pip install` yok, API anahtarı yok, kayıt yok — klonla ve çalıştır.
- **Ciddi güvenlik duruşu:** yalnızca `trader-broker` emre dönüşebilir; önce `trader-risk` PASS vermeli, sonra sen "evet" yazmalısın. Paper varsayılan, anahtarlar sohbet dışında.
- **Time Machine fikri değerli:** işlem öncesi 10.000 simüle seans + aynı kuralın geçmiş 59 seansta gerçekten kaç kez tetiklendiğini gösteriyor. README kendi örneğinde sonucu "yazı tura" diye açıkça söylüyor — dürüstlük sinyali.
- **Tekrarlanabilir testler:** gerçek veriden kesilmiş fixture'larla offline unittest paketi; README'deki sayılar yeniden üretilebiliyor.
- **Temiz ayrışma:** her skill tek iş yapar ve `trader/` klasörü üzerinden birbirine akar (scanner → news → entry → exit → timemachine → budget → risk → broker).
- **Dürüst fine print:** yatırım tavsiyesi değil, stop garanti değil, veri resmî değil, çoğu gün içi yatırımcı para kaybeder, PDT kuralı notu — bunları yazan repo az.
- MIT lisanslı, veri kaynakları halka açık ve ücretsiz.

## Dezavantajlar
- **Bakım kanıtı yok:** repo 20 Ekim 2026'da **tek commit** ile açılmış, o günden beri push yok, hiç release yok. 42 açık issue'ya 0 yanıt; 5 issue kapatılmış.
- **Issue tracker gürültülü:** açık başlıkların çoğu "test", "Trading", "Tred", "Nifty" gibi içeriksiz; buna karşılık en az 3 gerçek hata (risk kontrolünde stop'un ötesinde girişe PASS verilmesi, türetilmiş çeyrek EPS'nin işaretlenmemesi, Windows kurulumu) yanıtsız duruyor.
- **Sadece ABD hisseleri:** ~5.900 sembol, 1–5 dakikalık barlar. Kripto, forex, ABD dışı piyasa ve opsiyon yok (açıkça kapatılmış).
- **Resmî olmayan veri:** Yahoo'nun grafik endpoint'i gecikebilir, değişebilir veya rate limit yiyebilir; tarayıcı tick değil bar okur.
- **Time Machine bir simülasyon:** son 60 günün kendi barlarından üretiliyor; bilanço, işlem durdurma veya haber şoku gibi rejim değişimlerini modellemez. "Olasılık" değil, gerçeklik kontrolü.
- **Broker yolu ek kurulum ister:** Alpaca MCP sunucusu gibi bir bağlayıcı gerekiyor; canlıya geçmek ayrı bir risk kararı.
- **Tek kişilik proje (bus factor 1)** ve iki haftada 4.360 yıldız — ilgi hype kaynaklı; sürdürülebilirliği belirsiz.
- **Claude'a bağlı format:** Python araçları başka ajanlarda çalışır ama akış SKILL.md talimatlarına bağlı; başka bir CLI'da elle yürütmen gerekir.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **10.741** · Fork: **2.586** · Açık issue/PR: **81** · Son push: 2026-10-20 · Son sürüm: yok
- Son commit: **2026-10-20** (tek commit, `3d0f4ef`) · Yıldız: **4.360** · Fork: 1.038 · Açık issue: **42** · Son sürüm: **yok** · Dosya: 85 (~1 MB, 24 `.py`)
- Değerlendirme: **durgun** — tek seferlik yayın; içerik olgun ama bakım ve hata yanıtı yok

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Klonla, `python3 -m unittest discover -s tests -v` ile testleri çalıştır, sonra README'deki TSLA örneğini (19 Ekim 2026, seed 19) kendi makinende yeniden üret. Sayılar tutuyorsa araçlara güvenebilirsin.
- **Senaryo:** "Bu kurulum gerçekten kazandırıyor mu?" → **Nasıl kullanılır:** Time Machine'i kendi kuralınla çalıştır; hedef/stop oranı yazı turaya yakınsa işlem yapma. Bu, paketin en değerli çıktısı.
- **Senaryo:** Canlıya geçmeden disiplin kurmak → **Nasıl kullanılır:** `"paper": true` ve `"pdt_guard": true` bırak, broker aracını Claude'da "Needs approval" yap, risk limitlerini `config.json`'a yaz; bir hafta paper sonuçlarını kaydet.
- **Senaryo:** SEC araçlarını kullanmak → **Nasıl kullanılır:** `trader/config.json` içine `"sec_user_agent": "Ad Soyad e-posta"` koy (veya `SEC_USER_AGENT`); EDGAR kimliksiz isteği reddeder.
- **Senaryo:** Sadece araştırma, emir yok → **Nasıl kullanılır:** Yalnızca `trader-scanner`, `trader-news`, `trader-timemachine` ve `trader-analyst` kur; `trader-broker`'ı hiç bağlama.
- **Senaryo:** Windows → **Nasıl kullanılır:** Yol/encoding hatalarına hazır ol (#46 açık); WSL'de çalıştırmak daha az sürtünmeli.

## Alternatifler
- **trader-skill (aynı yazar)** — 13F kopyalama, tarayıcı, vergi lotları ve rebalancing istiyorsan; gün içi değil yatırım araştırması.
- **TradingAgents (TauricResearch)** — LLM ajanlarıyla gerekçeli tam analiz istiyorsan; token maliyeti yüksek, gün içi hız için uygun değil.
- **freqtrade** — kripto tarafında gerçek bot, backtest ve canlı yürütme istiyorsan.
- **backtrader / vectorbt** — kendi stratejini kodlayıp ciddi backtest yapmak istiyorsan; hazır skill akışı yok.
- **Alpaca API + kendi script'in** — sadece emir yürütme ve pozisyon takibi gerekiyorsa daha az katman.
- **TradingView + Pine** — görsel, hızlı prototip ve alarm yeterliyse.
- **yfinance + pandas** — en yalın veri çekme; disiplin ve checklist senin sorumluluğunda.

## Karar özeti
- ✅ **Kullan:** Claude Code kullanıyorsan gün içi işlem disiplinini (tarama → giriş → çıkış → boyut → risk) öğrenmek, paper trading pratiği yapmak veya "işlem öncesi olasılık kontrolü" fikrini kendi araçlarına taşımak istiyorsan.
- ❌ **Kullanma:** Otomatik para kazandıran bot, sinyal servisi, ABD dışı/kripto kapsamı, garantili avantaj veya aktif bakım-güncelleme bekliyorsan. Tek commit'lik bir yayın; hata raporları yanıtsız.
