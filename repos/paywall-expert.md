# paywall-expert — abonelik uygulamalarında paywall (ödemeli ekran) ve fiyat kararını "yayınla / bekle / geri al" diye verip parasal gerekçesini gösteren Claude Code becerisi

**Repo:** https://github.com/adaptyteam/paywall-expert · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Paywall Expert, Claude Code (ve Codex/Cursor gibi ajanlar) içinde çalışan bir beceridir (skill): abonelik uygulamanızın paywall ekranı ile fiyat testlerini, dönüşüme değil kullanıcı başına net gelire bakarak değerlendirir ve "yayınla, bekle ya da geri al" kararı verir. Kararların arkasındaki matematik modele bırakılmaz; paketli Python hesaplayıcı (`pw.py`) başabaş noktası, gereken örneklem büyüklüğü ve anlamlılığı hesaplar, küçük örneklemde iyi görünse bile HOLD (bekle) der. Kıyaslama verileri Adapty'nin "State of Paywalls 2026" raporundan gelir ve yalnız App Store'u kapsar; proje bağımsızdır, Adapty'nin onayı yoktur.

## Kullanım alanları
- Fiyat testi kararı: `/paywall-expert test` — eski/yeni fiyat, kullanıcı ve alıcı sayısını verirsiniz, net gelir hesabıyla yayınla/bekle/geri al + gereken kullanıcı sayısını alırsınız
- Fiyat artışı toleransı: `/paywall-expert price` — fiyat yükselince kaç alıcıyı kaybederseniz yine kârlı kalırsınız
- Paywall denetimi: `/paywall-expert audit` — ekran görüntüsüne puan, sorun listesi ve yerine geçecek metin önerileri
- Yeni paywall kurma: `/paywall-expert build` — teklif, metin ve düzen önerisi üretir
- Pazar kıyası ve zayıf halka: `/paywall-expert compare` mevcut dönüşümünüzü/fiyatınızı piyasayla, `/paywall-expert next` hunideki en zayıf adımı gösterir
- App Store red riski: `/paywall-expert apple` — 23 Aralık 2026'da denetlenmiş kurallara göre inceleme reddi riskleri

## Avantajlar
- Karar ölçütü doğru: dönüşüm değil, %15 mağaza kesintisi düşülmüş kullanıcı başına net gelir; örnekteki gibi dönüşüm düşerken gelir artmış bir testi erken reddetmez, erken de yayınlamaz
- Matematik kodda, modelde değil: başabaş, örneklem ve anlamlılık `pw.py` ile hesaplanır; küçük örneklemde HOLD disiplini var
- Kanıt derecelendirmesi: A/B testine dayalı tavsiye, genelgeçer bilgiden ayrı tutulur; geçmiş kararlar `/paywall-expert log` ile saklanır, aynı fikir iki kez test edilmez
- Kişisel kurallar: `~/.paywall-expert/rules.md` dosyasına tek satırlık kurallarınız (örn. "ABD'de 4,99 doların altına inme") genel tavsiyeyi ezer; kural ve günlük güncellemelerden etkilenmez
- Hafif kurulum: hesaplayıcı Python 3.8+ ister, paket gerekmez; Claude Code eklentisi ya da düz beceri (`npx skills add adaptyteam/paywall-expert`) olarak kurulur
- Serbest soruya da cevap verir ("CPI 0,40 dolar, %8 alıyor; reklama bütçeyi artırabilir miyim?") ve yazdığınız dilde yanıtlar

## Dezavantajlar
- Çok yeni ve tek katkıcı: 24 Aralık 2026'da açıldı, aynı gün son commit; sürümü yok, 1 katkıcı — bakım ve App Store kural güncellemeleri tek kişiye bağlı
- Yalnız App Store verisi: kıyaslamalar bölge bazlıdır, ülke bazlı değil; Google Play paywall'ları için aynı kıyas geçerli değildir
- Kural riski: App Review kuralları 23 Aralık 2026 itibarıyla denetlenmiş; Apple kuralları değiştirirse beceri eski kalır, karar yine size ait
- Hesaplayıcı girdisi sizden: eski/yeni kullanıcı ve alıcı sayılarını doğru girmeniz gerekir; yanlış girdi yanlış HOLD/yayınla üretir, model bunu sezgisel düzeltmez
- Bağımlılık tek ajana: Claude Code eklentisi olarak tasarlanmış; Codex/Cursor için `npx skills add` yolu var ama asıl deneyim Claude Code komutları üzerinden
- Kıyas verisi Adapty raporuna dayanır: rapor yöntemi ve tazeliği becerinin dışındadır, fiyat kararında tek kaynak gibi kullanılmamalı

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **1234** · Fork: **77** · Açık issue: **3** · Son commit: [2026-12-24](https://github.com/adaptyteam/paywall-expert/commit/403a53cadb6864f423a3c2ad2cb1c5abd11c5bf7) · Son sürüm: yok · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/adaptyteam/paywall-expert)
- Değerlendirme (2026-12-27): **aktif** — 24 Aralık'ta açıldı ve aynı gün yoğun commit aldı; sürüm yok, tek katkıcı ve 3 açık issue ile henüz olgunluk kanıtı yok.

## Best practices
- **Senaryo:** Fiyat testi erken bitirme isteği → **Nasıl kullanılır:** `/paywall-expert test` ile eski/yeni kullanıcı-alıcı sayılarını verin; HOLD derse iki fiyatı da belirtilen kullanıcı sayısına kadar koşturun, dönüşüme bakıp erken kapatmayın
- **Senaryo:** Reklam bütçesi (CPI) kararı → **Nasıl kullanılır:** "CPI 0,40 dolar ve %8 alıyor, bütçeyi artırabilir miyim?" diye serbest sorun; cevabı net gelir hesabıyla birlikte okuyun, tek başına dönüşüme göre karar vermeyin
- **Senaryo:** Marka/fiyat tabanı kuralı → **Nasıl kullanılır:** `~/.paywall-expert/rules.md` dosyasına her kuralı ayrı satırda `- ` ile yazın; kural genel tavsiyeyi ezer, güncellemede silinmez
- **Senaryo:** Aynı fikri ikinci kez test etme riski → **Nasıl kullanılır:** Yeni test öncesi `/paywall-expert log` ile geçmiş kararlarınıza bakın; log aynı klasörde saklanır
- **Senaryo:** App Store reddini önleme → **Nasıl kullanılır:** Yayın öncesi `/paywall-expert apple` koşturun, ama kural denetimi 23 Aralık 2026 tarihli — güncel kuralları ayrıca doğrulayın

## Alternatifler
- **Adapty'nin kendi SDK/analitik araçları** — paywall'u kodla sunup deneyleri uygulama içinden koşturacaksan; bu beceri karar hesabı yapar, sunum katmanı değildir
- **RevenueCat Deneyler / paywall araçları** — çok platformlu (iOS+Android) deney ve satın alma altyapısı tek yerden istiyorsan; kıyas verisi ve HOLD disiplini onlarda hazır gelmez
- **StoreKit/App Store Connect analitiği** — yalnızca Apple'ın resmî sayıları yeterliyse; ama başabaş ve gereken örneklem hesabını kendiniz yapmanız gerekir
- **Kendi hesap tablonuz** — veriniz hassassa ajana hiç gitmesin istiyorsan; anlamlılık ve örneklem hesabını elle kurarsınız

## Karar özeti
- ✅ **Kullan:** Abonelik uygulamanın fiyat/paywall testine dönüşüme değil net gelire bakarak, hesaplayıcıyla ve HOLD disipliniyle karar vermek istiyorsan; App Store odaklı çalışıyorsan.
- ❌ **Kullanma:** Google Play ağırlıklı çalışıyorsan (kıyas verisi App Store); sürüm almış olgun bir araç, çok katkıcılı bakım ya da güncel App Review kuralı garantisi bekliyorsan; girdi sayılarından emin değilsen ve hesabı modele sezgisel düzeltmesini bırakacaksan.
