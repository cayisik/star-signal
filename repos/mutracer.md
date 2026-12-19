# mutracer — Tarayıcıda WebGPU ile fiziksel tabanlı (gerçekçi ışık simülasyonu) path tracing yapan motor

**Repo:** https://github.com/pissang/mutracer · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
MuTracer, Three.js sahnesini alıp tarayıcıda WebGPU (yoksa WebGL 2 yedeğiyle) path tracing ile render eden açık kaynaklı bir motordur. Işığı tek yönlü izler, sonraki olay tahmini (next-event estimation) ve MIS ile ışık örnekleri alır; OpenPBR 1.1 malzemeleri, MaterialX düğüm grafları ve Intel OIDN gürültü giderme destekler. `npm install @meimu/mutracer three` ile kurulur; `THREESync` sahneyi bir kez çevirir ve her karede dönüşüm/malzeme/ışık değişikliklerini artırımlı takip eder.

## Kullanım alanları
- Three.js/glTF sahnesini tarayıcıda foto-gerçekçi önizleme ve ürün görüntüleyici olarak render etmek
- Etkileşimli editörlerde progresif (kademeli iyileşen) path tracing önizlemesi
- `converge()` ile deterministik, sabit örnek sayılı çevrimdışı kalitede kare üretimi ve PNG/HDR/AOV çıktısı
- Malzemeleri OpenPBR 1.1 veya MaterialX düğüm graflarıyla tanımlamak (v0.4: MaterialX içe aktarma, 55 prosedürel örnek)
- Milyonlarca üçgenli büyük sahneleri paralel Worker'larda BVH kurarak etkileşimli gezinmek
- Caustics (WebGPU'da ışık izleme + foton eşleme), derinlik alanı, bloom ve gölge yakalayıcı gibi efektler

## Avantajlar
- WebGPU öncelikli ama aynı kod WebGL 2'ye de düşüyor; OIDN, caustics ve HDR gibi WebGPU özellikleri hariç
- İki katmanlı BVH (TinyBVH WebAssembly veya yerleşik JS) paralel Worker'larda kuruluyor; README'deki 4,6M üçgenli Bugatti sahnesi M4 Max'te 0,5 sn BVH + 1080p'de 64 spp'de ~12 sn
- OpenPBR 1.1 yüzey: metaller, anizotropik specular/coat, fuzz, ince film, hacimsel iletim, subsurface scattering, displacement ve UDIM dokular
- `THREESync` Three.js değişikliklerini her karede artırımlı senkronluyor; sahneyi yeniden çevirmeye gerek kalmıyor
- Gürültü giderme OIDN (WebGPU) ve JNLM (iki backend), uyarlanır örnekleme, Sobol/blue-noise sıraları; AgX/ACES ton eşleme
- MIT lisansı, npm paketi (`@meimu/mutracer`), kapsamlı docs/, örnekler, canlı viewer ve ajanlar için `llms.txt`

## Dezavantajlar
- 0.x sürümünde ve tek geliştiricili: 1.359 commit'in tamamı pissang'a ait; `CONTRIBUTING.md` şu an PR kabul etmediğini, issue açılmasını istiyor
- v0.4 kırıcı değişiklik içeriyor (ör. Three.js adaptörü artık `@meimu/mutracer/three` yolundan); 0.x'te API sık değişebilir
- En iyi sonuç WebGPU'ya bağlı: OIDN, caustics, HDR çıktı ve bazı seçenekler yalnızca WebGPU; WebGL 2 yedeği ayrıca `EXT_color_buffer_float` istiyor
- İlk karede büyük shader'ların derlenmesi birkaç saniye sürebiliyor; OIDN ağırlıklarının barındırılması kullanıcıya kalıyor
- Bağımsız testlerde WebGL tarafında sorunlar bildirildi: SwiftShader'da bağlam kaybı/boş kare ve Samsung Galaxy S20 FE'de viewer çökmesi (açık issue #12)
- Megakernel (tek geçişte tüm sıçramalar) mimarisi GPU'da ışın ıraksaması yaratabilir; zaman içinde-sürekli (temporal) yeniden kullanım yok

## Repo sağlığı
- Son commit: 15 Aralık 2026 · Yıldız: 217 · Açık issue: 4 · Son sürüm: v0.4.0 (18 Kasım 2026)
- Fork: 33 · Oluşturulma: 8 Ekim 2026 · Katkıcı: esasen tek kişi
- Değerlendirme: **Çok aktif ama çok yeni ve tek geliştiricili** — iki ayda 0.1.5'ten 0.4.0'a çıktı, sık commit/release var; süreklilik riski tek kişiye bağlı.

## Best practices
- **Senaryo:** glTF ürün görüntüleyici → **Nasıl kullanılır:** `THREESync` ile sahneyi bağla, `RenderLoop` başlat; gerekiyorsa `loop.final.setDenoiser({ type: 'oidn' })` ile yakınsayan kareyi temizle.
- **Senaryo:** Etkileşimli editör önizlemesi → **Nasıl kullanılır:** Progresif `RenderLoop` kullan, kamera/malzeme düzenlerken artırımlı senkronun yeterli olduğunu varsayma; docs/updates.md'deki güncelleme maliyetlerini bölüme göre kontrol et.
- **Senaryo:** Çevrimdışı kalitede tek kare → **Nasıl kullanılır:** `converge()` ile sabit örnek bütçesi kullan, uyarlanır örnekleme ve OIDN'i yalnızca WebGPU'da aç; HDR/AOV çıktısını `readPixels` üzerinden al.
- **Senaryo:** MaterialX hattı → **Nasıl kullanılır:** `@meimu/mutracer/materialx` içinden `parseMaterialX` kullan; prosedürel grafların yalnız WebGPU'da derlendiğini, görüntü graflarının iki backend'de de çalıştığını hesaba kat.
- **Senaryo:** Büyük sahne → **Nasıl kullanılır:** BVH kurulumunu Worker'lara bırak (varsayılan 4 işçi), TinyBVH WASM seçeneğini ölç; hareketli instance'larda yalnız TLAS refit'i bekle.

## Alternatifler
- three-gpu-pathtracer — three.js/TSL ekosisteminde wavefront (varsayılan) veya megakernel WebGPU tracer istersen; API'si de kararsız ve three-mesh-bvh kilitlemek öneriliyor.
- Rayzee — OIDN + NRD, zamansal tarih ve daha olgun regresyon testiyle gerçek zamanlıya yakın WebGPU tracer istersen; o da tek geliştiricili.
- ThreeRT — donanım ray tracing ile 60 fps gerçek zamanlı path tracing (oyun/editör) istersen; statik kare kalitesi yerine akıcılık öncelikli.
- Blender Cycles / pbrt — çevrimdışı, üretim kalitesinde render; tarayıcıda etkileşim gerekmediğinde.

## Karar özeti
- ✅ **Kullan:** Tarayıcıda, Three.js sahnesinden OpenPBR/MaterialX kalitesinde etkileşimli veya yakınsayan path tracing istiyorsan; WebGPU'yu varsayılan kabul ediyorsan.
- ❌ **Kullanma:** Uzun vadeli kararlı API, çoklu geliştirici desteği, PR kabul eden açık proje, WebGL'de sorunsuz çalışma veya gerçek zamanlı 60 fps şartsa.
