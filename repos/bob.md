# bob — Ajanların betikle 3B model üretip denetlemesini sağlayan motor

**Repo:** https://github.com/Bndrwe/bob · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Bob, yapay zekâ ajanlarının kısa betiklerle 3B model, görüntü ve animasyon üretmesi için hazırlanmış küçük bir motordur. Ajan betiği yazar; Bob her parçanın kapalı katı olup olmadığını, deliklerini, hacmini ve neredeyse değen parçaları raporlar. Ajan bu denetimlerle hatasını düzeltir. Sonuç Blender, 3B yazıcı, CAD, oyun motoru veya web için dışa aktarılabilir.

Çalışma döngüsü basittir: ajan `.pipe` betiğini yazar, `bob eval` modeli kurar ve her parça için kısa bir rapor döndürür. README'deki kupa örneğinde Bob, kulpla gövde arasında 0,0055 birim boşluk bulur; ajan parçaları birleştirip yeniden dener. Dilin özeti `bob spec` ile yaklaşık 1.200 token tutar. Yapay zekâ kullanmadan da betik yazabilirsin; silindir, delik, pah, ışık ve kamera birkaç satırda tanımlanır.

Bob hazır model kitaplığı değildir; sonuç, ajanın betiği ne kadar iyi yazdığına bağlıdır. Buna karşılık her deneme birkaç saniyede ölçülebilir geri bildirim verdiği için hatalı parça yalnız görüntüye bakmaktan daha erken yakalanır.

## Kullanım alanları
- 25 mm boru kelepçesi gibi parçaları STL olarak hazırlamak.
- Ürün görselini farklı ışık ve malzemelerle karşılaştırmak.
- Bir parçanın 20 çeşidini tek seferde üretmek.
- Oyun için iskeletli ve animasyonlu GLB hazırlamak.
- Tuğla duvarın yıkılması gibi fizikli sahneler kurmak.
- Kapağın kutuya sürtünmeden kapanıp kapanmadığını betikle denetlemek.
- Çim, kürk, yağmur ve sis içeren kısa görüntü hazırlamak.
- Var olan OBJ modelini yeni malzeme ve ışıkla sunmak.

## Avantajlar
- **Tek küçük program:** yaklaşık 1,2 MB, bağımlılık yok.
- **Ajan için ölçülebilir geri bildirim:** hata satırı, boşluk mesafesi ve katı kontrolü metin olarak dönüyor.
- **Çok biçimli çıktı:** GLB, STL, OBJ, 3MF, STEP, USDZ; ayrı programla FBX.
- **İki görüntü yolu:** gerçekçi ışın izleme veya taslak için `--fast`.
- **MIT lisanslı;** kurulum SHA-256 ile doğrulanıyor.
- **Hata yerini söylüyor:** satır, sütun ve önerilen düzeltme aynı mesajda; ajan bütün dosyayı yeniden taramak zorunda kalmıyor.
- **Parça uyumu kurala dönüşebiliyor:** boşluk, bağlılık, dönme ve kayma payı `assert` ile sınanıyor.
- **Hareket düşünülmüş:** iskelet, yürüyüş, sallanan saç ve adlandırılmış GLB klipleri destekleniyor.
- **Eski işlemciye ayrı dosya var:** AVX2 bulunmayan Linux bilgisayarda `noavx` paketi kullanılabiliyor.
- **Çizimden parçaya geçiş var:** yuvarlatılmış köşe, delik ve iki boyutlu kesim taslakları uzatılarak katıya dönüştürülebiliyor.
- **Dış dosya kullanılabiliyor:** `load()` başka araçlardan gelen modelleri betiğe ekliyor; sıfırdan çizmek zorunda değilsin.

## Dezavantajlar
- **Elle düzenleme aracı değil:** fareyle şekillendirmek için Blender gibi ayrı program gerekir.
- **Windows ve macOS sürümleri deneysel:** en çok doğrulanan dosya Linux sürümü.
- **Ekran kartı ayrı:** `bob-gpu` gerekir; AMD desteği deneysel, kürk ve hava olayları CPU'da işlenir.
- **Hız iddiası kendisine ait:** Blender'dan ortalama 252 kat hız, Bob'un kendi 31 parçalık testinden.
- **Ağır birleşimlerde yavaşlama:** üst üste binen 17 bin yüzeyli bir örneğin sadeleştirilmesi 77 saniye sürmüş ([#319](https://github.com/Bndrwe/bob/issues/319)).
- **Mühendislik onayı vermez:** kapalı katı olması parçanın sağlam veya doğru ölçülü olduğunu kanıtlamaz.
- **Kürk baskıya uygun değil:** README tellerin 3B yazıcı için çoğunlukla fazla ince kaldığını söylüyor.
- **FBX ana programa dahil değil:** `bob-fbx` ayrıca indirilmeli; FBX kullanan ekip iki dosyanın sürümünü birlikte izlemeli.
- **Kendi dilini öğrenmek gerekir:** ajan işi kolaylaştırsa da karmaşık hatada `.pipe` sözdizimini sen de okumalısın.
- **Ölçü birimini sen denetlemelisin:** görsel sahnede uygun duran değer, dilimleyicide milimetre olarak yanlış büyüklüğe dönüşebilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **5.081** · Fork: **483** · Açık issue/PR: **82** · Son commit: [2026-12-30](https://github.com/Bndrwe/bob/commit/7f6ec91789a6b6bdeeca2f5eba9dc5691e41cf2f) · Son sürüm: [v1.4](https://github.com/Bndrwe/bob/releases/tag/v1.4) (2026-12-30) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/Bndrwe/bob)
- Değerlendirme (2026-12-30): **çok aktif** — 18 Aralık 2026'da açıldı ve 1.4'e geldi; ana dala giren yeni ikili dosyalar otomatik sürüm oluyor. Belgeler incelendi, model üretilmedi.

## Best practices
- **Senaryo:** Baskı parçası → **Nasıl kullanılır:** Ajana gerçek ölçüyü milimetreyle ver, `assert clearance` ekle ve STL'yi dilimleyicide yeniden ölç.
- **Senaryo:** Görsel taslak → **Nasıl kullanılır:** Önce `--preview`, sonra `--fast` kullan; ışın izlemeyi son kareye sakla.
- **Senaryo:** Çeşit üretmek → **Nasıl kullanılır:** Ayrı çağrı yerine toplu üretim iste; README bunun model başına token'ı yarıdan aşağı indirdiğini söylüyor.
- **Senaryo:** Tekrar üretmek → **Nasıl kullanılır:** Betik ve Bob sürümünü birlikte sakla, güncellemeden önce sonuçları karşılaştır.
- **Senaryo:** Kapaklı kutu → **Nasıl kullanılır:** `assert clearance(kapak, kutu) >= 0.2` ile pay koy, ardından küçük bir köşe parçası basıp gerçek ölçüyü doğrula.
- **Senaryo:** MCP kullanımı → **Nasıl kullanılır:** İlk çağrıda bütün betiği, sonra yalnız değişikliği gönder; uzun sahnede token kullanımını azaltır.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** İndirdiğin programı `SHA256SUMS` ile kontrol et, "Illegal instruction" görürsen `noavx` sürümüne geç.
- **Senaryo:** Oyun dosyası → **Nasıl kullanılır:** Klip adlarını, kemikleri ve malzemeyi hedef motorda aç; Bob'un ön izlemesi motor uyumluluğunun kanıtı değildir.
- **Senaryo:** Uzun canlandırma → **Nasıl kullanılır:** Her onuncu kareyi hızlı kipte üret, çarpışma ve kamera yolunu düzelt, sonra bütün kareleri yüksek kalitede işle.

## Alternatifler
- **OpenSCAD** — Parametrik mekanik parçalar ve oturmuş bir dil istiyorsan.
- **Blender** — Elle modelleme ve tam sahne denetimi gerekiyorsa.
- **sculta** — Ajanlar için başka bir Rust modelleme motorunu karşılaştırmak istiyorsan.
- **CadQuery** — Python ile parametrik CAD ve STEP üretmek istiyorsan.
- **build123d** — Modern Python sözdizimiyle mekanik parça tasarlayacaksan.

## Karar özeti
- ✅ **Kullan:** Ajanın konuşarak tarif ettiğin parçaları üretip kendi geometri hatalarını düzeltmesini istiyorsan.
- ❌ **Kullanma:** Fareyle modelleme veya üretim onaylı mühendislik hesabı gerekiyorsa.
