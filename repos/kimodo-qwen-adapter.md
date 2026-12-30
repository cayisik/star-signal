# kimodo-qwen-adapter — Kimodo ile hareket üretirken GPU belleği ihtiyacını azaltan metin kodlayıcı

**Repo:** https://github.com/ubaada/kimodo-qwen-adapter · **Dil:** Python · **Lisans:** Apache-2.0 (README)

## Ne işe yarar?
Bu adaptör, NVIDIA'nın metinden insan hareketi üreten Kimodo modelini daha az ekran belleğiyle çalıştırır. Kimodo'nun büyük Llama 3 metin kodlayıcısı yerine küçük Qwen modeli kullanır. "El sallıyor" gibi İngilizce bir tarif verip kendi iskeletli GLB karakterine hareket ekleyebilirsin. Hareket modelini yeniden eğitmeye gerek yoktur.

## Kullanım alanları
- Oyun karakterine kısa hareket üretmek.
- Metinden yürüme, zıplama veya selamlaşma denemek.
- Hareketi farklı insansı iskelete aktarmak.
- Az bellekli ekran kartında Kimodo kullanmak.

## Avantajlar
- **Büyük bellek kazancı:** yazarın ölçümünde toplam kullanım 17,2 GB'tan 2,43 GB'a düşmüş.
- **Daha küçük kip:** 4 bit seçenekte 1 GB'ın altı bildiriliyor.
- **Hazır karakter akışı:** GLB verip hareketli GLB alabiliyorsun.
- **Karşılaştırma var:** 64 örnekte ilk sonuç başarısı Llama ile aynı ölçülmüş.

## Dezavantajlar
- **Aynı hareketi vermez:** aynı tohumda Llama sonucundan ortalama 0,232 metre eklem farkı bildirilmiş.
- **Test küçük:** 64 istem ayak kayması, el teması ve uzun hareket kalitesini kanıtlamaz.
- **NVIDIA ve CUDA odaklı;** Kimodo ağırlıkları ile lisansı ayrıca gerekir.
- **İskelet şart:** hareketsiz GLB'yi otomatik iskeletlendirmez.
- **Tek günlük repo:** sürüm ve ayrı lisans dosyası yok; Apache-2.0 beyanı README'de.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **422** · Fork: **43** · Açık issue/PR: **0** · Son commit: [2026-12-18](https://github.com/ubaada/kimodo-qwen-adapter/commit/9d78389a1478e1e622adf80adf9448e449cb5973) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/ubaada/kimodo-qwen-adapter)
- Değerlendirme (2026-12-30): **durgun** — 18 Aralık 2026'da açıldı, aynı gün son kez değişti. Belgeler incelendi, hareket üretilmedi.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Hazır demodan aynı hareketi seç, sonra kendi karakterinde kısa el sallama üret.
- **Senaryo:** Kontrol → **Nasıl kullanılır:** Ayakların kaydığını, ellerin gövdeye girdiğini ve başlangıç/bitiş uyumunu izle.
- **Senaryo:** Çeşitler → **Nasıl kullanılır:** Aynı istemi birkaç tohumla dene, metin kodlayıcısını yalnız bellek yüzünden suçlama.

## Alternatifler
- **Mixamo** — Hazır ve denenmiş hareket seçmek yetiyorsa.
- **mov2rig** — Videodaki gerçek hareketi karaktere aktaracaksan.
- **Kimodo ile Llama 3** — Bellek yeterliyse ve özgün ayarı istiyorsan.

## Karar özeti
- ✅ **Kullan:** NVIDIA kartında bellek az olduğu için Kimodo kullanamıyor ve kısa hareket denemesi yapıyorsan.
- ❌ **Kullanma:** Temiz ayak teması, uzun sahne, iskeletsiz model veya bakım garantisi gerekiyorsa.
