# dsh-wallpaper-engine — Wallpaper Engine duvar kağıtlarını DeepSeek Harness sohbet arayüzünün arkasına taşıyan eklenti

**Repo:** https://github.com/elysia395/dsh-wallpaper-engine · **Dil:** JavaScript · **Lisans:** MIT

## Ne işe yarar?
Bilgisayardaki Wallpaper Engine duvar kağıtlarını (Scene, Web, Video, Picture) DeepSeek Harness (DSH) web/desktop arayüzünün sohbet alanı arkasına yerleştirir. Scene ve Web duvar kağıtları gömülü MIT lisanslı WebWallGL motoruyla gerçek zamanlı WebGL ile çizilir (parçacık, iskelet, SceneScript, ses ve fare etkileşimi); başarısız olursa gömülü MP4'e veya statik kareye düşer. Yanında iOS tarzı "liquid glass" arayüz, font, maskot, hazır görünüm presetleri ve Steam Creative Workshop duvar kağıtlarını tarayıp indiren bir kütüphane getirir. Ajan için araç kaydetmez, prompt enjekte etmez; iddiasına göre model token maliyeti sıfırdır. Kurulum: `dsh plugin --profile web add dsh-plugin-wallpaper-engine` (masaüstünde `desktop`); Node.js ≥ 22.12.0, DSH 0.1/0.2/0.3 çekirdeği ve pnpm gerekir, kurulumdan önce DSH tamamen kapatılmalıdır.

## Kullanım alanları
- DSH sohbet ekranına kendi Wallpaper Engine kütüphanendeki dinamik duvar kağıtlarını arka plan yapmak (Windows/macOS/Linux tek paket)
- DSH arayüzünü "liquid glass" görünüme, özel fonta ve maskota kavuşturmak; görünüm presetlerini JSON olarak dışa/içe aktarmak
- Video duvar kağıtlarını ffmpeg ile kare hızı sınırlı önbelleğe çevirip pil/ısı tasarrufu sağlamak; pencere kapalıyken/odak dışındayken otomatik duraklatmak
- Steam Workshop'tan duvar kağıtlarını (ilk seferde QR ile Steam girişi) DSH içinden gözatıp indirmek, filtrelemek ve otomatik döngüye almak
- Yerel JPG/PNG/MP4 yükleyip duvar kağıdı yapmak; macOS'ta resmi Wallpaper Engine istemcisi olmadığından proje klasörü göstermek veya medya yüklemek
- İsteğe bağlı `dsh-pet-dshwe` evcil hayvan eklentisi ve ses spektrumu/Now Playing entegrasyonuyla arayüzü canlandırmak

## Avantajlar
- Scene duvar kağıtları için Wallpaper Engine'in arka planda çalışması gerekmez; WebWallGL sahneleri doğrudan tarayıcıda çizer ve hata durumunda kademeli geri düşer
- Agent'a hiçbir araç/prompt eklemez; ayarlar `~/.dsh-wallpaper-engine/config.json` gibi host tarafında saklanır, token maliyeti yoktur
- Kapsamlı özellik seti: filtreleme, gizleme/geri alma, otomatik döngü, sürükleme/geçiş efektleri, 3B paralaks, sistem ses spektrumu, Now Playing, isteğe bağlı çevrimiçi şarkı sözü
- Üç platformda aynı kod tabanı; npm üzerinden çoklu paket seti (ana paket + `wallpaper-engine-glass`, `-fonts`, `-fx`, `-mascot-avatar`, `-parallax` vb.) ile dağıtım
- MIT lisanslı kod ve geniş Türkçe olmayan (Çince/İngilizce) dokümantasyon: başlangıç kılavuzu, sorun giderme, mimari ve sürüm geçmişi
- Çok aktif bakım: giriş sayfasında Trendshift günlük/haftalık rozetleri, sık sürüm ve hızlı issue yanıtı

## Dezavantajlar
- Ağır bir arayüz eklentisi: bağımsız topluluk incelemesinde (v1.3.3) istemci paketi ~4,5 MB (gzip ~2,5 MB) ölçüldü; başlangıç/ilk açılış maliyeti ve GPU/CPU kullanımı tartışılıyor (#532: kaydırma sırasında CPU sıçraması, cam panelde GPU artışı, görsel bellek)
- Güvenilirlik hataları: 1.3.3 incelemesinde disk yazımı başarısızken API'nin `200/ok:true` dönmesi ve arayüzde "kaydedilemedi" uyarısı olmaması, kaydırıcı oynatılınca sayı girişinin kaybolması bildirildi; sürüm ilerledikçe ne kadarı düzeldiği doğrulanmalı
- Render uyumluluğu garanti değil: Scene sonuçları resmi Wallpaper Engine ile birebir olmayabilir; yazılımsal render/4K ortamda bulanıklık (#250), Apple Silicon'da yüksek ayarlı sahnelerde ısınma (#517), Web duvar kağıtlarında sandbox/WebGL sınırları görülebiliyor
- Application türü duvar kağıtları desteklenmez (üçüncü parti program çalıştırılmaz); macOS'ta resmi WE istemcisi yoktur, kütüphane doğrudan taranamaz
- Kurulum kısıtları: DSH tamamen kapalıyken kurulmalı, doğru profil (`web`/`desktop`) seçilmeli, Node ≥ 22.12 ve pnpm şart; ffmpeg dönüştürme, Steam Workshop indirme ve isteğe bağlı şarkı sözü dış servislere bağlı — tamamen çevrimdışı değil
- Duyarlı tasarım ve erişilebilirlik zayıf noktaları: dar ekranlarda (≤600px) sekmeler sıkışıyor, klavyeyle sekme geçişi yok; tema/duvar kağıtları/fontların lisansı MIT kapsamı dışında olabilir
- Birçok ayar (altı sekme, cam/renk/font/preset) öğrenme eğrisini ve yanlış yapılandırma yüzeyini artırıyor; diğer UI/tema eklentileriyle çakışma riski var

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **10.430** · Fork: **149** · Açık issue/PR: **14** · Son commit: **2026-12-21** · Son sürüm: **v1.5.4** (2026-12-13) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-21, son sürüm 2026-12-13'te v1.5.4; 4 ayda ~10,4 bin yıldıza ulaşmış ve 14 açık issue ile haftalık sürüm ritmi sürüyor.

## Best practices
- **İlk kurulum (temiz profil):** DSH'yi tamamen kapat → `dsh plugin --profile desktop add dsh-plugin-wallpaper-engine` (web için `web`) → açıp `Ayarlar → Wallpaper Engine → Duvar Kağıdı Kitaplığı`'ndan önce hafif bir Video veya tek görsel dene; Scene'yi sonra test et. Sorun olursa `wallpaper-engine-glass` alt paketini kapatıp yalıt.
- **Dizüstü/pil senaryosu:** "Etkileşim modu" yerine varsayılan "Arka plan modu"nda kal; kare hızı üst sınırını düşür (ör. 24/30 fps), "pencere kapalıyken duraklat"ı aç, ffmpeg'i sistem PATH'ine kurarak dönüştürmenin çalıştığını doğrula.
- **Kütüphane ve Steam girişi:** İlk Workshop girişinde QR ile Steam'e bağlan; indirilen duvar kağıtlarını filtrele, gizleme özelliğini dosya silmek sanma (yalnız listeden kaldırır). Şüpheli/agresif Web duvar kağıtlarını Scene/Video alternatifiyle değiştir.
- **Güncelleme öncesi yedek:** `~/.dsh-wallpaper-engine/config.json` ve görünüm presetlerini dışa aktar; her büyük sürümden sonra ayarların yazılabildiğini bir değer değiştirip DSH'yi yeniden başlatarak kontrol et (sessiz kayıt hatası riski).
- **Performans takibi:** Yorum alan topluluk issue'larına bak; M serisi Mac'te 4K/çok katmanlı sahnelerde sıcaklık artarsa statik görsel veya Video'ya geç, çoklu tema/deri eklentileriyle birlikte kullanmadan önce "birlikte var olma" notunu oku.

## Alternatifler
- **Yerel Wallpaper Engine (Windows) / Lively Wallpaper** — Duvar kağıtlarını masaüstünde istiyorsan ve DSH arayüzünü değiştirmek istemiyorsan; daha olgun ve render uyumu daha yüksek.
- **DSH dahili tema / `dsh-better-sidebar` veya başka tema eklentileri** — Yalnızca renk, cam efekti, kenar çubuğu ve font istiyorsan; daha hafif ve bakım yüzeyi küçük.
- **Basit CSS/özel arka plan (kendi userscript'in)** — Tek bir statik görsel/animasyon yeterliyse ve bağımlılık/GPU maliyeti istemiyorsan.
- **OBS/video duvar kağıdı arka planı + şeffaf pencere** — Video ağırlıklı, hafif bir çözüm arıyorsan; ama DSH entegrasyonu ve etkileşim yoktur.
- **Wallpaper Engine'de kalıp ekranı ikiye bölmek** — DSH'yi tam ekran kullanmıyorsan ve pencere arkası görünmesi yeterliyse.
- **Repodan çatallayıp hafifletmek** — Kendi özelleştirmeni yapmak veya istenmeyen alt paketleri çıkarmak istiyorsan (MIT lisansı buna izin verir).

## Karar özeti
- ✅ **Kullan:** DSH arayüzünü Wallpaper Engine duvar kağıtları ve liquid glass ile görselleştirmek istiyorsan, Node 22.12+/pnpm kurabiliyorsan, Mac/Windows/Linux tek paket arıyorsan ve GUI performansını takip edebileceksen; özellikle Video/statik görsel ve hafif Scene ağırlıklı kullanımda.
- ❌ **Kullanma:** Minimum GPU/CPU ve küçük paket boyutu kritikse, yalnızca masaüstü duvar kağıdı istiyorsan, Application türü duvar kağıtlarını çalıştırmayı bekliyorsan, kütüphane yönetimi olmayan macOS'ta doğrudan WE entegrasyonu arıyorsan veya güvenilir sessiz kayıt/erişilebilirlik garantisi gerektiren kurumsal ortamdaysan.
