# rea-video — video'yu kare kare analiz edip her sahnenin nasıl yapıldığını (çekim / AI / kod) ve nasıl yeniden üretileceğini çıkaran ajan becerisi

**Repo:** https://github.com/JuneYaooo/rea-video · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
rea-video bir video üretici değil, bir "video otopsisi" aracı. Videoyu sahnelere böler, her sahne için "çekilmiş mi, AI ile mi üretilmiş, 3D mi, kod/şablon mu, ekran kaydı mı, yoksa sabit kare + kaydırma mı" sorusunu kanıtla (kare tekrarları, sensör gürültüsü, dosya içindeki AIGC etiketi, ses BPM'i, altyazı/sticker konumları) yanıtlar ve "hangi sahneyi çek, hangisini üret, hangisini kodla yaz" diyen bir yeniden yapım planı çıkarır. Çıktı olarak insana `report.html/PDF`, ajana katmanlı okunan `VIDEO.md` paketi verir. Claude Code, Codex ve Antigravity gibi ajanlara eklenti/beceri olarak kurulur; CLI'ı Python 3.10+ ve ffmpeg ister.

## Kullanım alanları
- Rakip bir reklam/ürün videosunu inceleyip kaç kamerayla, hangi ışıkla çekildiğini ve kaç AI üretimi gerektiğini maliyet hesabıyla çıkarmak
- AI ile üretilmiş bir video/short drama sahnesi için tersine mühendislikle prompt ve model önerisi (miniMax H3 varsayılan) almak
- Remotion/Three.js ile kodlanacak hareketli grafik sahnelerini ayırıp yeniden yazılacak kod planı oluşturmak
- Altyazı, sticker, kesme noktası, ritim/BPM ve ses efekti dökümü çıkarıp SRT/ASS olarak dışa aktarmak
- Hileli "sihir" videolarının numara anını kare kare yakalamak (slow-motion kırpma ve açıklama)
- VIDEO.md paketini başka ajanlara/araçlara (ör. `pip install videomd`, nene-video-mcp) devrederek yeniden üretim iş akışına bağlamak

## Avantajlar
- Ücretsiz çevrimdışı mod: görüntü modeli/API anahtarı olmadan da temel sınıflandırma ve plan çalışır
- Kanıta dayalı yaklaşım: "AI gibi görünüyor" demek yerine ölçülebilir izleri (etiket, kare ritmi, gürültü) önceliklendirir
- Şeffaf kısıtlar: README ve `eval/RESULTS.md` hangi veri setinde neyin karıştığını (ör. sıkıştırılmış videoda gürültü kanıtının kaybolması) açıkça yazıyor
- Tek video için sadece metin değil, katmanlı `VIDEO.md` + rapor + SRT/ASS + hikâye panosu gibi kullanışlı çıktılar
- Çok hızlı gelişim: 7 haftada 20 bin yıldız, son commit 2 gün önce, issue'lara hızlı dönüş ve düzeltme
- Ajan entegrasyonu olgun: Codex/Claude Code marketplace, Antigravity ve `npx skills` kurulumları mevcut

## Dezavantajlar
- "AI mi" kararı bir dedektör çıktısı değil; sezgisel kurallar + ajan/görüntü modeli yorumu. Karanlık sabit ışıklı konuşma kareleri yanlışlıkla AI çıkabiliyor (issue #4); kanıt/telif/ceza için kullanılamaz
- Platformdan indirilen yeniden sıkıştırılmış videoda doğruluk düşüyor: ücretsiz modda %88,6'ya, film/derleme türünde %15,8'e kadar iniyor; yükseltmek için Gemini gibi ücretli bir görüntü modeli veya ajanın kareleri okuması gerekiyor
- Altyazı dışa aktarımı gürültülü: bağımsız testte ekran üzerindeki arayüz yazıları (ör. "New task") altyazı sanılabiliyor; kesme noktalarında fazla bölme/kaçırma olabiliyor (issue #5, #26)
- Resmî doğruluk rakamları yazarın kendi 31 videoluk setinden; bağımsız testlerde 5 klipte 3 doğru, 1 kısmen, 1 yanlış ve düşük güven çıkmış. Küçük/bağımsız veri, genelleme vaadi değil
- Olgunluk düşük: depo 2026-10-29'da açıldı, tek sürüm v0.1.0 (2026-11-11), repoda test klasörü/CI yok; arayüz, çıktı şeması ve videomd kuralları haftalık değişiyor (issue #48'de geçiş kimlikleri bu yüzden bozulmuştu)
- Kurulum ayak izi: ffmpeg, ilk çalıştırmada inen ses ayırma/yüz modelleri (~on megabaytlar), macOS'ta eski bash uyumsuzlukları; yardım metinleri ve ayrıntılı dokümanlar ağırlıklı Çince
- Kendi başına video üretmez; yeniden üretim için ek araç (capsule-cinema / Hypit / Remotion) ve ilgili model maliyeti gerekir

## Repo sağlığı
- **Canlı (2026-12-22):** Yıldız: **20.949** · Fork: **2.944** · Açık issue/PR: **7** · Son commit: **2026-12-22** · Son sürüm: **v0.1.0** (2026-11-11) · Son push: 2026-12-22 · Arşiv: hayır
- Değerlendirme: **aktif** — Son commit bugün (2026-12-22), son sürüm v0.1.0 (2026-11-11) bir aydan uzun süredir aynı; 20.949 yıldız ve 2.944 fork ile ilgi sürüyor ama proje hâlâ v0.1 seviyesinde.

## Best practices
- **Önce ücretsiz pilot:** Kısa (30-60 sn) ve elinde orijinal dosyası olan bir video ile `decompose` çalıştır; `report.html` içindeki güven değerlerine bak. %60 altındaki sahneler için görüntü modeli bağlamayı düşün.
- **Yeniden sıkıştırılmış videolar:** İndirdiğin platform klibinde sonuç zayıfsa `.env` üzerinden Gemini/Doubao anahtarı ver (`--vlm --env-file`) veya ajanın kareleri kendisinin incelemesine izin ver; yine de mutlaka kesme noktalarını ve altyazıyı orijinalle karşılaştır.
- **Çıktıyı denetle:** `out/ref/` içindeki `video/timeline.md` ve `video/packaging.md` dosyalarını kaynak videoyla dakika dakika kıyasla; özellikle ekran kaydı/scroll içeren kliplerde sahte kesmeler ve arayüz yazısı kaynaklı sahte altyazıları temizlemeden SRT/ASS'i kullanma.
- **Yeniden üretim zinciri:** Analizi `capsule-cinema` (veya Hypit) ile birleştireceksen önce `capsule-cinema`'nın ücretsiz prova adımını çalıştır; ücretli model çağrıları sen onaylamadan başlamasın, çekim planındaki "gerçek malzeme" listesini kendin tedarik et.
- **Güvenlik/uyum:** Görüntü modeli açıkken kareler üçüncü tarafa gider; hassas ekran görüntülerinde kapalı tut. Başkasının videosunun birebir kopyasını yayınlama; çıktıyı teknik öğrenme ve kendi hakkına sahip olduğun malzemeyle yeniden yapım için kullan.

## Alternatifler
- **Hypit** — hızlı bir "benzerini üret" sonucu yeterliyse; analiz/plan derdi yoksa tercih et (rea-video üretim yapmaz)
- **capsule-cinema** — rea-video'nun planını gerçek videoya dönüştürüp sahne sahne yeniden üretmek istediğinde tamamlayıcı
- **PySceneDetect** — sadece kesme/sahne sınırı lazımsa; daha olgun, ücretsiz ve test edilmiş, ama AI/çekim ayrımı yapmaz
- **video-deconstruct** — amaç yapım analizi değil, anlatısal "yönetmen gibi" bölüm/replik/çekim listesi çıkarmaksa
- **Lokal video değerlendiriciler (ör. Harness bc skill'i)** — tek seferlik gözle izleyip yorum istiyorsan ajanın kendi görme yeteneği yeterli olabilir
- **REA (morluto/rea)** — yazılım/URL gibi metin-dışı "neyden yapılmış" çıkarımı yapmak istediğinde, video değil

## Karar özeti
- ✅ **Kullan:** Bir referans videonun yapım reçetesini (kaç kamera, hangi sahneler AI/kod/çekim, altyazı/ritim/ses dökümü) çıkarıp bütçeli bir yeniden üretim planı yapmak istiyorsan; elinde orijinal video varsa veya ücretli bir görüntü modeli veya ajanın kareleri görmesi sağlanabiliyorsa; ekibinde Claude Code/Codex gibi ajanlar çalışıyorsa.
- ❌ **Kullanma:** "Bu video AI mi?" sorusuna kesin yasal/telif düzeyinde kanıt arıyorsan; tek tıkla benzer video üreten bir araç bekliyorsan; üretim hattında API/şema olgunluğu ve düşük bakım riski şartsa; sıkıştırılmış platform videolarında doğruluk kaybını kabul edemiyorsan; Windows'ta ek kurulum yapmadan çalışması gerekiyorsa.

## Kaynaklar
- Repo README ve `eval/RESULTS.md` (canlı `gh api`, 2026-12-21)
- Bağımsız incelemeler: gittested.com (28 Kasım 2026, commit `70a0d5e`), dailyrepo.dev 5 klip testi (13 Kasım 2026), hiddenlogiclab.com statik inceleme (16 Kasım 2026), reviewramble.com (7 Kasım 2026)
- Issue #4, #5, #26, #31, #48 (JuneYaooo/rea-video)
