# leanvidhan — Hindistan Anayasası’nın değişiklik geçmişini Lean ile inceleyen proje

**Repo:** https://github.com/Kuberwastaken/leanvidhan · **Dil:** Lean · **Lisans:** Apache-2.0

## Ne işe yarar?
Leanvidhan, Hindistan Anayasası'nın 1949 metnini ve 106 değişikliğini bilgisayarın izleyebileceği 710 düzenleme hâlinde sunar. Hangi kelimenin ne zaman eklendiğini veya kaldırıldığını görebilirsin. Lean 4, seçilen alıntıların kaynakla birebir uyuşmasını denetler. Site ayrıca kanunların birbirine atıflarını ve varsayımsal değişikliklerin etkisini inceletir.

## Kullanım alanları
- Bir anayasa ifadesinin geçmişini izlemek.
- Eski madde veya kaldırılmış kanun atıflarını araştırmak.
- Hukuk metninde makineyle doğrulanabilen kısmı görmek.
- Eğitim için bir değişikliğin metin etkisini denemek.

## Avantajlar
- **Değişiklik geri oynatılabilir:** yalnız bugünkü metin değil, ara tarihler de kurulabiliyor.
- **Alıntı denetimi:** metin farkı kaynakla karşılaştırılıyor.
- **Görsel geçmiş:** kelimelerin hangi değişiklikten geldiği renkle izleniyor.
- **Sınırlar bölümünün bulunması** ve Apache 2.0 kaynak lisansı.

## Dezavantajlar
- **Lean hukuki yorumu kanıtlamaz:** metin eşleşmesi doğru olsa da kuralın anlamı insan yorumudur.
- **Uzman incelemesi yok:** README hukukçu ve hakem denetimi yapılmadığını belirtiyor.
- **Bazı bulgular itirazda:** 168. madde kaydının "kanıtlandı" etiketi düzeltme bekliyor (#10); eksik hükümler ve güncelliğini yitiren sonuçlar bildirilmiş (#11).
- **Merkezî kanun derlemesi 2023'te bitiyor;** güncel hukuk kaynağı olarak kullanma.
- **Hindistan'a özgü;** başka ülkenin anayasasını doğrudan incelemez.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **253** · Fork: **42** · Açık issue/PR: **7** · Son commit: [2026-12-14](https://github.com/Kuberwastaken/leanvidhan/commit/d2c49c54e5cf050c0edb88f1b5d9706bd50c44b0) · Son sürüm: yok · Son push: 2026-12-14 · Arşiv: hayır · [GitHub](https://github.com/Kuberwastaken/leanvidhan)
- Değerlendirme (2026-12-30): **durgun araştırma** — 8 Aralık 2026'da açıldı, son değişiklik 14 Aralık. Belgeler ve düzeltme kayıtları incelendi, hukuki sonuçlar doğrulanmadı.

## Best practices
- **Senaryo:** Atıf bulmak → **Nasıl kullanılır:** Sitedeki sonucu resmî metin ve değişiklik kanununda ayrı ayrı aç.
- **Senaryo:** Araştırma → **Nasıl kullanılır:** "Metin birebir kontrol edildi" ile "hukuki sonuç kanıtlandı" ifadelerini ayrı yaz.
- **Senaryo:** Kaynak göstermek → **Nasıl kullanılır:** Commit ve veri tarihini ekle, #10 ile #11'deki itirazları kontrol et.

## Alternatifler
- **India Code** — Güncel resmî kanun metnini arayacaksan.
- **Git** — Kendi iki belgenin kelime farkını görmek yetiyorsa.
- **Hukuk uzmanı** — Bir hak, dava veya yükümlülük hakkında karar vereceksen.

## Karar özeti
- ✅ **Kullan:** Hindistan Anayasası'nın metin geçmişini ve biçimsel denetim yöntemini araştırıyorsan.
- ❌ **Kullanma:** Bağlayıcı hukuki görüş, tamamen güncel kanun veya başka ülke hukuku gerekiyorsa.
