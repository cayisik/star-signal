# code-proof — Lean 4 ile program davranışını inceleyen doğrulama araçları

**Repo:** https://github.com/facebookresearch/code-proof · **Dil:** Lean · **Lisans:** Apache-2.0 metni + "ML modeli geliştirmek için değildir" notu

## Ne işe yarar?
code-proof, Meta araştırma ekibinin kod hatalarını Lean 4 ile aramak için hazırladığı ajan becerisidir. Üç yol sunar: `breeze` birkaç işlevi dakikalar içinde modelleyip hata arar, `flight` birden çok işlev ve protokolü inceler, `cert` ise C kodunda belirli hataların olmadığını ispatlamaya çalışır. Bulunan karşı örnek gerçek kodda yeniden çalıştırılır.

Üç yol arasında yalnız süre farkı yoktur. `breeze` küçük işlevin sade modelini yapar ve gerçek programda yeniden çalışan bir karşı örnek arar. `flight` birkaç işlevin birlikte davranışını inceler; dil anlamını da genişletmesi gerekebilir. `cert` ise C'nin belirli bir biçimsel tanımında, yalnız yazdığın güvenlik sonucunu ispatlamaya çalışır.

Bir raporda "işlev doğrulandı" sözünden önce bu yolun adı bulunmalıdır. Kısa denetimde kanıtlanan sonuç, gerçek programdan ayrıntı atmış olabilir. O ayrıntılar `LEDGER.md` içinde tutulur; atlanan bir hata, sonucu yanlışlıkla fazla güçlü gösterebilir.

## Kullanım alanları
- Bir işlevin açıklamasına uyup uymadığını denetlemek.
- Kuyruk veya önbellekte sıra ve sınır hatası aramak.
- C kitaplığındaki tanımsız davranışı araştırmak.
- Kod incelemesinde kanıtın sınırını yazmak.
- Belgeyle çelişen küçük ayrıştırma işlevinde karşı örnek aramak.
- Bir C işlevinin yanlış bellek adresi kullanmadığını sınırlı biçimde kanıtlamak.
- Hangi güvenlik varsayımlarının insan incelemesinde kalacağını yazmak.

## Avantajlar
- **Hata iddiası sınanıyor:** karşı örnek gerçek programda tekrarlanmazsa hata sayılmıyor.
- **Üç derinlik:** dakikalık denetim ile haftalık ispat aynı şey gibi sunulmuyor.
- **Sadeleştirmeler görünür:** `LEDGER.md` hangi ayrıntının dışarıda kaldığını kaydediyor.
- **Çok ajanla kullanılabilir;** Claude Code, Codex, Pi, Cursor ve diğerleri için kurulum var.
- **Karşı örnek kodda deneniyor:** Lean'de bulunan sayı veya giriş, asıl programda çalıştırılıyor. Kâğıtta olası ama gerçekte olmayan hatalar bu aşamada ayrılıyor.
- **Hazırlık eksikleri baştan söyleniyor:** ön kontrol, derleyici, Lean ve C araçlarını yol seçmeden önce gösteriyor; saatler sonra eksik programa takılma olasılığını azaltıyor.
- **İnsan onayı bekleyebiliyor:** birden fazla işlev ve yeni varsayımda ilerlemeden önce ne ispatlanacağını sorması, ajanın kendiliğinden kapsam büyütmesini sınırlıyor.
- **Küçük anlam paketi taşınıyor:** beceri kendi Lean bölümlerini ve kullandığı kaynak commit'lerini kaydediyor. Aynı incelemenin hangi araç sürümüyle yapıldığı izlenebiliyor.
- **C sınırı açık:** eşzamanlılık, yığın taşması ve derleyici çıktısı gibi konuların cert sonucuna girmediği belgeleniyor.

## Dezavantajlar
- **"Kanıtlandı" bütün kod güvenli demek değil:** breeze ve flight sonucu, kurulan modelin doğruluğuyla sınırlı.
- **Cert çok dar:** yalnız C ve Linux x86-64; taşma, sonsuz döngü ve bazı eşzamanlılık sorunları kapsam dışında.
- **Uzun sürebilir:** flight ve cert günler veya haftalar istiyor.
- **Dil destekleri eksik:** 15 dil örneği tam dil tanımı değil, gerektikçe genişletiliyor.
- **Lisans notu belirsiz:** dosyanın başındaki makine öğrenmesi kısıtının hukuki etkisi soruluyor, yanıt yok ([#4](https://github.com/facebookresearch/code-proof/issues/4)).
- **Ajan ispatı insan yerine geçmez:** yazdığın amaç eksikse matematik o eksiği doğru ispatlayabilir. İş kuralını bilen biri sonucu okumalıdır.
- **"Any language" ayrıntıda daralır:** kısa inceleme her dile uygun görünse de büyük projede özel çerçeve ve eşzamanlılık yeni anlam kuralı ister.
- **Günler süren kipi kontrolsüz başlatma:** flight ve cert seçimi, kısa bir hata taramasından çok ayrı bir araştırma işidir; kimin süreceğini baştan belirle.
- **Lisans notunun yanıtı bekleniyor:** makine öğrenmesi kısıtı hakkında açık soru varken ticari veya iç araçta kendi varsayımını kesin kabul etme.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **568** · Fork: **38** · Açık issue/PR: **1** · Son commit: [2026-12-18](https://github.com/facebookresearch/code-proof/commit/a9855841611852b50c570ee90a2f27e60556946c) · Son sürüm: yok · Son push: 2026-12-18 · Arşiv: hayır · [GitHub](https://github.com/facebookresearch/code-proof)
- Değerlendirme (2026-12-30): **araştırma projesi** — 9 Aralık 2026'da açıldı, son değişiklik 18 Aralık. Belgeler ve lisans incelendi, ispat çalıştırılmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** `breeze` ile küçük, yan etkisiz bir işlev seç ve beklenen davranışı tek cümleyle yaz.
- **Senaryo:** Hata bulunduğunda → **Nasıl kullanılır:** Karşı örneği normal teste çevir; düzeltmeden önce başarısız olduğunu gör.
- **Senaryo:** Rapor → **Nasıl kullanılır:** Kullanılan yolu, varsayımları ve denetlenmeyen durumları sonuçla birlikte yaz.
- **Senaryo:** Uygun işlev → **Nasıl kullanılır:** 20-50 satırlık, dış servis çağırmayan ve sonucu açık bir işlev seç. "Güvenli olsun" değil, hangi giriş için hangi sonucun beklendiğini yaz.
- **Senaryo:** Kural hazırlama → **Nasıl kullanılır:** İki doğru ve iki yanlış örneği insanla kararlaştır. Ajanın ispat cümlesinde yanlış örneği de kabul edip etmediğine bak.
- **Senaryo:** Tekrar → **Nasıl kullanılır:** Karşı örneği aynı derleyici ve ayarla çalıştır. Program hata vermiyorsa Lean modelindeki hangi gerçekliğin eksik olduğunu LEDGER kaydına ekle.
- **Senaryo:** Birden çok işlev → **Nasıl kullanılır:** Önce dış bağımlılıkların listesini çıkar. Ağ, saat ve bellek davranışının nerede sahte olduğunu görmeden flight sonucunu bütün servise genelleme.
- **Senaryo:** C işi → **Nasıl kullanılır:** Tanımsız davranışla işaretli tamsayı taşması gibi kapsam dışı konuyu ayrı test et. "Cert geçti" cümlesinin yanında bu listeyi göster.
- **Senaryo:** Rapor teslimi → **Nasıl kullanılır:** İspat dosyasını, ledger kaydını, varsayımları ve gerçek programdaki tekrarını birlikte paylaş. Yalnız yeşil sonuç ekranı yeterli kanıt değildir.

## Alternatifler
- **anneal** — Özellikle Rust ve `unsafe` kodu için ispat istiyorsan.
- **Hypothesis** — Python'da rastgele girdilerle hızlı test yetiyorsa.
- **Frama-C** — Olgun bir C doğrulama ortamı ve sözleşme dili arıyorsan.
- **Crosshair** — Python sözleşmelerinde küçük karşı örnek aramak yeterliyse.
- **CBMC** — C programında sınırları belirlenmiş hata kontrolünü daha doğrudan araçla yapacaksan.

## Karar özeti
- ✅ **Kullan:** Net tanımlı bir davranışta gizli hata arıyor ve ispatın sınırlarını okuyabiliyorsan.
- ❌ **Kullanma:** Bütün uygulamaya otomatik güvenlik mührü, hızlı C ispatı veya tartışmasız standart lisans gerekiyorsa.
