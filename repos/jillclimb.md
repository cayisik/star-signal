# jillclimb — Rust uygulamalarına gömülebilen deneysel JavaScript ve WebAssembly yorumlayıcıları

**Repo:** https://github.com/openai/jillclimb · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
jillclimb, JavaScript kodunu uygulamanın kendi sürecinde çalıştırır. WebAssembly için willclimb yorumlayıcısını ayrı kullanabilir veya JavaScript içinden çağırabilirsiniz. Kaynak sınırlarını ana uygulama belirler.

İki kitaplık girişinde de parse adıyla karşılaşırsınız. JavaScript tarafında ayrıca compile girişi var. Bir girdi kabul edildiğinde hangi ara nesnenin üretildiğini ve çalıştırmanın ne zaman başladığını okuyun. Ayrıştırma süresini çalıştırma süresine eklemek özellikle kısa örneklerde kıyası etkiler. İlgili dosyalar — [jillclimb/lib.rs](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/jillclimb/lib.rs) ve [willclimb/lib.rs](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/willclimb/lib.rs).

**Depo yapısı.** [İncelenen sürümde](https://github.com/openai/jillclimb/tree/e5474ac9121e949be6c1de8c71cf2e58aa5415dc) GitHub tarafından listelenen 14103 dosyanın 17 tanesi doğrudan kökte. Dosya sayısına göre öne çıkan dizinler `tests/` (12813), `jillclimb/` (937) ve `build/` (114). `tests/` altında en sık görülen uzantıların dağılımı 6405 `.js`, 3357 `.rs` ve 1119 `.textproto`. Test adlandırmasına uyan 9763 kaynak dosyası arasında [build/sandbox_test.rs](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/build/sandbox_test.rs) ve [build/host_policy_test.rs](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/build/host_policy_test.rs) bulunuyor. Bu sayı test senaryosu adedini veya kapsama oranını vermiyor.

Ana uygulama canlı bellekle yürütme bütçesini ayrı belirleyebiliyor. Bir örneğin az bellek kullanması kısa sürede biteceğini göstermez. Duraklatıp sürdürme davranışını incelerken daha önce biten bir giriş çıkış işleminin ikinci kez gerçekleşip gerçekleşmediğine bakın.

İki yorumlayıcıyı ayrı ayrı gömmek mümkün olduğundan önce uygulamanın gerçekten hangi dili kabul etmesi gerektiğini belirleyin. Yalnız tek dil kullanıyorsanız aralarındaki köprünün bakım maliyetini üstlenmeniz gerekmeyebilir.

## Kullanım alanları
- Kullanıcı tanımlı dönüşümleri denemek.
- Bir Wasm eklentisini Rust’tan çağırmak.
- Betiklerin bellek tüketimini karşılaştırmak.
- Girdi bekleyen bir hesabı duraklatmak.

## Avantajlar
- İşlem bütçesi ve canlı bellek ayrı sınırlanır.
- Saat ve rastgelelik kaynaklarını uygulama sağlar.
- Duraklatılan görev tamamlanmış çağrıları yinelemeden sürer.
- Yorumlayıcılar Rust standart kitaplığına ihtiyaç duymaz.

## Dezavantajlar
- Proje deneysel ve kararlı sürümü yok.
- Girdi ve çıktı bağlantılarını uygulama geliştiricisi kurar.
- Bazı ISO dışı tarihlerde Date.parse uyumsuzluğu bildirilmiş.
- Büyük dizilerde tekrarlı shift() çağrıları için performans sorunu bildirilmiş.

## Repo sağlığı
- **Veri tarihi 2026-12-28:** Yıldız: **936** · Fork: **70** · Açık issue/PR: **21** · Son commit: [2026-12-22](https://github.com/openai/jillclimb/commit/e5474ac9121e949be6c1de8c71cf2e58aa5415dc) · Son sürüm: yok · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/openai/jillclimb)
- Değerlendirme (2026-12-27): aktif, erken aşamada. Kendi betiklerinizle uyumluluğu ölçün.

**Geliştirme geçmişi.** [Ana dalda incelenen 30 kayıt](https://github.com/openai/jillclimb/commits/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/) 2026-12-19 ile 2026-12-22 arasındaki 4 ayrı güne dağılıyor. Bu kayıtlarda birden çok üst commit içeren bir birleştirme bulunmuyor. Bu pencere en yeni 30 kayıtla sınırlı. Daha eski sürümlerin yayın aralığını bu örneklemden çıkarmak doğru olmaz.

- [2026-12-22 · e5474ac](https://github.com/openai/jillclimb/commit/e5474ac9121e949be6c1de8c71cf2e58aa5415dc) — 7 dosyada 182 satır eklenmiş, 16 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `tests/suites/compatibility/shared/lib.rs` ve `tests/suites/wasm_aggregate/test.rs`.

- [2026-12-22 · 2c261b5](https://github.com/openai/jillclimb/commit/2c261b5fc05df30c14dd508f459d881abd092516) — 54 dosyada 1914 satır eklenmiş, 430 satır silinmiş. Satır farkının en yüksek olduğu iki dosya `jillclimb/runtime/extension/lib.rs` ve `willclimb/runtime/engine/lib.rs`.

- [2026-12-22 · 260d09e](https://github.com/openai/jillclimb/commit/260d09e6e06f6a7c75f2512f999007ab7816dd5d) — 1 dosyada 12 satır eklenmiş, 2 satır silinmiş. Değişen dosyalar — `tests/benchmarks/callgrind/events/test.rs`.

## Best practices

**Dil davranışını nasıl sınarsınız?**

jillclimb denemesinde aynı girdinin JS ve Wasm yollarında hangi veri türüne çevrildiğini önceden belirleyin. Bir örnek programın değerlendirmesini üç sütuna ayırın. İlkine kaynak düzeyinde beklediğiniz değeri yazın. İkincisine programın hangi koşullarda kabul edildiğini, üçüncüsüne çalıştırıldığı zaman gözlenen sonucu koyun. Bir program derleme aşamasında reddediliyorsa üçüncü sütun boş kalır. Bu durumu çalışma sırasında yanlış değer dönmesiyle aynı hata sınıfına koymak hangi katmanı inceleyeceğinizi belirsizleştirir.

Küçük bir aralık örneğiyle başlayın. Başlangıcı dahil, sonu hariç bir aralık için iki uç eşit olduğunda sonuç boş olmalı. Ardından yalnız bitişi bir artırıp tek değer döndüğünü sınayın. Son aşamada aynı hesaplamayı çağıran başka bir işlev ekleyin. Bu değişiklik davranışı etkilerse parametre aktarımı, sayı gösterimi ve dönüş türü gibi sınırları tek tek gözden geçirin. Ölçüm alıyorsanız programı hazırlama süresiyle tekrar eden çağrıların süresini ayrı kaydedin. İlk yükleme maliyetini her çağrıda yeniden ödeyen bir karşılaştırma kısa işlerin ne kadar sürdüğünü olduğundan farklı gösterir.

- **Senaryo:** İlk deneme → **Nasıl kullanılır:** tests/suites/host/example.rs örneğini küçük bir dönüşüme uyarlayın.
- **Senaryo:** Bütçe → **Nasıl kullanılır:** Aynı girdide işlem ve bellek sınırlarını ayrı ayrı düşürerek duraklama davranışını kaydedin.
- **Senaryo:** Tarih testi → **Nasıl kullanılır:** ISO biçimli örneklerle beklenen zaman damgalarını karşılaştırın.

**Uygulama örneği.** Bir ders örneğinde aynı küçük tamsayı hesabını iki dilde tanımlayın. Önce girdiyi ve beklenen sonucu elle yazın. Ardından yorumlayıcının hangi türleri kabul ettiğini ve sonucu ana Rust uygulamasına nasıl geri verdiğini izleyin. Kesirli bir girdi eklediğinizde iki dilin sayı kuralları ayrılabilir. Böyle bir farkı doğrudan yorumlayıcı hatası diye kaydetmeden önce kaynak dillerin beklenen davranışını kontrol edin.

**İnceleme kapsamı.** 30 Aralık 2026 tarihinde [README.md](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/README.md) ile bu sürümün dosya ağacı incelendi. Yukarıdaki deneme bir değerlendirme önerisidir. Uygulamayı çalıştırarak ölçüm yapmadık. Ek belgeler — [CONTRIBUTING.md](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/CONTRIBUTING.md) ve [SECURITY.md](https://github.com/openai/jillclimb/blob/e5474ac9121e949be6c1de8c71cf2e58aa5415dc/SECURITY.md).

## Alternatifler
Yalnız WebAssembly yükleyen bir uygulamada Wasmtime, C ile bütünleşen küçük bir JavaScript katmanında QuickJS doğal karşılaştırma noktalarıdır. Rust ana programınızın iki tür girdiyi de ele alması gerekiyorsa hata türlerinin ve bellek sahipliğinin iki sınırda nasıl taşındığını inceleyin. Başlangıçta yalnız tek bir sayısal dönüş değeri seçin.

- **Wasmtime** — yalnızca Wasm çalıştırmak için.
- **QuickJS** — küçük bir C tabanlı JavaScript motoru için.

## Karar özeti
- ✅ **Kullan:** Rust içinde kaynak sınırları olan betik yürütmeyi prototiplemek istiyorsan.
- ❌ **Kullanma:** Üretimde doğrulanmış bir süreç yalıtımı garantisi gerekiyorsa.
