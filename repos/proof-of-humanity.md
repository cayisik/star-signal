# proof-of-humanity — Web arşivlerini ve yazım sürecini inceleyen deneysel Web4 platformu

**Repo:** https://github.com/soflomart/proof-of-humanity · **Dil:** TypeScript · **Lisans:** Apache-2.0

## Ne işe yarar?
Proof of Humanity, yapay zekâ metinleri yaygınlaşmadan önceki webi aratan Web4 deneyidir. 29 Kasım 2022'ye kadar olan arşiv sayfalarını gösterir. Yeni yazılarda ise yazım ritmine bakarak metnin insan tarafından yazılıp yazılmadığını tahmin eder. Çalışan site, planlanan protokolün ilk sürümüdür.

Çalışan sitede iki ayrı fikir birleşir. Birincisi, 29 Kasım 2022'den önce yakalanmış sayfaları arar. İkincisi, yeni içeriği insanın yazıp yazmadığını yazım ritmine bakarak puanlar. Arşiv tarihi gerçek bir yakalama kaydından gelir; insan puanı ise tahmindir. Bu iki sonucu aynı güvenle okumamalısın.

İlk aramada kareye sekiz kez dokunursun. Sunucu aradaki süreleri değerlendirip 12 saatlik rastgele bir ad verir. Yeni yazıda duraklama, düzeltme ve tuş aralığı da puana girer. Yapıştırılan metin reddedilebilir. Bu durum, başka programda yazdığı metni getiren gerçek kişiyi de engelleyebilir.

Arama sonucu tek yerden gelmez. Site dizini Internet Archive'dan, madde geçmişi Wikipedia'dan, tartışmalar Hacker News ve Stack Exchange'den alınır. Eski görünen bir sayfanın bağlantısına basınca daha yeni başka bir sayfaya geçebilirsin. Araştırmada bu yüzden yalnız sitenin adını değil, açtığın her sayfanın üst çubuktaki yakalama gününü ayrı yazmalısın.

## Kullanım alanları
- Eski web sitesini yılına göre bulmak.
- 2022 öncesi kaynakları aramak.
- Yazım ritmiyle insan kontrolünü incelemek.
- Bot engelleme tasarımını denemek.
- 1996 ile 2022 arasında aynı sitenin görünüşünü karşılaştırmak.
- ChatGPT öncesindeki tartışma ve ansiklopedi sayfasını bulmak.
- Yapay zekâ tarayıcısına 403 yanıtı veren düzeni incelemek.

## Avantajlar
- **Gerçek arşiv kullanır:** Internet Archive, Wikipedia, Hacker News ve Stack Exchange bağlanmış.
- **Tarih görünür:** açılan sayfanın hangi günden kaldığı üst çubukta yazıyor.
- **Yazılan harf kaydedilmiyor:** kontrol yalnız tuş zamanlarını topladığını belirtiyor.
- **Beta sınırı açık:** şimdiki ürün ile planlanan protokol ayrı tabloda.
- **Son iyi arşiv aranıyor:** boş veya park edilmiş sayfa yerine tarihten önceki içerikli yakalama seçilmeye çalışılıyor.
- **Hesap ve yüz taraması istemiyor:** beta denemesi e-posta, parmak izi veya kamera olmadan geçici adla başlıyor.
- **Sunucu puanı yeniden hesaplıyor:** yalnız tarayıcıdan gelen "insan" sonucuna güvenmek yerine ham zaman kaydını tekrar değerlendiriyor.
- **Tasarım belgeleri açık:** tehdit modeli, mimari ve planlanan kurallar kodla birlikte duruyor. Eksik kalan parçaları ayrı inceleyebiliyorsun.

## Dezavantajlar
- **İnsan olduğunu kanıtlamaz:** sekiz dokunuş basit betiği durdurur, kararlı saldırganı durdurmaz.
- **Gerçek yazarı reddedebilir:** ekran okuyucu, sesli yazma veya farklı yazım alışkanlığı puanı etkileyebilir.
- **Tam metin araması yok:** Web sekmesi site adı ve açıklamasını arıyor.
- **Arşiv kusursuz değil:** sayfa 3–10 saniyede açılabilir, içindeki bağlantı 2022 sonrasına gidebilir.
- **Kod tek gün değişmiş:** 14 Aralık'tan beri ana dalda bakım görünmüyor.
- **Yazım zamanı kişisel veri olabilir:** harfler alınmasa da bir kişinin ritmi başka kayıtlarla eşleştirilebilir. Saklama süresini ayrıca incelemelisin.
- **Tarayıcı adına bakmak yetmez:** kendini sıradan Chrome diye tanıtan bir bot 403 engelini aşmayı deneyebilir.
- **2022 öncesi de tamamen insan yazısı değildir:** otomatik çeviri, spam ve makine üretimi metin o tarihten önce de vardı.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **21** · Fork: **2** · Açık issue/PR: **6** · Son commit: [2026-12-14](https://github.com/soflomart/proof-of-humanity/commit/94ed202b7b518b77e178481900e6085fc6f6d987) · Son sürüm: yok · Son push: 2026-12-21 · Arşiv: hayır · [GitHub](https://github.com/soflomart/proof-of-humanity)
- Değerlendirme (2026-12-30): **durgun** — 14 Aralık 2026'da açıldı ve aynı gün son kez değişti; resmî sürüm yok. Belgeler incelendi, insan testi yapılmadı.

## Best practices
- **Senaryo:** Eski kaynak → **Nasıl kullanılır:** Üst çubuktaki tarihi not al ve aynı adresi Wayback Machine'de doğrula.
- **Senaryo:** Kendi sitesi → **Nasıl kullanılır:** Puanı tek başına engelleme nedeni yapma, insan itirazı için yol bırak.
- **Senaryo:** Erişilebilirlik → **Nasıl kullanılır:** Klavye, sesli yazma ve ekran okuyucu kullanan kişilerle ayrı deneme yap.
- **Senaryo:** Eski sayfa → **Nasıl kullanılır:** Başlık, yakalama saati ve özgün adresi birlikte kaydet. Sayfanın tarihi ile yazının ilk yayın tarihini aynı şey sanma.
- **Senaryo:** Kaynak doğrulama → **Nasıl kullanılır:** Aynı iddiayı iki arşiv veya kitapta ara. Eski olması bilginin doğru olduğunu göstermez.
- **Senaryo:** İnsan testi → **Nasıl kullanılır:** Aynı kişiye telefon, dış klavye ve ekran klavyesiyle deneme yaptır. Büyük puan farkı varsa tek eşik koyma.
- **Senaryo:** Yapıştırma → **Nasıl kullanılır:** Kendi yazdığın metni başka editörden getirip sonucu gör. Yazar engelleniyorsa inceleme isteyebileceği yol ekle.
- **Senaryo:** Gizlilik → **Nasıl kullanılır:** Zaman kaydını, takma adı ve gönderiyi ne kadar sakladığını koddan kontrol et. Kendi sitende gerekmeyen ham kaydı tutma.
- **Senaryo:** Yayın → **Nasıl kullanılır:** "İnsan kanıtı" yerine "yazım ritmi tahmini" de. Kullanıcıya hata olabileceğini ve başka doğrulama yolunu göster.
- **Senaryo:** Engel sınaması → **Nasıl kullanılır:** Kendi sitene benzer kural koyacaksan Googlebot, yedekleme aracı ve erişilebilirlik hizmetini ayrı dene. Genel "bot" yasağı, istediğin arama trafiğini de kesebilir.
- **Senaryo:** Proje okuma → **Nasıl kullanılır:** Yol haritasındaki protokolü çalışan özellik sanma. Beta tablosundaki kod yolunu aç, ilgili işlevin gerçekten bulunup bulunmadığını kontrol et.
- **Senaryo:** Kısa yazı → **Nasıl kullanılır:** Birkaç sözcüğün ritmiyle hüküm verme. Puanı yalnız ek inceleme işareti olarak kullan; ceza veya sınav notuna çevirme.

## Alternatifler
- **Wayback Machine** — Belirli bir adresin bütün arşiv geçmişine bakacaksan.
- **Cloudflare Turnstile** — Sitede basit bot ve form spamini azaltmak yeterliyse.
- **WebAuthn** — İnsanlığı değil, hesabın sahibini güvenle doğrulayacaksan.
- **Perma.cc** — Araştırma veya mahkeme belgesinde bağlantının kalıcı kopyasını saklayacaksan.
- **ALTCHA** — Kişi kimliği istemeden formda açık kaynak spam koruması kuracaksan.

## Karar özeti
- ✅ **Kullan:** Eski webi gezmek veya yazım ritmi kontrolünün sınırlarını incelemek istiyorsan.
- ❌ **Kullanma:** Kimlik, sınav veya yazarlık hakkında kesin karar vereceksen.
