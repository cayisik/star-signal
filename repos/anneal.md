# anneal — Rust kodunun davranışını Lean 4 ile doğrulama

**Repo:** https://github.com/google/anneal · **Dil:** Lean · **Lisans:** BSD-2-Clause, Apache-2.0 veya MIT (seçimlik)

## Ne işe yarar?
Anneal, Google'ın Rust kodu için geliştirdiği biçimsel doğrulama aracıdır. Kodunu, beklenen davranışın tanımını ve bu tanımın ispatını birlikte denetler. Sonunda neyin kanıtlandığını, neyin varsayıldığını ve neyin tutmadığını ayıran bir rapor verir. Asıl hedefi, derleyicinin denetleyemediği `unsafe` Rust kodudur; ispatlar Lean 4 ile yazılır.

Sorun şu örnekle anlaşılır: `unchecked_div_exact` işlevi, bölen sıfır olduğunda tanımsız davranışa yol açar ama Rust'ın tür sistemi bunu imzada anlatamaz. Kod derlenir, hata çalışırken ortaya çıkar. Anneal bu koşulu makinenin denetleyebileceği bir kurala dönüştürür. `cargo check` türleri denetlerken `cargo anneal verify` türlerin yanına yazdığın davranış kurallarını ve Lean ispatını koyar. Verilen söz koşulludur: varsayım listesi doğruysa ve araç hata vermediyse, denetlenen kod yazdığın kurala uyar.

Rapor üç soruya cevap verecek biçimde düşünülmüş: hangi kural ispatlandı, hangi bilgi doğru kabul edildi ve nerede tutarsızlık çıktı. Kod incelemesinde en değerli bölüm çoğu zaman ikincisidir, çünkü hatalı bir varsayım kusursuz ispatı da işe yaramaz hâle getirir.

## Kullanım alanları
- `unsafe` işlevlerin güvenlik koşullarını makineye denetletmek.
- Bölme veya dizin erişimi gibi sınır davranışlarını kesin tanımlamak.
- Kod değişince eski ispatın hâlâ geçerli olduğunu görmek.
- Kütüphane incelemesinde hangi varsayımlara güvenildiğini belgelemek.
- Biçimsel doğrulama öğrenmek veya araştırmak.
- `unsafe` blok yazan ekibin gözden geçirme yükünü kod satırlarından şartnameye taşımak.
- Rust'ın orta düzey gösterimi (MIR) üzerinde anlam bilgisi araştırması yapmak.

## Avantajlar
- **Varsayımlar gizlenmez:** rapor kanıtlanan ile kabul edilen kısmı ayırır.
- **Bellek güvenliğinin ötesi:** kendi davranış kurallarını da ifade edebilirsin.
- **İspatı bulan ile denetleyen ayrı:** hatalı bir ispat betiği doğrulamayı bozar, ama yanlış sonucu çekirdekten geçirememesi hedeflenir.
- **Kendi modeli de sınanıyor:** Miri ve `rustc` ile farklılık testleri ve mutasyon testleri var.
- **Ajan becerileri:** şartname yazma ve ispat büyütme için hazır yönergeler bulunuyor.
- **Güvenilen kısım küçük tutuluyor:** hataya kapalı olması gereken kod `trusted/` altında toplanmış; ispat kitaplıkları ve taktikler bunun dışında.
- **Tehdit modeli yazılı:** hangi ortamda ve hangi varsayımlarla sonuca güvenileceği ayrı belgede anlatılıyor.
- **Derleme koşulları kaydediliyor:** kullanılan bayraklar, hedef yerleşim ve kapsam ispatla ilişkilendiriliyor; farklı bir derlemenin sonucu aynı sanılmıyor.
- **Üç lisanstan biri seçilebilir:** BSD, Apache ve MIT seçenekleri şirket kullanımını kolaylaştırıyor.
- **Hata bulmada bugünden yararlı:** proje kendini kesin doğruluk hakemi saymıyor, ama şartname ile kodun uyuşmadığı yeri göstermenin şimdiden değerli olduğunu belirtiyor.

## Dezavantajlar
- **Alfa sürüm:** README, doğruluk için güvenilir hakem olmadığını, hata bulmada yararlı olduğunu açıkça yazıyor.
- **Lean bilgisi gerekir:** şartnameler şimdilik Rust dosyasında değil, ayrı Lean modüllerinde.
- **Kapsam sınırlı:** ham işaretçi ve dilim desteği deneysel; evrensel karşılık ispatları işaretçisiz temel profili kapsıyor.
- **Rust dışı kod denetlenmez:** FFI ve satır içi assembly varsayım olarak yazılmalı.
- **Yanlış şartname yanlış güven verir:** tanımlamadığın davranış ispatın dışında kalır.
- **Düzenli sürüm yok:** GitHub'daki son sürüm bir CI motoru etiketi.
- **Rapor sürümü eksik bilgi tutuyor:** açık bir kayıt, üçüncü sürüm raporların `rustc` ve derleyici commit bilgisini atladığını söylüyor (#1131).
- **Küçük işlev bile zaman ister:** kodun yanına şartname ve ispat yazılır; kod değişince üçünü birlikte güncellemek gerekir.
- **Rust sözdiziminde şartname yolu güvenilen çekirdekte değil:** dönüştürücü araç kolaylık sağlar ama üretilen Lean kuralını okumalısın.
- **İki dilli bakım yükü var:** Rust değişikliğini yapan kişi Lean dosyasını güncelleyemiyorsa doğrulama kısa sürede geride kalır; ekipte en az iki kişi ispatı okuyabilmeli.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **4.924** · Fork: **167** · Açık issue/PR: **563** · Son commit: [2026-12-22](https://github.com/google/anneal/commit/67c96c46aa870c93d8bb0d4df4c82c163db879af) · Son sürüm: [ci-engine-36e62be82a5c](https://github.com/google/anneal/releases/tag/ci-engine-36e62be82a5c) (2026-12-16) · Son push: 2026-12-22 · Arşiv: hayır · [GitHub](https://github.com/google/anneal)
- Değerlendirme (2026-12-30): **aktif araştırma** — 24 Kasım 2026'da açıldı; açık PR'ların çoğu ispat kapsamını genişletiyor. Ana dalda son değişiklik 22 Aralık. Belgeler incelendi, ispat çalıştırılmadı.

## Best practices
- **Senaryo:** Pilot → **Nasıl kullanılır:** Tek, küçük ve işaretçisiz bir işlev seç; önce yanlış şartname verip aracın reddettiğini gör.
- **Senaryo:** Kod inceleme → **Nasıl kullanılır:** Rapordaki her varsayımın yanına onu kimin, nasıl sağladığını yaz.
- **Senaryo:** `unsafe` kütüphane → **Nasıl kullanılır:** Anneal'ı Miri, fuzz testi ve insan incelemesinin yerine değil yanına koy.
- **Senaryo:** Sürekli denetim → **Nasıl kullanılır:** Kaynak commit'ini ve Rust/Lean sürümlerini sabitle; araç değişince ispatları yeniden denetle.
- **Senaryo:** İlk öğrenme → **Nasıl kullanılır:** README'deki bölme örneğini kullan; "bölen sıfır değil" koşulunu çıkarıp ispatın nerede durduğunu izle.
- **Senaryo:** CI → **Nasıl kullanılır:** Yalnız "geçti" yazısını saklama. Varsayım günlüğünü de derleme çıktısına ekle ve yeni varsayım gelirse insan onayı iste.
- **Senaryo:** FFI kullanan kitaplık → **Nasıl kullanılır:** Dış C çağrılarını ayrı listele; Anneal'ın bunları denetlemeyip kabul ettiğini inceleme notuna yaz.
- **Senaryo:** Araç seçimi → **Nasıl kullanılır:** Aynı küçük `unsafe` işlevi Miri testi, Kani denetimi ve Anneal ile incele. Hangi hatayı hangisinin yakaladığını yazmadan bütün depoya yayma.
- **Senaryo:** Alfa sürüm → **Nasıl kullanılır:** Araç güncellemesini ayrı dalda yap, eski raporla yeni varsayım listesini yan yana koy ve yalnız fark açıklanınca birleştir.

## Alternatifler
- **Kani** — Lean yazmadan sınırlı model denetimi istiyorsan.
- **Verus** — Şartnameyi Rust kodunun içinde yazmak istiyorsan.
- **Miri** — Çalışan testlerdeki tanımsız davranışı bulmak yetiyorsa.
- **Creusot** — Rust işlevlerine ön ve son koşul yazıp başka bir ispat altyapısı kullanmak istiyorsan.
- **Prusti** — Rust doğrulamasını daha eski bir akademik araçla karşılaştıracaksan.

## Karar özeti
- ✅ **Kullan:** Lean bilen bir ekipte küçük ve kritik bir Rust işlevini derinlemesine inceliyorsan.
- ❌ **Kullanma:** Otomatik güvenlik onayı, hızlı kurulum veya tüm Rust özelliklerini kapsayan olgun bir araç arıyorsan.
