# naimer-keyboard — On tuşla yazdıran, hangi kelimenin kastedildiğini Mac'teki yerel dil modelinin çözdüğü klavye

**Repo:** https://github.com/jackn11/naimer-keyboard · **Dil:** Swift · **Lisans:** NOASSERTION

## Ne işe yarar?
Naimer Keyboard, parmaklarınızı ana satırdan (home row — klavyenin orta sırası) kaldırmadan, her tuşun sütununun tamamını temsil ettiği on tuşla yazdırır: a ile q/a/z, s ile w/s/x gibi; hangi kelimeyi demek istediğinizi Mac'te çalışan bir dil modeli (language model — metinden sonraki kelimeyi tahmin eden yapay zekâ) satır bağlamından çözer. Model, Meta Llama 3.2 1B'nin 8 bit'e çevrilmiş hâlidir ve tamamen Mac'te çalışır, yazdığınız hiçbir şey bilgisayardan çıkmaz. Yalnızca İngilizce metin, Apple silicon (M1+) Mac ve macOS 14+ ister.

## Kullanım alanları
- Elleri kaldırmadan hızlı İngilizce yazma: `ghd ajkdk gflsh` yazınca "the quick brown fox" çıkması
- Aynı satırda düzeltme: önceki kelimeler yazdıkça değişebilir (50 kelime geriye kadar), duraklayınca satırın tamamı modelin okumasıyla görünür
- Yanlış kelimeyi değiştirme: iki Shift'e birlikte basıp bırakmak son kelimenin/son satırın bir sonraki okumasını getirir
- Tek elle yazma: birkaç tuştan sonra karşı yarının tuşları da aynı tuşa eşlenir (j↔f, u↔r gibi), diğer yarıya basınca geri döner
- Kişi adlarını doğru yazma: izin verirseniz kişiler listenizdeki adları okuyup yazarken doğru yazabilir
- 26 tuş kipine geçme: sağ Option'a üç kez hızla dokununca her harf kendi tuşuna döner ve klavye yalnızca yazım hatalarını düzeltir

## Avantajlar
- Gizlilik gerçekten yerel: yazdıklarınız Mac'ten çıkmaz, model 1,3 GB ile cihazda çalışır; kişiler okuma izni ayrıca sorulur ve vermezseniz klavye yine çalışır
- Parmaklar sabit: on tuşun her biri bir sütun, hareket yalnızca ana satırda; boşluk, Return, Backspace, rakamlar ve işaretler normal çalışır
- Bağlamsal akıllı çözüm: model satırın tamamını görür, önceki kelimeleri siz yazdıkça yeniden yorumlar — tek harf hatasında bütün satırı silmenize gerek kalmaz
- İki düzeltme yolu: tek harfin tam karşılığı için kendi tuşuna basın, yanlış kelime için iki Shift'i birlikte bırakın; hangi elin ilk bırakıldığına göre son kelime ya da satır değişir
- Tek el ve 26-tuş kipleri hazır: alışma döneminde yarım düzen, sonra tam klavye; menü çubuğundaki N ya da sağ Option'a çift dokunarak kapatınca klavye normale döner
- Kurulum adımları dürüst yazılı: notere (notarization — Apple onayı) tabi olmadığı, ~3 GB yer (model 1,3 GB) ve ABD/ABC düzen şartı README'de açıkça söyleniyor

## Dezavantajlar
- Tek geliştirici ve çok yeni: 17 Aralık 2026'da açıldı, v1.0.28 23 Aralık; tek katkıcı, 109 yıldız — v1.0.x sürümü sık güncelleniyor ama devamlılık bir kişiye bağlı
- Lisans ticari kullanıma kapalı: kod PolyForm Noncommercial 1.0.0 (ticari olmayan kullanım), model Meta Llama 3.2 Community License ve 136M Keystrokes veri seti de ticari olmayan koşullara bağlı (gh etiketi NOASSERTION görünür)
- İngilizce ve ABD düzeni şart: Apple silicon M1+, macOS 14+, ABD ya da ABC klavye düzeni gerekir; Türkçe ve başka dillerde yazma desteklenmez
- İmzalı değil, kurulum sürtüşmeli: macOS ilk açılışta reddeder, System Settings > Privacy & Security'den "Open Anyway" gerekir ve parolanızı girmeniz istenir; kurulum birkaç dakika sürer
- Öğrenme eğrisi var: sütun düzeni, iki Shift'in ince farkı ve tek-el kipinin otomatik geçişini alışmak zaman alır; nadir kelimeler ve adlar modelin yanlış okumasına açık
- Kişi listesi izni hassas: adları doğru yazabilmek için kişilerinizi okur; izin vermezseniz çalışır ama iş için kullanılan Mac'te bu izin kurumsal açıdan sorgulanabilir

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **109** · Fork: **8** · Açık issue: **2** · Son commit: [2026-12-23](https://github.com/jackn11/naimer-keyboard/commit/0a03dd61dddfb0fc904eed86ddadae7557d63f34) · Son sürüm: [v1.0.28](https://github.com/jackn11/naimer-keyboard/releases/tag/v1.0.28) (2026-12-23) · Son push: 2026-12-23 · Arşiv: hayır · [GitHub](https://github.com/jackn11/naimer-keyboard)
- Değerlendirme (2026-12-27): **bakımda** — 17 Aralık'ta açıldı, 23 Aralık'ta v1.0.28 çıktı ve son commit o gün; dört gündür sessizlik tek geliştiricili projede olağan ama yedek yok.

## Best practices
- **Senaryo:** İlk gün alışma → **Nasıl kullanılır:** 26-tuş kipinde (sağ Option'a üç kez hızlı dokunma) başlayıp yalnızca yazım düzeltmesini izleyin; on-tuş kipine geçince kısa cümlelerle sütun düzenini ve iki Shift düzeltmesini ayrı ayrı deneyin
- **Senaryo:** Bir kelimenin yanlış çıktığını görme → **Nasıl kullanılır:** Silmek yerine iki Shift'e birlikte basıp bırakın; son kelime için sol Shift'i önce, satırın tamamı için sağ Shift'i önce bırakın
- **Senaryo:** Tek elle yazmak zorunda kalma → **Nasıl kullanılır:** Birkaç tuştan sonra klavye tek ele geçer, karşı yarıyı da aynı el yazar; sabitlemek isterseniz `naimer-keyboard hand right` ya da `left` komutunu kullanın
- **Senaryo:** Kişi adlarını doğru yazdırma → **Nasıl kullanılır:** macOS kişilerinize erişim sorusuna bilinçli izin verin ya da vermeyin; vermezseniz adları harf harf kendi tuşuna basarak yazın
- **Senaryo:** Kurulumda takılma → **Nasıl kullanılır:** DMG ilk açılışta reddedilirse System Settings > Privacy & Security'ye gidip "Open Anyway" deyin; model 1,3 GB olduğu için yerin ~3 GB boş olduğundan emin olun, ABD/ABC düzeni seçili olmalı

## Alternatifler
- **Standart QWERTY + macOS dikte (Dictation)** — aynı Mac'te İngilizceyi konuşarak yazmak yeterliyse; Naimer'in gizliliği ve dokunmatik yazma disiplini yoktur ama öğrenme gerekmez
- **Colemak / Dvorak düzeni** — parmak hareketini azaltmak ama tam tuş düzenini korumak istiyorsan; Naimer gibi model çözümü yoktur, her harf yine kendi tuşundadır
- **Karabiner-Elements ile tuş eşleme** — kendi düzenini/tek el kipini macOS'un her yerinde istiyorsan; Naimer hazır model ve düzeltme akışını sunar, Karabiner yalnızca eşler
- **Ergonomik bölük (split) harici klavye** — fiziksel rahatlık asıl sorun ise; Naimer yazılımı on tuşa indirir ama bilek desteği ve tuş hissi harici donanımdadır

## Karar özeti
- ✅ **Kullan:** Apple silicon Mac'te İngilizce yazıyor, parmaklarını ana satırda tutup on tuşla yazmanın ve hiçbir şeyin Mac'ten çıkmamasının karşılığını öğrenme süresiyle ödemeye razıysan.
- ❌ **Kullanma:** Ticari amaçla kullanacaksan (PolyForm Noncommercial + Llama koşulları); Türkçe ya da ABD dışı düzende yazıyorsan; imzalı kurulum bekliyorsan; ya da tek geliştiricili v1.0.x'i iş makinenin tek klavyesi yapacaksan.
