# open-higgsfield — tek prompt çubuğundan 38 görsel/video modelini çağıran kendi kendine barındırılan üretim stüdyosu

**Repo:** https://github.com/wide-trace/open-higgsfield · **Dil:** TypeScript · **Lisans:** yok

## Ne işe yarar?
Higgsfield AI'nin açık kaynak alternatifi olarak sunulan Next.js 16 tabanlı bir web stüdyosu: tek prompt kutusundan 8 görsel + 30 video modelini (Soul 2, Kling 3, Seedance 2.5, Flux, Wan, Ideogram vb.) seçip üretim yapıyor, her modelin kendi ayarlarını (oran, çözünürlük, süre, ses, batch) katalogdan okuyup arayüzü ona göre kuruyor. Sonuçlar galeride (Görsel/Video/Varlık/Favoriler) toplanıyor, tarayıcıda IndexedDB'de 60 kayıt tutuluyor. Ancak motor repoda değil: üretim, `HF_API_BASE_URL` ile gösterilen harici bir "platform" API'sine kullanıcının kendi `id:secret` anahtarıyla yapılıyor.

**Kurulum notu.** [package.json](https://github.com/wide-trace/open-higgsfield/blob/b16a0efe4d7e2707b56f8ccb02387fd2a9d2eddf/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `@tanstack/react-virtual`, `@vercel/blob`, `next`, `react` ve `react-dom` yer alıyor. Paketin tanımladığı betikler arasında `dev` ve `build` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/wide-trace/open-higgsfield/tree/b16a0efe4d7e2707b56f8ccb02387fd2a9d2eddf) GitHub tarafından listelenen 105 dosyanın 9 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (78), `public/` (17) ve `scripts/` (1). `src/` altında en sık görülen uzantıların dağılımı 58 `.ts`, 16 `.tsx` ve 2 `.css`.

## Kullanım alanları
- Higgsfield benzeri tek ekranda çok modelli görsel/video üretim arayüzü kurmak
- Kendi anahtarınla üretim yapıp sonuçları favori/arşiv olarak tarayıcıda saklamak
- Tekrarlayan prompt + ayarları "Reuse" ile geri yükleyip varyasyon üretmek
- Küçük ekipler için hosted sürümü (openhiggsfield.ai) deneyip kendi sunucuna taşımayı değerlendirmek
- Next.js 16 / React 19 / Zustand ile çok modelli bir "model kataloğu" arayüzü için kod örneği almak

## Avantajlar
- Tek arayüzde 38 model, tek katalogdan yönetiliyor; yeni model eklemek katalog girdisi eklemek kadar
- İyi düşünülmüş stüdyo deneyimi: canlı üretim yaşam döngüsü, toplu indirme, 6 sn geri alınabilir silme, boş durum önerileri
- Tarayıcı tarafında ağır altyapı yok; Zustand store'ları ve IndexedDB ile durum yönetimi sade
- Hosted demo (openhiggsfield.ai) kurulum gerektirmeden denenebiliyor
- Anahtar httpOnly cookie'de tutuluyor, tarayıcı doğrudan üretim API'sine konuşmuyor

## Dezavantajlar
- **Lisans yok:** GitHub `license: null`; README "open-source" dese de varsayılan "tüm hakları saklı" — fork/ticari kullanım hukuken belirsiz (issue #2 ve #55 açık)
- **Kendi kendine barındırma pratikte yarım:** `HF_API_BASE_URL` değeri README'de ve commit geçmişinde yok; issue #4'e göre doğru origin bilinmeden `pnpm dev` açılıyor ama hiçbir model gönderilemiyor. Üretim yine dış platforma ve ücretli anahtara bağlı
- **Hangi platform olduğu belirsiz:** `id:secret` ve `Authorization: Key` şeması bir sağlayıcıyı andırıyor; açık kaynak olan yalnızca arayüz katmanı
- **Geliştirme durmuş:** yalnızca 3 commit (26 Ağustos – 17 Eylül 2026), tek katkıcı, son sürüm etiketi yok
- **Issue yükü ve hatalar:** 62 açık issue/PR; videoda React #441 / HTTP 500 hataları (Aralık 2026), anahtarsız kullanım için "Local GPU/ComfyUI" talebi (#64) yanıtsız
- Vercel Blob'a bağımlı yükleme akışı; Vercel dışı ortamda ek uyarlama gerekir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **12.080** · Fork: **1.863** · Açık issue/PR: **62** · Son commit: **2026-09-17** · Son sürüm: **yok** · Son push: 2026-09-17 · Arşiv: hayır
- Değerlendirme (2026-12-22): **durgun** — Son commit ve son push 2026-09-17'de kalmış (2026-09-17), hiç GitHub sürümü yok; 12.080 yıldıza karşın ~3 aydır geliştirme durmuş ve 62 issue birikmiş.

## Best practices
- **Senaryo:** Yerelde deneme yapmak istiyorsun → **Nasıl kullanılır:** Önce hosted sürümde anahtarını dene; kendi sunucunda `pnpm install && pnpm dev` çalıştırdıktan sonra `HF_API_BASE_URL` için sağlayıcının/gateway'in doğru origin'ini doğrula; issue #4'teki `POST {base}/{model}` + `GET {base}/requests/{id}/status` şemasını karşılayan bir uç yoksa üretim çalışmaz.
- **Senaryo:** Lisans riski olan bir projede kullanmak → **Nasıl kullanılır:** Fork'lamadan veya ticari işe katmadan önce issue #55'in yanıtını bekle; lisans eklenene kadar yalnızca ilham/kod örneği olarak oku.
- **Senaryo:** Kendi modelini eklemek → **Nasıl kullanılır:** `src/generation/catalog/` altına yeni girdi ekle; izin listesi, medya rolleri ve ayarlar arayüze otomatik yansır, ayrı liste güncelleme.
- **Senaryo:** Uzun üretim oturumu → **Nasıl kullanılır:** Sonuç URL'lerinin CDN ömrü sınırlı; önemli çıktıları galeriden hemen indir, 60 kayıtlık IndexedDB geçmişine güvenme.
- **Senaryo:** Ekip içi paylaşım → **Nasıl kullanılır:** Anahtar cookie'de kişiye özel tutulduğundan her kullanıcı kendi anahtarını girer; ortak anahtarı sunucu tarafında sabitlemek için server action'ları değiştirmen gerekir.

**Uygulama örneği.** İki modelde aynı özgün istemi karşılaştırırken çözünürlüğü, süreyi ve çıktı sayısını eşitleyin. Bir sağlayıcı başarısız işten sonra otomatik tekrar yapıyorsa faturadaki çağrı sayısını ayrıca kontrol edin. Tek arayüz her seçeneğin aynı anlamda kullanıldığını garanti etmez.

İlgili kaynak — [next.config.ts](https://github.com/wide-trace/open-higgsfield/blob/b16a0efe4d7e2707b56f8ccb02387fd2a9d2eddf/next.config.ts).

## Alternatifler
- **synvia-corp/Open-Higgsfield** — MIT lisanslı, 240+ model, CLI + MCP ve kendi GPU'nda çalıştırma iddiası olan daha kapsamlı çatal; lisans ve model sayısı öncelikse
- **ComfyUI** — üretimi tamamen yerel GPU'da, dış platform anahtarı olmadan yapmak istiyorsan
- **Higgsfield resmi** — kendi altyapısı ve abonelik modeliyle uçtan uca yönetilen deneyim yeterliyse
- **Open WebUI / kendi Next.js arayüzün** — yalnızca tek sağlayıcının API'sini saran ince bir istemci istiyorsan

## Karar özeti
- ✅ **Kullan:** Çok modelli üretim arayüzü için hazır, şık bir Next.js kodu arıyorsan; hosted sürümü veya doğru `HF_API_BASE_URL`'i bildiğin bir gateway ile denemek istiyorsan; lisans belirsizliğini göze alıyorsan.
- ❌ **Kullanma:** Üretimi dış platforma ödemeden/anahtar olmadan yerelde çalıştırmak istiyorsan; ticari ürün veya fork planlıyorsan (lisans yok); aktif bakım, sürüm ve hata düzeltmesi bekliyorsan.
