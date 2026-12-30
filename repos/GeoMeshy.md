# GeoMeshy — kodla üç boyutlu oyun modelleri oluşturma

**Repo:** https://github.com/LucasLuchetta/GeoMeshy · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
GeoMeshy, kısa `.rhai` betiklerinden 3B oyun modelleri üreten Rust aracıdır. Kapı, gövde ve tekerlek gibi adlandırılmış parçaları birleştirir; aynı betik ve tohum aynı modeli verir. Ajan MCP ile modeli kurup resimlerine bakabilir. Çıktı GLB, OBJ, STL ve tarayıcıda dönen HTML görüntüleyici olarak gelir. Ekran kartı veya API anahtarı gerekmez.

Model, küçük şekiller ve yumuşak birleşimlerden oluşur. Örneğin gövdeyi, pencereyi ve kapıyı ayrı parçalar olarak kurar, kapının dönme noktasını da betikte verirsin. Sonuç yalnız bakılacak bir resim değildir; GLB içinde parça isimleri kalır ve oyun kodu kapıyı seçip çevirebilir.

`build` modeli, `photo` tek görüntüyü, `turntable` ise dönen kısa GIF'i üretir. `beauty` komutunun şato sahnesinde Chrome veya Edge kullandığına dikkat etmek gerekir. Bütün görüntü araçlarının ek program istemeden çalıştığını varsaymamalısın.

## Kullanım alanları
- Aynı binanın farklı çatı ve pencere düzenlerini üretmek.
- Kapısı veya tekerleği ayrı dönen oyun nesnesi yapmak.
- Ajanın ürettiği modeli kod farkıyla incelemek.
- Basit karakter ve animasyon taslağı hazırlamak.
- Bir köydeki evleri aynı üsluptan farklı tohumlarla çıkarmak.
- Ajanın yaptığı değişikliği iki GLB dosyası yerine kod farkıyla anlamak.
- Küçük oyunda kullanılacak model için ön, yan ve arka denetim sayfası almak.

## Avantajlar
- **Tekrarlanabilir:** model metin dosyasında, parça adları ve dönme noktaları GLB'de kalıyor.
- **Görsel kontrol:** farklı açılar, ölçü ve yüzey raporu veriyor.
- **Oyun çıktısı:** UV, normal haritası, iskelet ve hareket desteği var.
- **Yerel ve MIT lisanslı;** işlemciyle çalışıyor.
- **Biçim gelişimi görülebiliyor:** yengeç örneği kaba bloklardan son parçaya kadar aşama aşama paylaşılmış; ajana yalnız bitmiş karmaşık kod vermekten daha öğretici.
- **Çeşitler birlikte inceleniyor:** `vary`, aynı modelin birçok ayarını tek sayfada karşılaştırıyor. Oyuna eklemeden önce yalnız renk değişen kopyaları ayıklayabiliyorsun.
- **Gölge görüntüsü ekran kartına bağlı değil:** işlemciyle yapılan soft-shadow çıktı, eski bilgisayarda bile taslak kontrolüne imkân verebilir.
- **Parça denetimi korunuyor:** topoloji ve ölçü raporu, görüntü güzelken boşluk veya beklenmedik kopuk parça kaldığını fark etmene yardım ediyor.
- **Araç araması var:** `geomeshy tools --query "face"` ile yüz hazırlayan komutları bulup bütün belge kitaplığını ajan bağlamına koymak zorunda kalmıyorsun.

## Dezavantajlar
- **`--allow-build` güvenli alan değildir:** betikler senin dosya yetkilerinle çalışır, yalıtım yok.
- **Elle biçim vermek zor:** özgün karakterde kodla iyi görünüm bulmak uzun sürebilir.
- **Otomatik UV ve iskelet yanlış olabilir;** oyun motorunda kontrol gerekir.
- **Kullanılan yardımcı modül eksik kaydolabilir:** izlenen yapının bütün Rhai kaynaklarını saklama düzeltmesi bekliyor (#51).
- **Hız karşılaştırması tek modelden:** Blender'a göre kazanç her sahne için geçerli değil.
- **Tekrarlanan sonuç aynı bilgisayara bağlı kalabilir:** rastgele sayı sabit olsa da büyük sürüm değişikliği ve çıkarma ayarı yeni yüzey üretebilir; referans GLB saklamalısın.
- **İnce karakter ağırlıkları özel iş ister:** otomatik kemik bağlantısı omuz ve elleri doğru bükmeyebilir. Animasyon ekibi yine elle düzeltebilmeli.
- **Kaynak kodun izni ayrı kontrol edilmelidir:** başkasının `.rhai` betiğini almak, onun kullandığı resim veya konsepti kendi oyununda kullanma hakkı vermez.
- **Statik analiz güvenlik değildir:** Rhai küçük betik gibi görünse de `--allow-build` açıkken dosya oluşturan geniş bir programdır.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **358** · Fork: **39** · Açık issue/PR: **2** · Son commit: [2026-12-27](https://github.com/LucasLuchetta/GeoMeshy/commit/768e60556d993fe4c73654ce45ce9b436d0ba829) · Son sürüm: [v0.2.1](https://github.com/LucasLuchetta/GeoMeshy/releases/tag/v0.2.1) (2026-12-27) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/LucasLuchetta/GeoMeshy)
- Değerlendirme (2026-12-30): **aktif** — 6 Aralık 2026'da açıldı, 0.2.1 yayımlandı, son değişiklik 27 Aralık. Belgeler incelendi, model üretilmedi.

## Best practices
- **Senaryo:** Güvenli kullanım → **Nasıl kullanılır:** MCP'yi önce `--allow-build` olmadan aç; yazma gerekince yalnız ayrı proje klasörü ver.
- **Senaryo:** Oyun nesnesi → **Nasıl kullanılır:** Kapıyı motor içinde 90 derece döndür, menteşe ve çarpışma noktasını kontrol et.
- **Senaryo:** Arşiv → **Nasıl kullanılır:** Ana `.rhai` dosyasıyla yardımcı modülleri ve sürüm numarasını elle sakla.
- **Senaryo:** İlk klasör → **Nasıl kullanılır:** Örnek hava gemisini olduğu gibi kur, `out/` dışındaki dosyaların değişmediğini kontrol et. Ajana yazma yetkisini ancak ayrı klasör belliyken ver.
- **Senaryo:** Çeşit üretmek → **Nasıl kullanılır:** Kapı yeri, çatı ve malzeme için üç ayrı değişken belirle. Bütün evleri tamamen rastgele yapmak, oyuncunun tanıyacağı semti yok edebilir.
- **Senaryo:** Oyun denetimi → **Nasıl kullanılır:** Aynı kamerada 1, 50 ve 500 kopya yerleştir. Üçgen sayısını değil, çizim çağrısını ve kapı animasyonunun takılmasını birlikte ölç.
- **Senaryo:** Animasyon → **Nasıl kullanılır:** Omzu yukarı, dirseği içe ve başı yana çevir. Bu üç poz bozuk çıkıyorsa otomatik ağırlığı onarmadan kısa yürüyüş kaydı yapma.
- **Senaryo:** Üretim sürümü → **Nasıl kullanılır:** `.rhai`, yardımcı dosyalar, çıktı GLB, kullanılan `geomeshy` sürümü ve tohumları aynı arşive koy. PR #51 kapanmadan modül kaynaklarını ayrıca bul.
- **Senaryo:** Ajan incelemesi → **Nasıl kullanılır:** Önce MCP'yi salt okunur aç ve "bu parçayı nasıl düzelteceksin?" sor. Yazma izni verdikten sonra yalnız değişen betiği `git diff` ile kabul et.

## Alternatifler
- **bob** — Daha geniş malzeme, fizik ve CAD çıktısı deneyeceksen.
- **Blender** — Modeli elle ve fırçayla şekillendireceksen.
- **OpenSCAD** — Ölçülü mekanik parça yapacaksan.
- **Blockbench** — Voxel ve sade oyun karakterini elle hazırlayacaksan.
- **Rapier** — Kapı ve kasanın fizik çarpışmasını oyunun içinde hesaplamak istiyorsan.

## Karar özeti
- ✅ **Kullan:** Ajanla, kodu incelenebilir ve tekrar üretilebilir oyun nesneleri hazırlamak istiyorsan.
- ❌ **Kullanma:** Güvenilmeyen betik çalıştıracaksan veya bitmiş organik karakteri elle yontmak istiyorsan.
