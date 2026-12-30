# inference-optimization — Dil modeli çıkarımını hızlandırma teknikleri için arama kütüphanesi

**Repo:** https://github.com/lxe/inference-optimization · **Dil:** JavaScript · **Lisans:** CC0-1.0

## Ne işe yarar?
inference-optimization, dil modellerini daha hızlı ve az kaynakla çalıştırma tekniklerini toplayan aranabilir bir kaynaktır. Makale, yazılım ve deneylerden derlenen her kayıtta uygulama, ölçüm, koşul ve ödünler anlatılır. Başarısız denemeler de bulunur. Tarayıcıdan, Markdown dosyalarından veya herkese açık API'den okunabilir; modeli kendi başına hızlandırmaz.

Kayıtlar yalnız "daha hızlı" cümlesi vermez. Ön bilgi olarak hangi donanımda, hangi modelde ve hangi darboğazda ölçüldüğünü taşır. Sorunun bellek mi, kelime üretimi mi, birlikte çalışan kullanıcı sayısı mı olduğunu bilmeden aynı tekniği uygulamak yanlış sonuç verebilir.

Dosyaları web sayfasından veya doğrudan Markdown'dan okuyabilirsin. Yerel tarayıcı bu dosyalardan SQLite araması oluşturur; veri kaynağı değiştiğinde arama dizinini yeniden kurman gerekir. Kendi model sunucunu değiştiren bir araç değildir.

## Kullanım alanları
- Kendi donanımına uygun bir teknik aramak.
- Önbellek ve niceleme yöntemlerinin ödünlerini öğrenmek.
- Bir hız iddiasının hangi koşulda ölçüldüğünü bulmak.
- Araştırma ajanına kaynaklı teknik dizin vermek.
- Yavaş yanıtın ağ mı, model mi, kuyruk mu kaynaklı olduğunu ayırmaya hazırlanmak.
- Yayımlanmış hız iddiasında karşılaştırılan model ve kartı bulmak.
- Ekipteki geçmiş performans deneylerini kısa bir seçim notuna dönüştürmek.

## Avantajlar
- **Olumsuz sonuç da var:** işe yaramayan yolu yeniden denemekten kaçınabilirsin.
- **Donanım süzgeci:** H200 gibi belirli kartlara göre arama yapılabiliyor.
- **Dosyalar okunabilir:** site kapansa bile Markdown kopyası kullanılabilir.
- **CC0 lisansı,** özgün içerik ve kodun yeniden kullanımını serbest bırakıyor.
- **Teknik ve kaynak ayrı duruyor:** yöntem açıklamasını sonradan düzelten kişi, özgün makaleyi değiştirmeden yorumunu ve donanım bilgisini yenileyebiliyor.
- **Alan araması yapılabiliyor:** API, donanım, model, sınıf veya kaynak adını birlikte süzüyor. Yüzlerce dosyayı elle taramak gerekmiyor.
- **Eksik ilişki de öğretici:** açıkça bağlanamayan bir PR numarası veya kaynak uydurulmuyor. Araştırmacı boş kalan yeri kendi tamamlaması gerektiğini görüyor.
- **Düz metin korunuyor:** web sitesi çalışmasa bile dizini Git ile saklamak ve değişikliğini satır satır görmek mümkün.
- **Yalnız başarılı tarif yok:** işe yaramayan deney, neden yeniden denenmemesi veya başka koşulda denenmesi gerektiğini açıklıyor.
- **Başka araca bağlanabilir:** herkese açık API JSON döndürdüğü için kendi kaynak listende veya araştırma ajanında aynı süzgeçleri kullanabilirsin.

## Dezavantajlar
- **Sonuçlar doğrudan kıyaslanamaz:** model, parti boyutu ve donanım farklı olabilir.
- **Çalıştırma aracı değildir;** vLLM veya başka motoru ayrıca kurarsın.
- **Üçüncü taraf hakları sürer:** CC0 alıntılanan makale ve kodu kapsamaz.
- **README kısa:** kayıt sayısı ve doğrulama yöntemi ana sayfada ayrıntılı değil.
- **Yerel arama Node.js 22.12+ ister;** Markdown değişince dizin yeniden kurulmalı.
- **En çok yıldız alan yöntem senin sorununu çözmeyebilir:** arama hızı yararlıdır ama önce kendi yavaşlayan bölümünü ölçmek zorundasın.
- **Kaynaklar değişir:** projenin commit'i veya makale sürümü güncellenmişse eski rakamı bugünkü kod için geçerli sayma.
- **Kod kopyası yok:** kaydın kısa tarifi, onu üretim sunucusunda güvenle ve aynı kaliteyle çalıştırmak için bütün adımları içermez.
- **Yüzdeler birlikte toplanamaz:** iki ayrı hızlandırma aynı darboğazı azaltıyorsa sonuç, tek tek verilen iki yüzdenin toplamı değildir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **608** · Fork: **104** · Açık issue/PR: **1** · Son commit: [2026-12-22](https://github.com/lxe/inference-optimization/commit/b1bb9ce37775a35651ed3dbb9c5c7b1ef251afd1) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/lxe/inference-optimization)
- Değerlendirme (2026-12-30): **aktif olarak kullanılabilir** — 9 Aralık 2026'da açıldı, son değişiklik 22 Aralık. README incelendi, teknik kayıtların doğruluğu tek tek sınanmadı.

## Best practices
- **Senaryo:** Teknik seçmek → **Nasıl kullanılır:** Önce darboğazını ölç; bellek sorunu varsa yalnız hız kazancına bakma.
- **Senaryo:** Kaynak doğrulamak → **Nasıl kullanılır:** İddianın özgün deneyinde model, donanım, parti ve gecikme türünü kontrol et.
- **Senaryo:** Deneme → **Nasıl kullanılır:** Tek değişiklik yap, aynı istemlerle kaliteyi ve hızı birlikte karşılaştır.
- **Senaryo:** İlk ölçüm → **Nasıl kullanılır:** Yanıt süresini gönderme, hazırlık ve ilk sözcük bölümlerine ayır. En büyük payı bulmadan dizindeki en sıra dışı yönteme zaman harcama.
- **Senaryo:** Süzme → **Nasıl kullanılır:** Donanım, model büyüklüğü ve eşzamanlı istek sayısını not et. Yalnız aynı ekran kartı adını taşıyan sonucu kendi işine taşımak yetmez.
- **Senaryo:** Kaynak kontrolü → **Nasıl kullanılır:** Tekniğin orijinal tablosundaki hızın yanında kalite, bellek ve hata sayısını da ara. Sonucu dizindeki kısa özetten yeniden anlatma.
- **Senaryo:** Küçük deney → **Nasıl kullanılır:** Tek ayar değiştir, aynı 50 isteği üç kez çalıştır ve ortanca ile en kötü süreyi birlikte yaz. Ağırlık ve kod sürümünü sakla.
- **Senaryo:** Ekip raporu → **Nasıl kullanılır:** Denediğin fakat bıraktığın yöntemi de neden ve tarihle yaz. Altı ay sonra yeni kişi aynı uzun denemeyi bilmeden yeniden başlatmasın.
- **Senaryo:** Yerel dizin → **Nasıl kullanılır:** Bir Markdown değiştirince `npm run catalog` çalıştır, sonra arama sonucunun yeni kaydı gerçekten gösterdiğini gör.
- **Senaryo:** Kaliteyi koruma → **Nasıl kullanılır:** Hızlanan sistemin kısa, uzun ve çok dilli yanıtlarını eskiyle kör karşılaştır. Aynı hız kazancı için cevap doğruluğu düşüyorsa kaydı "başarılı" diye işaretleme.
- **Senaryo:** Bağlantı eskimesi → **Nasıl kullanılır:** Üç ayda bir kullandığın kayıtların kaynak adresini aç. Sayfa taşınmışsa commit veya makale sürümünü bul, yalnız aynı başlıklı yeni belgeye geçme.

## Alternatifler
- **pretrain-index** — Model çalıştırma değil, ön eğitim teknikleri arıyorsan.
- **vLLM belgeleri** — Tek bir motoru kurup ayarlayacaksan.
- **Nsight Systems** — Kendi iş yükünde zamanın nereye gittiğini ölçeceksen.
- **vLLM Performance Dashboard** — Belirli vLLM ayarlarını yayımlanmış ölçümle takip etmek istiyorsan.
- **MLPerf Inference** — Geniş ve standart koşullu donanım karşılaştırması arıyorsan.

## Karar özeti
- ✅ **Kullan:** Denemek istediğin hızlandırma tekniğinin kaynağını ve başarısız olduğu koşulları görmek istiyorsan.
- ❌ **Kullanma:** Modeli otomatik hızlandıran paket veya kendi donanımında garantili hız oranı bekliyorsan.
