# KuKu Remote — masaüstü paylaşımı ve kalıcı terminal sunan uzaktan erişim aracı

**Repo:** https://github.com/kukuvm/kuku-remote · **Dil:** Rust · **Lisans:** AGPL-3.0-only

## Ne işe yarar?
KuKu Remote bilgisayarınıza başka bir cihazdan veya tarayıcıdan bağlanır. Grafik arayüzle çalışabilir ya da SSH kurmadan terminal oturumu açabilirsiniz.

Web derlemesinde paketlenen eklentileri seçen readBundledPluginIds işlevi var. Bir özelliği masaüstünde görüp tarayıcıda bulamadığınızda önce iki istemcinin aynı eklentiyi içerip içermediğine bakın. Değişiklik günlüğünde işletim sistemiyle ilgili düzeltmeleri istemci sürümüyle eşleştirin. İlgili dosyalar — [CHANGELOG.md](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/CHANGELOG.md) ve [vite.web.config.ts](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/vite.web.config.ts).

**Kurulum notu.** [package.json](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/package.json) içinde tanımlanan çalışma koşullarına bakın. Bağımlılık bildiriminde `@fontsource-variable/inter`, `@tauri-apps/api`, `class-variance-authority`, `cn` ve `jsqr` yer alıyor. Paketin tanımladığı betikler arasında `dev`, `dev:no-cloud`, `dev:web` ve `build` var. Yerel bir değişikliği sınamak için önce bu adların hangi komutlara karşılık geldiğini okuyun.

**Depo yapısı.** [İncelenen sürümde](https://github.com/kukuvm/kuku-remote/tree/203defbb76e95fcc6083f8401c2e2d0ee57e734a) GitHub tarafından listelenen 821 dosyanın 28 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `src/` (322), `src-tauri/` (122) ve `crate/` (84). `src/` altında en sık görülen uzantıların dağılımı 205 `.ts`, 100 `.tsx` ve 12 `.json`. Test adlandırmasına uyan 125 kaynak dosyası arasında [scripts/legacyCssCompat.test.ts](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/scripts/legacyCssCompat.test.ts) ve [src/utils/appLock.test.ts](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/src/utils/appLock.test.ts) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 3 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/.github/workflows/ci.yml) ve [.github/workflows/release.yml](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/.github/workflows/release.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

GNOME Wayland için son pano düzeltmesini değerlendirirken dosya aktarımıyla düz metin kopyalamayı ayırın. Yerelden uzağa ve uzaktan yerel cihaza denemeleri farklı sözcüklerle yapın. Böylece daha önce panoda duran değeri yeni aktarım sanmazsınız.

Aynı masaüstüne farklı çözünürlükte bir tabletten bağlandığınızda ekranın sığdırılmasıyla uzak bilgisayarın çözünürlüğünün değiştirilmesi farklı sonuçlar verir. Yeniden bağlandıktan sonra pencerelerin konumunu korumak istiyorsanız iki görünümü de karşılaştırın.

## Kullanım alanları
- İzinli bir destek oturumunda ekran paylaşmak.
- Tabletten ofis bilgisayarını kullanmak.
- Uzun süren bir derlemeyi terminalden izlemek.

## Avantajlar
- Kendi aktarma sunucunuzu çalıştırabilirsiniz.
- Lite sürümü WebView gerektirmez.
- Resmî paketlerin derleme kaynağı GitHub üzerinden doğrulanabilir.

## Dezavantajlar
- iPhone ve iPad hedef cihazken yalnızca ekran paylaşılır.
- Lite sürümünde görüntü işleme yükü işlemciye kalır.
- Kendi aktarma sunucunuzun bakımını üstlenirsiniz.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **1.924** · Fork: **224** · Açık issue/PR: **5** · Son commit: [2026-12-28](https://github.com/kukuvm/kuku-remote/commit/dfbc05ac0b5d56b801a14a4c461fb84845a862a9) · Son sürüm: [v0.1.9.051](https://github.com/kukuvm/kuku-remote/releases/tag/v0.1.9.051) (2026-12-28) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/kukuvm/kuku-remote)
- Değerlendirme (2026-12-27): aktif. Cihaz rollerini sürüm tablosundan kontrol edin.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/kukuvm/kuku-remote/commits/203defbb76e95fcc6083f8401c2e2d0ee57e734a/) 2026-12-25 ile 2026-12-30 arasındaki 6 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-30 · 203defb](https://github.com/kukuvm/kuku-remote/commit/203defbb76e95fcc6083f8401c2e2d0ee57e734a) — 28 dosyada 3233 satır eklenmiş, 480 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `backend/src/desktop_host_linux.rs` ve `src/utils/h264Decoder.test.ts`.

- [2026-12-30 · f4991bb](https://github.com/kukuvm/kuku-remote/commit/f4991bbd936d42cac2d138e17426f98f1f3b9c7e) — 1 dosyada 3 satır eklenmiş, 3 satır silinmiş. Değişen dosyalar — `crate/tests/p2p_lan_regression_matrix.rs`.

- [2026-12-30 · 95ea5dd](https://github.com/kukuvm/kuku-remote/commit/95ea5ddbc8ff943e4c5fca80f6eee503c9ab0378) — 50 dosyada 4806 satır eklenmiş, 620 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `backend/src/win_vdd.rs` ve `crate/src/client.rs`.

## Best practices

**Kesinti sonrası tutarlılık**

KuKu Remote için görüntü, pano ve terminal oturumunu aynı oturum numarası altında ayrı satırlara kaydedin. Bir bağlantı koptuğunda son gördüğünüz ekranla karşı uçta saklanan durum farklı olabilir. Deneme kaydına işlemin başlamasını, karşı taraftan gelen ilk işareti ve son doğrulamayı ayrı zamanlarla yazın. Ekran daha ilk yanıt gelmeden kapanırsa işlemin başarısız olduğunu varsaymak aynı isteği iki kez göndermenize yol açabilir. Önce bağımsız bir görünümden son durumu okuyun.

Uzak masaüstünü geri getirdikten sonra kısa bir metin dosyasını yerel kopyayla karşılaştırın. İki uçtaki pano arasında veri gitmiş olması dosyanın da taşındığı anlamına gelmez. Ağ kesilmeden hemen önce başlattığınız bir aktarım görünürde bitmişse hedefteki boyutu ve içeriği inceleyin. Aynı adlı dosya önceden varsa zaman damgası sizi yanıltabilir. Denemede her aktarım için farklı bir içerik etiketi kullanmak hangi sürümün karşıya geçtiğini kolayca gösterir.

- **Senaryo:** Eski bilgisayar → **Nasıl kullanılır:** Lite ile kısa bir oturum açıp işlemci kullanımını ölçün.
- **Senaryo:** Bağlantı kesintisi → **Nasıl kullanılır:** Deneme terminalinde bağlantıyı kesip aynı oturuma dönün.
- **Senaryo:** Destek → **Nasıl kullanılır:** Önce yalnızca ekran paylaşarak sorunu birlikte inceleyin.

**Uygulama örneği.** Uzak terminalde her satırına sıra numarası yazan zararsız bir iş başlatın. Görüntü bağlantısını kesin ve daha sonra aynı makineye dönün. Son numaranın ilerlemesi sürecin yaşadığını, aradaki numaraların görünmesi ise geçmişin geri geldiğini gösterir. İki özellik birbirinden bağımsızdır. Masaüstü görüntüsü geri geldiği hâlde iş baştan başlamışsa uzun derlemeler için beklentinizi değiştirmeniz gerekir.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CHANGELOG.md](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/CHANGELOG.md), [CONTRIBUTING.md](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/kukuvm/kuku-remote/blob/203defbb76e95fcc6083f8401c2e2d0ee57e734a/SECURITY.md).

## Alternatifler
Bir sunucudaki derlemeyi takip eden geliştirici için tmux ile SSH çok az ek arayüz gerektirir. Uzak bilgisayardaki görsel hatayı bir kullanıcıyla aynı anda incelemek istediğinizde ekran paylaşımı öne çıkar. KuKu’yu değerlendirirken iki iş için ayrı istemci kullanmanın ekipte ne kadar destek yükü yarattığını ölçün.

- **RustDesk** — mevcut RustDesk sunucunuza bağlanmak için.
- **tmux + SSH** — yalnızca kalıcı kabuk oturumları için.

## Karar özeti
- ✅ **Kullan:** Farklı cihazlardan hem masaüstüne hem terminale erişmek istiyorsan.
- ❌ **Kullanma:** Uzaktaki iPhone’u doğrudan kontrol etmen gerekiyorsa.
