# rustify — Rust’a taşınan kodu özgün programla karşılaştıran Mac uygulaması

**Repo:** https://github.com/erkamyaman/rustify · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
Rustify, var olan işlevi, komut satırı programını veya HTTP sunucusunu Rust'a taşımaya yardım eden masaüstü uygulamasıdır. Önce programın zamanı nerede harcadığını ölçebilir. Sonra seçtiğin yapay zekâ aracına görevi verir; eski ve yeni sürümü aynı girdilerle çalıştırıp sonuçlarını karşılaştırır. Kod kendi çalışma kopyasında kalır.

Araç iki soruyu ayırır: taşımaya değer mi ve taşınan sürüm aynı işi yapıyor mu? Assess bölümü gerçek iş yükünü bir kez çalıştırıp hangi işlevin süreden ne kadar pay aldığını gösterir. Bir işlev bütün sürenin onda birini kullanıyorsa, onu sonsuz hızlı yapmak bile toplamı en çok yaklaşık yüzde 11 hızlandırır. Bu basit sınır, haftalarca sürecek gereksiz bir yeniden yazımı önleyebilir.

Taşıma tarafında eski programın cevabı kaydedilir. Ajan ayrı bir kopyada Rust kodu yazar, Rustify derler ve aynı girdileri tekrar verir. Çıktı farklıysa ajan en fazla iki kez daha dener. Son karar yine `work/rust-port` klasöründeki kodu okuyan kişidedir.

## Kullanım alanları
- Rust'a taşımanın gerçekten hız kazandırıp kazandırmayacağını ölçmek.
- Küçük komut satırı aracını yeniden yazmak.
- Eski ve yeni API yanıtlarını karşılaştırmak.
- Taşıma görevini ajansız, yalnız planla incelemek.
- Python betiğinin açılış süresi ile hesap süresini ayırmak.
- Go veya Ruby aracını tek dosyalık Rust programına dönüştürmeyi denemek.
- Ajan vermeden önce hazırlanan görev metnini ekipçe gözden geçirmek.

## Avantajlar
- **Ölçümden başlar:** yavaş bölüm küçükse baştan taşımamayı önerebiliyor.
- **Aynı girdilerle tekrar:** çıktı ve HTTP durum farkını bulabiliyor.
- **Asıl kod ayrı:** ajan başka çalışma kopyasında yazıyor.
- **Yapay zekâsız görev dosyası** hazırlayabilir; lisans MIT.
- **Altı kaynak dili var:** Python, JavaScript, TypeScript, Go, Java ve Ruby projelerinde başlangıç yapabiliyorsun.
- **JSON karşılaştırması ayarlanıyor:** anahtar sırası ve boşluk farkını yok sayabilir, değer ve dizi sırasını korumaya devam edebilirsin. Gereksiz hata sayısı azalıyor.
- **Dışarı giden veri görülebiliyor:** Pro puanı istemeden önce gönderilecek isteği açıyor; işlev ve dosya adlarının bilgisayarda kaldığı belirtiliyor.
- **Ücretsiz ilk yanıt var:** terminaldeki `worth-it` komutu Pro anahtarı olmadan da özgün programın kalmasının daha iyi olduğunu söyleyebiliyor.

## Dezavantajlar
- **Eşleşme tam kanıt değildir:** yalnız verdiğin girdiler sınanır.
- **Çalıştırılan programa kendi yetkilerin verilir:** yabancı repoda komut başlatma.
- **İptal eksik:** çalışan iş yükü ve alt süreçleri durdurma kaydı hâlâ açık ([#15](https://github.com/erkamyaman/rustify/issues/15)).
- **Hazır Mac paketi Apple silicon için;** imzalama ve Linux masaüstü testi henüz tamamlanmamış.
- **Pro puanı dış servise ölçüm gönderir;** yalnız ihtiyacın varsa kullan. Kod ajanı ayrıca ücretlenebilir.
- **Geçmiş kapanınca kaybolabiliyor:** uygulama yeniden açıldığında çalışma geçmişini koruma isteği hâlâ açık (#26). Önemli sonucu klasörden ayrıca kopyalamalısın.
- **Yan etkili program tekrarlanabilir:** kayıt sırasında ödeme alan, e-posta atan veya dosya silen komut gerçekten iki kez çalışabilir.
- **Rust bilen biri gerekir:** üç denemede geçen kodun bakımını yapacak kişi yoksa hız kazancı yeni bir yük hâline gelir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **258** · Fork: **29** · Açık issue/PR: **5** · Son commit: [2026-12-27](https://github.com/erkamyaman/rustify/commit/c4d28a24c9056ce149c654444708aeb6792036c5) · Son sürüm: [v0.4.1](https://github.com/erkamyaman/rustify/releases/tag/v0.4.1) (2026-12-23) · Son push: 2026-12-27 · Arşiv: hayır · [GitHub](https://github.com/erkamyaman/rustify)
- Değerlendirme (2026-12-30): **aktif, erken aşama** — 17 Aralık 2026'da açıldı, 0.4.1 yayımlandı, son değişiklik 27 Aralık. Belgeler ve kayıtlar incelendi, taşıma yapılmadı.

## Best practices
- **Senaryo:** Karar → **Nasıl kullanılır:** Önce Assess ile gerçek iş yükünü ölç; işlev toplam sürenin %10'uysa bütünü iki kat hızlanmaz.
- **Senaryo:** Komut satırı → **Nasıl kullanılır:** Boş, bozuk, büyük ve Türkçe girdi örneklerini kaydet; hata çıktısını da karşılaştır.
- **Senaryo:** Güvenlik → **Nasıl kullanılır:** Güvenmediğin depoyu kapsayıcıda çalıştır, ağ ve gizli değişkenleri kapat.
- **Senaryo:** Girdi seçimi → **Nasıl kullanılır:** Üretimden kopyaladığın on iki normal örneğe üç bozuk, iki boş ve bir çok büyük girdi ekle. Kişisel bilgileri uydurma değerle değiştir.
- **Senaryo:** Hız sınırı → **Nasıl kullanılır:** Assess çıktısındaki "tavan" değerini hedefinle karşılaştır. 1,3 kat isterken tavan 1,1 ise taşımaya başlama, veritabanı veya ağ tarafına bak.
- **Senaryo:** HTTP servisi → **Nasıl kullanılır:** Durum kodu yanında başlık, zaman aşımı ve eşzamanlı isteği de ayrıca sına. İki başarılı yanıt bütün servisin eşdeğer olduğunu göstermez.
- **Senaryo:** Ajan bütçesi → **Nasıl kullanılır:** İlk olarak yalnız `TASK.md` üret. Kapsam çok genişse tek komuta böl, sonra kendi hesabınla çalıştırıp harcamayı izle.
- **Senaryo:** Geçiş → **Nasıl kullanılır:** Eski ve yeni programı aynı dosyalarda bir hafta gölge olarak çalıştır. Farkları kaydet, kullanıcıya yalnız eski sonucu göstermeyi sürdür.
- **Senaryo:** İnceleme → **Nasıl kullanılır:** Rust kodunda `unwrap`, sabit yol ve yutulan hata ara. Testte çıkmayan bozuk giriş canlı sistemde programı kapatabilir.

## Alternatifler
- **hyperfine** — Taşımadan önce yalnız iki komutun hızını karşılaştıracaksan.
- **Criterion.rs** — Hazır Rust işlevini ayrıntılı ölçeceksen.
- **Elle küçük geçiş** — Yavaş tek işlevi kendi testlerinle taşıman daha kolaysa.
- **PyO3** — Bütün Python programını değil, yalnız yavaş işlevi Rust modülü yapmak istiyorsan.
- **py-spy** — Taşıma niyetin olmadan çalışan Python sürecinin nerede zaman harcadığını göreceksen.

## Karar özeti
- ✅ **Kullan:** Açık davranış örnekleri olan küçük bir programı Rust'a taşımadan ölçmek ve sonra sınamak istiyorsan.
- ❌ **Kullanma:** Güvenilmeyen kod çalıştıracaksan veya test geçişini bütün davranışın kanıtı sayacaksan.
