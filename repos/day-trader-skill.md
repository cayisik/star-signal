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
- **Tekrarlanabilir testler:** 14 test dosyası, gerçek veriden kesilmiş fixture'larla offline unittest paketi; README'deki sayılar yeniden üretilebiliyor.
- **Temiz ayrışma:** her skill tek iş yapar ve `trader/` klasörü üzerinden birbirine akar (scanner → news → entry → exit → timemachine → budget → risk → broker); 34 açık PR topluluk katkısı olduğunu gösteriyor.
- **Dürüst fine print:** yatırım tavsiyesi değil, stop garanti değil, veri resmî değil, çoğu gün içi yatırımcı para kaybeder, PDT kuralı notu — bunları yazan repo az.
- MIT lisanslı, veri kaynakları halka açık ve ücretsiz; repo GitHub'da arşivli değil (arşiv işareti kullanıcı listesinde).

## Dezavantajlar
- **Bakım kanıtı yok:** repo 20 Ekim 2026'da **tek commit** (`3d0f4ef`) ile açılmış, o günden beri push yok, hiç release ve etiket yok. 2 ayda 12.845 yıldıza rağmen yazar hiçbir issue'ya yanıt vermemiş.
- **Issue/PR yükü:** 92 açık kayıt (58 issue + 34 PR); 58 issue'nun yalnızca ~10'unda herhangi bir yorum var, toplam 10 kayıt kapatılmış. Başlıkların çoğu "test", "trading", "Dish" gibi içeriksiz; buna karşılık gerçek hatalar yanıtsız: `trader-risk` fiyat stop'un ötesindeyken girişe PASS veriyor (#32), erken kapanışta "flat by close" alarmı 3 saat erken çalıyor (#95), Windows kurulumu (#46) ve Claude Desktop'ta iç içe zip reddi (#104).
- **Sadece ABD hisseleri:** ~5.900 sembol, 1–5 dakikalık barlar. Kripto, forex, ABD dışı piyasa ve opsiyon yok (kripto desteği yalnızca açık bir PR talebi, #99).
- **Resmî olmayan veri:** Yahoo'nun grafik endpoint'i gecikebilir, değişebilir veya rate limit yiyebilir; tarayıcı tick değil bar okur.
- **Time Machine bir simülasyon:** son 60 günün kendi barlarından üretiliyor; bilanço, işlem durdurma veya haber şoku gibi rejim değişimlerini modellemez. "Olasılık" değil, gerçeklik kontrolü.
- **Broker yolu ek kurulum ister:** Alpaca MCP sunucusu gibi bir bağlayıcı gerekiyor; canlıya geçmek ayrı bir risk kararı. Ayrıca risk kontrolündeki #32 hatası yüzünden canlıya geçmeden stop mantığını kendin doğrulamalısın.
- **Tek kişilik proje (bus factor 1)** ve iki ayda 12.8K yıldız — ilgi hype kaynaklı; sürdürülebilirliği belirsiz.
- **Claude'a bağlı format:** Python araçları başka ajanlarda çalışır ama akış SKILL.md talimatlarına bağlı; başka bir CLI'da elle yürütmen gerekir. Claude Desktop'ta zip'li fixture'lar yüzünden kurulum sorun çıkarabiliyor (#104).

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **12.845** · Fork: **3.127** · Açık issue/PR: **92** (58 issue + 34 PR) · Son push: 2026-10-20 · Son sürüm: **yok** (release yok) · GitHub `archived`: **false**
- Son commit: **2026-10-20** (tek commit, `3d0f4ef`) · Yıldız: **12.845** · Açık issue: **92** · Kapatılan kayıt: 10 · Son sürüm: **yok** · Dosya: 85 (~1,1 MB, 24 `.py`, 14 test dosyası)
- Değerlendirme: **durgun** — tek seferlik yayın; içerik olgun ama 2 aydır push yok, issue yanıtı yok, release yok

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Klonla, `python3 -m unittest discover -s tests -v` ile testleri çalıştır, sonra README'deki TSLA örneğini (19 Ekim 2026, seed 19) kendi makinende yeniden üret. Sayılar tutuyorsa araçlara güvenebilirsin.
- **Senaryo:** "Bu kurulum gerçekten kazandırıyor mu?" → **Nasıl kullanılır:** Time Machine'i kendi kuralınla çalıştır; hedef/stop oranı yazı turaya yakınsa işlem yapma. Bu, paketin en değerli çıktısı.
- **Senaryo:** Canlıya geçmeden disiplin kurmak → **Nasıl kullanılır:** `"paper": true` ve `"pdt_guard": true` bırak, broker aracını Claude'da "Needs approval" yap, risk limitlerini `config.json`'a yaz; bir hafta paper sonuçlarını kaydet. Canlıya geçmeden önce #32'deki risk hatasını kendi senaryonla test et.
- **Senaryo:** SEC araçlarını kullanmak → **Nasıl kullanılır:** `trader/config.json` içine `"sec_user_agent": "Ad Soyad e-posta"` koy (veya `SEC_USER_AGENT`); EDGAR kimliksiz isteği reddeder.
- **Senaryo:** Sadece araştırma, emir yok → **Nasıl kullanılır:** Yalnızca `trader-scanner`, `trader-news`, `trader-timemachine` ve `trader-analyst` kur; `trader-broker`'ı hiç bağlama.
- **Senaryo:** Windows / Claude Desktop → **Nasıl kullanılır:** Yol/encoding hatalarına (#46) ve iç içe zip sorununa (#104) hazır ol; klasörleri elle kopyalamak veya WSL kullanmak daha az sürtünmeli.

## Alternatifler
- **trader-skill (aynı yazar)** — 13F kopyalama, tarayıcı, vergi lotları ve rebalancing istiyorsan; gün içi değil yatırım araştırması.
- **TradingAgents (TauricResearch)** — LLM ajanlarıyla gerekçeli tam analiz istiyorsan; token maliyeti yüksek, gün içi hız için uygun değil.
- **freqtrade** — kripto tarafında gerçek bot, backtest ve canlı yürütme istiyorsan.
- **backtrader / vectorbt** — kendi stratejini kodlayıp ciddi backtest yapmak istiyorsan; hazır skill akışı yok.
- **Alpaca API + kendi script'in** — sadece emir yürütme ve pozisyon takibi gerekiyorsa daha az katman.
- **TradingView + Pine** — görsel, hızlı prototip ve alarm yeterliyse.
- **yfinance + pandas** — en yalın veri çekme; disiplin ve checklist senin sorumluluğunda.

## Karar özeti
- ✅ **Kullan:** Claude Code kullanıyorsan gün içi işlem disiplinini (tarama → giriş → çıkış → boyut → risk) öğrenmek, paper trading pratiği yapmak veya "işlem öncesi olasılık kontrolü" fikrini kendi araçlarına taşımak istiyorsan. MIT, sıfır kurulum ve offline test paketi hâlâ değerli.
- ❌ **Kullanma:** Otomatik para kazandıran bot, sinyal servisi, ABD dışı/kripto kapsamı, garantili avantaj veya aktif bakım-güncelleme bekliyorsan. Tek commit'lik bir yayın, 2 aydır yanıtsız 92 açık kayıt ve bilinen risk kontrolü hatası var.
