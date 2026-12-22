# hypit — viral videoları AI kodlama ajanlarıyla klonlayıp kelimeye çıpalı, yeniden çalıştırılabilir video iş akışlarına çeviren SVML video sistemi

**Repo:** https://github.com/hypit-ai/hypit · **Dil:** TypeScript · **Lisans:** NOASSERTION (Hypit Open Source License — Apache-2.0 + ek şartlar)

## Ne işe yarar?
Hypit, Claude Code ve Codex gibi kodlama ajanlarına video üretimi için bir dil ve sistem verir. Bir referans video bıraktığınızda ajan, görüntü/altyazı/B-roll/efektleri saniyeye değil konuşulan kelimelere çıpalayan SVML (semantic video markup language) kaynağıyla düzenlenebilir ve yeniden çalıştırılabilir bir iş akışına dönüştürür; aynı yapıdan sunucu, ürün, dil veya en-boy oranı değiştirilerek çok sayıda varyant aynı komutla üretilebilir. Kurulum: `npx skills add hypit-ai/hypit -g` (Node.js 22.15+ ister). Çekirdek ücretsizdir; ajan ve model servisleri (kendi API anahtarınız veya önerilen HypiHub) ayrıca ücretlendirilir.

## Kullanım alanları
- Ödemeli sosyal reklamlar: kazanan bir reklam formatını kendi ürününüzle klonlayıp aynı gün onlarca kanca/varyant üretmek
- TikTok/Reel/Short viral formatları: sunucuyu, ürün adını, dili veya en-boy oranını değiştirip seriyi sürdürmek
- TikTok Shop ve affiliate videoları: dönen yapıyı sabit tutup her gün yeni SKU, fiyat ve CTA ile video çıkarmak
- AI UGC, konuşan kafa, podcast ve röportaj klipleri: kelime hizalı altyazı, bölünmüş ekran, konuşmacıya duyarlı B-roll ve müzik senkronu
- Lokalizasyon/dublaj: aynı kurguyu başka dile taşıyıp zamanlamayı metnin kendiliğinden yeniden akmasına bırakmak
- Kodla üretilen videolar: ücretli üretim modeli çağırmadan altyazı, hareketli grafik ve kodla çizilen görsellerle bitmiş video derlemek

## Avantajlar
- Klonlama yalnızca senaryoyu değil tüm iş akışını verir: çıktı tek seferlik MP4 değil, düzenlenip yeniden render edilebilen proje (SVML kaynağı + Studio zaman çizelgesi)
- Kelime çıpalı zamanlama: satırı yeniden yazınca B-roll, altyazı ve kesmeler buna göre yeniden hizalanır (WhisperX kelime hizalamasıyla)
- Tek iş akışı, çok varyant: değişen parçalar yeniden üretilir, sabit gövde ve mevcut materyal yeniden kullanılır; takılabilir bileşenlerle sunucuyu değiştirip altyazıya dokunmadan ilerleyebilirsiniz
- Üretim modelleri isteğe bağlı: ihtiyaç duyulmayan işlerde kodla render edilen görsellerle model ücreti sıfıra indirilebilir; kendi API'niz veya yerel modelleriniz de bağlanabilir
- Hypit tarafında koltuk/render ücreti ve filigran yok; bağımsız bir elden geçirmede (VisionStory, Eylül 2026) ajanın ücretli çağrılardan önce maliyet tablosu sunup onay beklemesi övüldü
- Hızlı benimsenme ve aktif geliştirme: Temmuz 2026'da açılıp aylar içinde Trendshift "Repository/TypeScript Repository of the Day" rozetleri almış, sık sürüm çıkarıyor

## Dezavantajlar
- "Ücretsiz" yalnızca çekirdek için: asıl fatura kodlama ajanı ve model servislerinden gelir; README örnekleri klon başına ~$1,07–1,15 model maliyeti verse de VisionStory testinde 7 görevlik bir dizi $100'luk ChatGPT planının kullanımını %50'den %3'e indirdi ve bir klon bir saatten uzun ajan süresi aldı
- Ajanlı iş akışı şart: Node.js 22.15+, bir kodlama ajanı ve model hesapları gerekir; tıklamalı zaman çizelgesi editörü değildir, tek seferlik video isteyen sıradan yaratıcıya uygun değil
- Kelime çıpası her işe uymaz: müzik ritmine isabet eden kesme, dokuz karelik reaksiyon veya komik duraklama gibi saniye/kareye bağlı kararlar zayıf kaldığı yerlerdir; konuşan kafa ve altyazı odaklı formatlara güçlüdür
- Henüz olgun değil: v0.3.8 ile 0.x hattında ve README 0.3/0.3.1 geçiş kılavuzlarına işaret ediyor; proje dosyalarının sürümler arası kırılması ve büyük monorepo (122 paket iddiası incelemelerde) öğrenme eğrisini büyütüyor
- Lisans koşullu: GitHub API'si NOASSERTION diyor; Hypit Open Source License, çok kiracılı barındırma ve yeniden satışı ticari lisansa bağlıyor. OSI onaylı MIT/Apache gibi varsaymayın
- Hak ve rıza riski kullanıcıda: yüz/ses değiştirme ve klonlama özellikleri var; bir incelemede repoda rıza/likeness diline rastlanmadığı eleştirildi. Referans videodaki yüz, ses, görüntü ve müziğin hakları sahiplerindedir — formatı öğrenip kendi materyalinizle yeniden yapmak ile başkasının görüntüsünü yayımlamak farklı şeyler

## Repo sağlığı
- **Canlı (2026-12-22):** Yıldız: **33.352** · Fork: **3.998** · Açık issue/PR: **144** · Son commit: **2026-12-09** · Son sürüm: **v0.3.8** (2026-12-07) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme: **aktif** — Son commit 13 gün önce (2026-12-09), son push dün (2026-12-21) ve son sürüm v0.3.8 2026-12-07'de çıkmış; 33 bin yıldız ve 3.998 forkluk ilgi sürüyor.

## Best practices
- **Senaryo:** Tek ürün için aynı reklam formatından çok varyant → **Nasıl kullanılır:** Önce referansı bir kez klonlayın, sonra yalnızca değişen kanca/ürün/fiyat kısmını değiştirip yeniden çalıştırın (tüm gövdeyi her seferinde yeniden üretmeyin)
- **Senaryo:** Bütçe sürprizi yaşamamak → **Nasıl kullanılır:** Ajanın sunduğu maliyet tablosunu onaylamadan ücretli üretim çağrılarına izin vermeyin; önce altyazı/metin akışını yerel üretin, ücretli A-roll/B-roll'u yalnızca gereken yere bağlayın
- **Senaryo:** Pilot deneme → **Nasıl kullanılır:** Kendi çektiğiniz 20 saniyelik konuşan kafa videosuyla başlayın; altyazı hizası ve B-roll geçişlerini izleyin, sonra podcast/reklam formatlarına geçin
- **Senaryo:** Çok dilli seri → **Nasıl kullanılır:** Metni çevirip yeniden hizalamayı WhisperX'e bırakın; çıpaların kelime aralıklarına bağlı kaldığını varyantlar arasında karşılaştırın
- **Senaryo:** Ticari kullanım öncesi kontrol → **Nasıl kullanılır:** Lisans metninin barındırma/yeniden satış şartlarını ve referans materyalin haklarını projeden ayrı bir kontrol listesiyle gözden geçirin

## Alternatifler
- **Remotion** — React'te kare kare tam programatik kontrol istiyorsanız; klonlama ve kelime zamanlamasını kendiniz kurarsınız
- **HyperFrames (HeyGen)** — HTML/CSS/GSAP ile saniyeye çıpalı, görsel özgürlüğü yüksek motion graphics ve piksel düzeyinde yeniden üretimlerde; Hypit'in yerel render katmanının da dayandığı motorun kaynağı olarak incelendi
- **Arcads / Higgsfield** — ajan kurulumu ve SVML öğrenmeden, barındırılan AI reklam platformu içinde çalışmak istiyorsanız
- **OpenMontage** — ajan sürücülü ama adlandırılmış pipeline'larla (explainer, belgesel montaj vb.) ve ücretsiz stok/arşiv görüntü yoluyla ilerlemek istiyorsanız
- **Manuel kurgu araçları (CapCut/Premiere vb.)** — tek seferlik, ince zamanlama kararları içeren işlerde zaman çizelgesi üzerinde çalışmak hâlâ daha doğrudan

## Karar özeti
- ✅ **Kullan:** Zaten Claude Code/Codex kullanan, kısa formatlı videoyu düzenli üreten ve aynı yapının sunucu/ürün/dil varyantlarını çıkarmak isteyen ekipler için; düzenlenebilir, yeniden çalıştırılabilir proje ve kelimeye çıpalı revizyon kazancı arıyorsanız.
- ❌ **Kullanma:** Tek seferlik video, tıklamalı editör beklentisi, ritim/kare hassasiyetli kurgu, 0.x sürüm istikrarsızlığı veya koşullu lisans riski istemiyorsanız; ya da referansın başkasına ait yüz/sesini izin almadan klonlamak niyetindeyseniz.
