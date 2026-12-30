# quant-trading-math — Nicel işlem matematiğini Python örnekleriyle öğreten rehber

**Repo:** https://github.com/51bodila/quant-trading-math · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Bu repo, nicel al-sat stratejilerinin temel matematiğini 10 seviyede ve 50 formülde öğretir. Her formül için sade anlam, hesaplı örnek, mülakat sorusu ve test edilmiş bir Python işlevi var. `qtmath-check` komutu günlük getiri dosyanı okuyup sonucun şans olup olamayacağını sorgular. MCP sunucusu ise yapay zekâ ajanının hesabı kafadan değil bu işlevlerle yapmasını sağlar.

Seviyeler olasılıkla başlayıp istatistik, doğrusal cebir, eniyileme ve zaman serisinden geçer; sonra rastlantısal süreçler, opsiyonlar, risk, piyasa yapısı ve strateji araştırmasına ulaşır. Her seviye beş formül ve ayrı bir Python dosyasıdır. README'deki örnek ders niteliğinde: aynı 1,18 Sharpe oranı tek fikir denendiyse "umut verici ama kanıtlanmamış" görünür, 50 denemenin en iyisiyse "avantaj kanıtı yok" sonucuna düşer.

Repo yatırım tavsiyesi değil, yanlış sonucu fark etmeye yarayan bir çalışma kitabıdır. Özellikle çok sayıda stratejiyi deneyip yalnız en parlak sonucu göstermenin insanı nasıl yanıltacağını somut sayılarla anlatır.

## Kullanım alanları
- Nicel analist mülakatına çalışmak.
- Bir geri testin istatistiksel olarak ne kadar zayıf olduğunu görmek.
- Opsiyon fiyatı, Kelly oranı ve riske maruz değeri hesaplamak.
- Claude, Codex veya Cursor'a doğrulanmış finans hesapları vermek.
- Çok sayıda strateji denemenin yarattığı yanılgıyı öğretmek.
- `import qtmath` ile küçük hesapları kendi geri test koduna eklemek.
- İki hissenin birlikte hareketini ve yarı ömrünü ders verisiyle incelemek.

## Avantajlar
- **Öğrenme ve kod bir arada:** formülü okuyup aynı işlevi hemen çalıştırabilirsin.
- **Kapsamlı test:** README 152 işlev ve 226 test sayıyor.
- **Hafif:** yalnız numpy ve scipy istiyor, API anahtarı gerekmiyor.
- **Şansı hesaba katar:** `--trials 50` ile en iyi denemeyi seçmenin etkisi düzeltilir.
- **MIT lisanslı.**
- **Her formül para sorusuna bağlanıyor:** yalnız simgeler değil, sayılarla çözülmüş örnek ve mülakatta nasıl sorulduğu da var.
- **MCP araçlarında birim yazıyor:** yaklaşık 150 işlevin açıklaması formül ve örnek içeriyor; ajan hangi girdiyi beklediğini görebiliyor.
- **Tek sütunlu veri yeter:** günlük getirileri CSV olarak vermek, ilk kontrol için karmaşık bağlantı kurmaktan kolay.
- **Kararın gerekçesi görünür:** rapor yalnız Sharpe değil, düşüş süresi, en büyük kayıp ve gereken veri uzunluğunu da sıralıyor.
- **Zor hata kolay cümleyle anlatılıyor:** %5 eşiğinde 20 ayrı geri test yaptığında en az birinin şans eseri iyi görünme ihtimali yaklaşık %64; bu örnek çoklu denemenin tehlikesini akılda bırakıyor.

## Dezavantajlar
- **Kontrol aracı kandırılabiliyor:** aynı satırlar iki kez verilince karar "umut verici"den "gerçek"e çıkıyor; düzeltme [PR #10](https://github.com/51bodila/quant-trading-math/pull/10)'da bekliyor.
- **Kuyruk riski eksik hesaplanabilir:** aynı PR, 99 sakin gün ve bir %10 kayıpta beklenen kaybın yanlışlıkla %0 çıktığını gösteriyor.
- **Görsel ile kod uyuşmuyor:** formül sayfasındaki yarı ömür hesabı eski ([#4](https://github.com/51bodila/quant-trading-math/issues/4)).
- **Veri hatasını göremez:** geleceğe bakma, unutulan komisyon ve piyasa değişimi kontrol dışı.
- **Bakım yavaş:** 10 Aralık'tan beri ana dal değişmemiş, düzeltmeler PR olarak duruyor.
- **İşlem sistemi değil:** veri çekmez, emir göndermez.
- **"Gerçek" sözü fazla güçlü:** istatistiksel kontrol, stratejinin gelecekte para kazanacağını göstermez; bu etiketi yatırım kararı gibi okuma.
- **Bazı uç değerlerde kesir hatası var:** eşit getiriler ve küçük kuyruklar için ikinci bir düzeltme önerisi de bekliyor (PR #7).
- **Formüller piyasayı sadeleştirir:** Black–Scholes sabit oynaklık varsayar, küçük örnekler ise emir gecikmesi ve likiditeyi taşımaz.
- **Kurulum doğrudan GitHub'dan:** yeni kopya farklı sonuç verebilir; dersin veya raporun yanında commit numarasını sakla.
- **Güncel düzeltmeler henüz pakette değil:** kaynak kodu inceleyebiliyor olsan da `pip` komutu ana dalı kurar; bekleyen bir PR'daki doğru hesabı otomatik almazsın.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **4.212** · Fork: **909** · Açık issue/PR: **9** · Son commit: [2026-12-10](https://github.com/51bodila/quant-trading-math/commit/19e52378e8ac499bd833d51c35bb6efbadf4315c) · Son sürüm: yok · Son push: 2026-12-10 · Arşiv: hayır · [GitHub](https://github.com/51bodila/quant-trading-math)
- Değerlendirme (2026-12-30): **durgunlaşmış** — 9 Aralık 2026'da açıldı, son değişiklik ertesi gün. Yıldızı yüksek, ama bilinen hesap hataları açık. MCP dosyasının güncel sürümü sözdizimi denetiminden geçti; testler tarafımızdan çalıştırılmadı.

## Best practices
- **Senaryo:** Ders → **Nasıl kullanılır:** Aynı getiriyi `--trials 1` ve `--trials 50` ile çalıştırıp karardaki farkı tartış.
- **Senaryo:** Strateji kontrolü → **Nasıl kullanılır:** Yinelenen satırları temizle, denediğin bütün varyasyonları say ve sonucu ikinci bir kütüphaneyle doğrula.
- **Senaryo:** Kuyruk riski → **Nasıl kullanılır:** PR #10 birleşene kadar geçmiş beklenen kaybı küçük bir örnekte elle hesapla.
- **Senaryo:** Ajan kullanımı → **Nasıl kullanılır:** MCP ile çağrılan işlevi ve birimleri yanıtta göstertip oran ile yüzdeyi karıştırmasını önle.
- **Senaryo:** İlk hafta → **Nasıl kullanılır:** Sırayla olasılık ve istatistik seviyelerini çöz; cevabı açmadan önce aynı işlemi kâğıtta yap ve sonra Python sonucuna bak.
- **Senaryo:** Veri hazırlama → **Nasıl kullanılır:** Getiri 0,01 ise yüzde bir demektir; 1 yazmanın sonucu yüz kat değiştireceğini örnek CSV'de göster.
- **Senaryo:** Hesap karşılaştırma → **Nasıl kullanılır:** Opsiyon fiyatı ve deltayı başka kitaplıkta tekrarla, fark varsa gün sayısı ve faiz varsayımını kontrol et.
- **Senaryo:** Gerçek portföy → **Nasıl kullanılır:** Raporu tek başına kullanma. Komisyon, fiyat farkı, gecikme ve ulaşılabilir işlem miktarını eklediğin ayrı geri testi göstermeden sermaye artırma.
- **Senaryo:** Ders sunumu → **Nasıl kullanılır:** Önce rastgele üretilmiş 50 getiri dizisi içinden en iyisini seç. Sonra öğrencilere deneme sayısını açıklayıp kararın neden değişmesi gerektiğini sor.

## Alternatifler
- **QuantStats** — Hazır performans raporu ve grafik istiyorsan.
- **Backtrader** — Stratejiyi geçmiş veriyle simüle etmek istiyorsan.
- **freqtrade** — Kripto için çalışan bot altyapısı arıyorsan.
- **vectorbt** — Çok sayıda strateji değişkenini hızlı simüle etmek istiyorsan.
- **QuantLib** — Opsiyon ve sabit getirili ürünlerde kapsamlı, köklü hesap kitaplığı arıyorsan.

## Karar özeti
- ✅ **Kullan:** Risk ve strateji matematiğini kodla öğrenmek, sonuçlarını da sorgulayarak kullanmak istiyorsan.
- ❌ **Kullanma:** Gerçek para kararını tek komuta bağlayacaksan veya hazır al-sat botu arıyorsan.
