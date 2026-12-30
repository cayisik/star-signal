# baku — Ajanların Blender sahnelerini arayüz açmadan düzenlemesini sağlayan araç

**Repo:** https://github.com/anomalyco/baku · **Dil:** Rust · **Lisans:** GPL-3.0-or-later

## Ne işe yarar?
Baku, yapay zekâ ajanının Blender sahnesini pencere açmadan düzenlemesini sağlar. Ajan, Python yerine Baku'nun sınırlı betik dili Psychoscript'i kullanır; Blender arka planda açık kaldığı için küçük değişikliklerde yeniden başlamaz. Komut satırı veya MCP ile bağlanır. Sahnenin anlık kopyasına dönebilir, kare ya da kontrol sayfası üretebilir.

Baku'da sahneyi düzenleyen süreç ile resmi üreten ekran kartı süreci ayrıdır. Bu yüzden ekran kartı takılırsa açık sahne ve geri alma geçmişi korunabilir. Aynı bilgisayarda birden fazla dosyayı düzenleyebilir, ekran kartı boşalana kadar bir işi bekletebilirsin. `job.wait` ve `job.cancel` komutları uzun görüntü işlerini tek tek yönetir.

Psychoscript bütün Blender eklentilerini çalıştıran yeni bir Python değildir. Belirli nesne, malzeme, ışık ve animasyon işlerine izin veren sınırlı bir dildir. Bu sınır güvenlik sağlar ama hazır betiğin değişmeden çalışmasını beklememelisin.

## Kullanım alanları
- Ürün sahnesinde farklı kamera açılarını denemek.
- Ajana modeli adım adım düzelttirmek.
- Aynı sahneyi değişik malzeme ve ışıkla karşılaştırmak.
- Kısa animasyonun karelerini arka planda üretmek.
- Birkaç Blender dosyasını ayrı oturumlarda işlemek.
- Dört ayrı kamera açısını tek kontrol sayfasında görmek.
- Uzak bilgisayardaki sahnenin değişimlerini yalnız izlemek.
- Ekran kartı meşgulken başka Blender dosyasında düzenlemeye devam etmek.

## Avantajlar
- **Hızlı tekrar:** sahne ve ekran kartı işçisi açık kaldığı için her adımda baştan yükleme yapılmaz.
- **Sınırlı yetki:** ajan rastgele Python çalıştırmaz, belirli bir dil kullanır.
- **Geri dönüş var:** hatalı değişiklikten sonra anlık kopyaya dönülebilir.
- **Düzenleme ve görüntü ayrı:** görüntü işçisi çökse bile sahne ve geri alma geçmişi kalır.
- **Linux, Windows x64 ve Apple silicon Mac** destekleniyor.
- **Oturum tekrar açılınca kimlik korunuyor:** aynı istek anahtarı 24 saat içinde kullanılınca yarıda kalan ajan yanlışlıkla ikinci boş sahne oluşturmaz.
- **İzin sınırı açık:** ajanın eriştiği komutlar ve sahne şeması araç üzerinden sorgulanabiliyor; tahmin edilen Python çağrısına güvenmek gerekmiyor.
- **Kontrol sayfası yapılabiliyor:** birkaç kareyi ayrı ayrı açmak yerine ışık, kamera ve boşlukları tek resimde karşılaştırabiliyorsun.
- **CPU seçeneği kalıyor:** uygun ekran kartı yoksa Cycles ile daha yavaş ama ayrı görüntü alma yolu var.
- **Görüntü sırası düzenlenmiş:** varsayılan ekran kartı sınırı iki işle başlıyor ve boş duran sıcak süreç gerektiğinde kapanıyor. Aynı kartı paylaşan birkaç proje için bu sıra, rastgele bellek hatasından daha okunur.

## Dezavantajlar
- **Python betiklerin doğrudan çalışmaz:** mevcut eklenti ve otomasyonları Psychoscript'e uyarlamak gerekir.
- **Canlı simülasyon sınırlı:** pişirilmemiş kumaş, parçacık ve katı cisimler ayrı ekran kartı sürecinde reddediliyor.
- **GLTF aktarımında açık hatalar:** kemik yönü ve çok hedefli yüz animasyonu bozulabiliyor ([#713](https://github.com/anomalyco/baku/issues/713), #712).
- **Bulut harcama sınırı aşılabilir:** kademeli büyütmede sınırın işçi başına uygulandığı bildirilmiş ([#704](https://github.com/anomalyco/baku/issues/704)).
- **Kaydetmek sana kalıyor:** kısa ömürlü oturum kapanabilir, kaydedilmemiş iş kaybolabilir.
- **GPL lisansı,** değiştirilmiş sürüm dağıtırken kaynak koşulları getirir.
- **Geçici oturum kaydı kolayca unutulur:** isimsiz oturum on dakika kullanılmayınca kapanabilir. Ajan "iş tamam" demeden önce `.blend` dosyasını gerçekten kaydetmelidir.
- **GLTF hataları sessiz görünebilir:** sahnenin iyi durması, oyunda kemik veya yüz hareketinin doğru taşındığını göstermez. Hedef motor testi zorunlu.
- **Bulut ölçeklemesi para riskidir:** her çalışan için ayrı uygulanan harcama sınırı toplamda beklenenden yüksek olabilir; yalnız Baku'daki değere güvenme.
- **Ek uygulama öğrenmek gerekir:** Baku yalnız Blender'a bağlanan küçük düğme değildir. Oturum, anlık kopya, iş ve görüntü komutları arasındaki farkı bilmeyen kişi beklenmedik dosya durumu yaşayabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **1.774** · Fork: **98** · Açık issue/PR: **51** · Son commit: [2026-12-30](https://github.com/anomalyco/baku/commit/905ff240b53d1264b9b0f93795aa8b93d795ab20) · Son sürüm: [v0.7.5](https://github.com/anomalyco/baku/releases/tag/v0.7.5) (2026-12-18) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/anomalyco/baku)
- Değerlendirme (2026-12-30): **çok aktif** — 8 Aralık 2026'da açıldı, 0.7.5 yayımlandı ve düzeltmeler hızlı. Belgeler ve kayıtlar incelendi, sahne üretilmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Dosyanın kopyasını adlandırılmış bir oturumda aç, `session.ping` ile kontrol et ve tek nesne değiştir.
- **Senaryo:** Simülasyon → **Nasıl kullanılır:** Desteklenen veriyi önce dosyaya pişir; olmazsa Cycles CPU kullan.
- **Senaryo:** Oyun modeli → **Nasıl kullanılır:** GLB'yi motorda aç, iskelet ve yüz animasyonunu gözle kontrol etmeden teslim etme.
- **Senaryo:** Bulut → **Nasıl kullanılır:** Tek işçiyle başla ve sağlayıcı panelinden de harcama sınırı koy.
- **Senaryo:** Dosya güvenliği → **Nasıl kullanılır:** Ajana asıl dosyanın kopyasını ver. Her üç değişiklikte adlandırılmış anlık kopya al ve sahneyi bilgisayarda aç.
- **Senaryo:** Kamera çalışması → **Nasıl kullanılır:** Önce tek kareyi 25 örnekle çıkar. Açı onaylandıktan sonra bütün kareyi yüksek kaliteye geçir; ışık testinde tam filmi bekleme.
- **Senaryo:** İzlenebilir değişiklik → **Nasıl kullanılır:** Ajana "sahneyi güzelleştir" deme. Tek malzeme, tek ışık ve ölçü değişikliği ver, sonra `inspect` çıktısını önceki kopyayla karşılaştır.
- **Senaryo:** GLB teslimi → **Nasıl kullanılır:** Dört boş hareket hazırla: duran, dönen, yürüyen ve yüz ifadesi olan. Bunların hepsi hedef motorda çalışmadan modeli kabul etme.
- **Senaryo:** İkinci ajan → **Nasıl kullanılır:** İki ajana aynı oturum adını verme. Her iş için ayrı sahne kullan, sonunda dosyayı kaydedip birleştirme işini tek ajana bırak.

## Alternatifler
- **bob** — Blender kurmadan ajanla basit model ve görüntü üretmek istiyorsan.
- **Blender Python API** — Hazır eklentilerini ve tam denetimi koruyacaksan.
- **Blender arayüzü** — Modeli elle şekillendireceksen.
- **sculta** — Blender dosyası değil, ajan için ayrı bir küçük 3B motor istiyorsan.
- **BlenderKit** — Asıl amacın hazır model ve malzeme bulmaksa.

## Karar özeti
- ✅ **Kullan:** Ajanın aynı Blender sahnesinde çok sayıda küçük, geri alınabilir değişiklik yapmasını istiyorsan.
- ❌ **Kullanma:** Python eklentilerine bağlıysan, iskeletli GLTF teslim edeceksen veya sahneyi elle kuracaksan.
