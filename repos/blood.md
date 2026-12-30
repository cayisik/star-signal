# Blood — yerel makine koduna ve WebAssembly’ye derlenen programlama dili

**Repo:** https://github.com/anomalyco/blood · **Dil:** C · **Lisans:** MIT

## Ne işe yarar?
Blood, belleğin hangi parçadan sorumlu olduğunu derleme sırasında denetler. Fonksiyonlar saat ve dosya sistemi gibi hizmetleri açıkça belirtir. Testlerde bu hizmetlerin yerine denetleyebildiğiniz sürümleri koyabilirsiniz.

Hedef belgesi desteklenen platformları ve kabul edilen alternatif adları ayırıyor. Aynı platformun iki yazımını iki ayrı arka uç gibi saymayın. Mimari kurallar belgesinde her kuralın nerede tanımlandığı ayrıca gösteriliyor. Dil özelliği eklerken inceleme ölçütünü oradan izleyebilirsiniz. İlgili dosyalar — [docs/targets.md](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/docs/targets.md) ve [docs/invariants.md](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/docs/invariants.md).

**Depo yapısı.** [İncelenen sürümde](https://github.com/anomalyco/blood/tree/fe57e413108e68fa00392980d12d3f9b0defc03b) GitHub tarafından listelenen 8096 dosyanın 15 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `pkg/` (2951), `compiler/` (2450) ve `tools/` (733). `pkg/` altında en sık görülen uzantıların dağılımı 2669 `.blood`, 132 `.md` ve 52 `.h`. Test adlandırmasına uyan 27 kaynak dosyası arasında [tools/query-arm64-test.sh](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/tools/query-arm64-test.sh) ve [tools/release-readme-test.sh](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/tools/release-readme-test.sh) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor. GitHub Actions için 17 iş akışı tanımı var. [.github/workflows/ci.yml](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/.github/workflows/ci.yml) ve [.github/workflows/nightly.yml](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/.github/workflows/nightly.yml) üzerinden hangi olayın otomasyonu başlattığına ve çalıştığı ortama bakabilirsiniz.

İsteklerin birbiriyle yarıştığı örneği incelerken hızlı yanıtla doğru yanıtı ayırın. İlk tamamlanan istek hata döndürdüğünde gerideki isteğin sürüp sürmediğini ve çağıranın hangi sonucu aldığını işaretleyin.

Sonraki adımda aynı parametreyi eksik değerle ve açıkça verilen sıfırla karşılaştırın. Bir hizmette bu iki durumdan biri varsayılan sayfa boyutunu seçerken diğeri geçersiz bir istek anlamına gelebilir.

## Kullanım alanları
- Komut satırı araçları geliştirmek.
- Aynı hesaplamayı tarayıcıda ve masaüstünde denemek.
- Zaman aşımına uğrayan görevleri sınamak.

## Avantajlar
- `blood check` önceki denetim sonuçlarını yeniden kullanır.
- Özellik tabanlı testler hata veren girdiyi küçültür.
- Görevler kapsam sona ermeden tamamlanır.

## Dezavantajlar
- 1.0 öncesinde geriye dönük uyumluluk garantisi yok.
- Sahiplik denetiminde bilinen eksikler var.
- Proje, denetlenmemiş TLS ve kriptografi kodunu üretimde kullanmama uyarısı yapıyor.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **18.608** · Fork: **768** · Açık issue/PR: **3.651** · Son commit: [2026-12-28](https://github.com/anomalyco/blood/commit/339c55a01a3b1da9f54e72ed541ffbfc04a33a9f) · Son sürüm: [v0.0.25](https://github.com/anomalyco/blood/releases/tag/v0.0.25) (2026-12-27) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/anomalyco/blood)
- Değerlendirme (2026-12-27): aktif, alfa öncesinde. Derleyici sürümünü sabitleyin.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/anomalyco/blood/commits/fe57e413108e68fa00392980d12d3f9b0defc03b/) aynı güne (2026-12-30) ait. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. İlk yükleme sırasında yapılan düzeltmeler, kullanıcıların daha sonra bildireceği hatalara ne kadar hızlı yanıt verileceğini göstermiyor.

- [2026-12-30 · fe57e41](https://github.com/anomalyco/blood/commit/fe57e413108e68fa00392980d12d3f9b0defc03b) — 7 dosyada 277 satır eklenmiş, 254 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `pkg/trie/radix_tests.blood` ve `pkg/trie/radix.blood`.

- [2026-12-30 · 520e7e4](https://github.com/anomalyco/blood/commit/520e7e4f7fc1d6682c532f8a6bb3399dbdeed0a1) — 1 dosyada 112 satır eklenmiş, 165 satır silinmiş. Değişen dosyalar — `apps/bdev/docs_gate_tests.blood`.

- [2026-12-30 · 24643f2](https://github.com/anomalyco/blood/commit/24643f2ca2c23fb6426617b330bf17c804c16783) — 1 dosyada 108 satır eklenmiş, 188 satır silinmiş. Değişen dosyalar — `pkg/regex/re2_vectors_tests.blood`.

## Best practices

**Dil davranışını nasıl sınarsınız?**

Blood için küçük bir hizmetin dönmesi gereken durum kodunu ve JSON alanlarını deneyden önce tanımlayın. Bir örnek programın değerlendirmesini üç sütuna ayırın. İlkine kaynak düzeyinde beklediğiniz değeri yazın. İkincisine programın hangi koşullarda kabul edildiğini, üçüncüsüne çalıştırıldığı zaman gözlenen sonucu koyun. Bir program derleme aşamasında reddediliyorsa üçüncü sütun boş kalır. Bu durumu çalışma sırasında yanlış değer dönmesiyle aynı hata sınıfına koymak hangi katmanı inceleyeceğinizi belirsizleştirir.

Ağ hizmeti örneğini değerlendirirken eşzamanlı gelen iki isteğin aynı yanıt nesnesini yanlışlıkla paylaşmadığına bakın. İlkine kısa, ikincisine belirgin biçimde uzun bir içerik verin. İki isteğin bitiş sırası değiştiğinde içerikler doğru çağırana dönmeli. Ardından bir isteği geçersiz veriyle gönderdiğiniz kontrollü birim testinde diğerinin sonucunu gözleyin. Başarısız bir işin bütün hizmeti durdurmasıyla yalnız ilgili çağrıya hata dönmesi çok farklı sonuçlar doğurur. Günlük satırlarını zaman sırasından önce istek kimliğiyle eşleştirin.

- **Senaryo:** Süre testi → **Nasıl kullanılır:** Gerçek saati sahte bir saatle değiştirip son geçerli saniyeyi sınayın.
- **Senaryo:** Ayrıştırıcı → **Nasıl kullanılır:** Üretilen girdilerle gidiş dönüş testi yapıp en küçük hatalı örneği saklayın.
- **Senaryo:** Hız ölçümü → **Nasıl kullanılır:** Tek satır değiştirip ilk ve ikinci denetim sürelerini karşılaştırın.

**Uygulama örneği.** Sayfalama örneğinde on kayıt ve beşlik sayfalar seçin. İki dolu sayfadan sonra istemcinin üçüncü isteği hangi koşulda yaptığını işaretleyin. Ardından kayıt sayısını dokuza indirin. Son sayfanın kısa olmasıyla listenin tam sayfa sınırında bitmesi farklı dalları çalıştırır. Aynı örneği yerel hedef ve WebAssembly için yorumlarken dilin verdiği sonucu çalıştırıcının sunduğu giriş ve çıkış olanaklarından ayrı tutun.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [.github/SECURITY.md](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/.github/SECURITY.md) ve [CONTRIBUTING.md](https://github.com/anomalyco/blood/blob/fe57e413108e68fa00392980d12d3f9b0defc03b/CONTRIBUTING.md).

## Alternatifler
Yerleşik bir servisi taşımayı düşünüyorsanız önce küçük bir uç noktadaki hata dönüşlerini ve dağıtım paketini karşılaştırın. Go ile Rust için ekipte zaten bulunan derleme ve gözlem araçlarının maliyeti düşüktür. Blood için aynı işlevi yazma süresine hata ayıklayıcı ve paketleme desteğini araştırma süresini de ekleyin.

- **Rust** — kararlı bir araç zinciriyle sahiplik denetimi için.
- **Go** — çöp toplamalı ağ servisleri için.

## Karar özeti
- ✅ **Kullan:** Yeni bir dilin test araçlarını küçük bir prototipte denemek istiyorsan.
- ❌ **Kullanma:** Üretimde kararlı API veya denetlenmiş TLS gerekiyorsa.
