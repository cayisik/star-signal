# andrej-karpathy-skills — Karpathy'nin LLM kodlama gözlemlerinden türetilmiş tek `CLAUDE.md` dosyası

**Repo:** https://github.com/multica-ai/andrej-karpathy-skills · **Dil:** — (Markdown) · **Lisans:** **yok**

## Ne işe yarar?
Tek bir `CLAUDE.md` dosyası. Andrej Karpathy'nin LLM'lerin kod yazarken yaptığı hatalara dair gözlemlerinden türetilmiş kuralları içeriyor: modellerin kullanıcı adına yanlış varsayımlar yapıp kontrol etmeden ilerlemesi, aşırı karmaşık kod/API üretmesi, anlamadığı kodu yan etki olarak değiştirmesi, ölü kodu temizlememesi. Dosyayı projenin köküne koyup ajanın davranışını hizalamak için kullanıyorsun. Bir kod tabanı, araç veya servis yok — sadece metin.

## Kullanım alanları
- Yeni bir projede ajan davranışını baştan disipline etmek.
- Ajanın "varsayım yapıp devam etme" eğilimini azaltmak.
- Aşırı soyutlama ve gereksiz dosya üretimini frenlemek.
- Kod incelemesinde "dokunmaması gereken yere dokundu" hatalarını azaltmak.
- Ekip içinde ortak ajan davranış sözleşmesi oluşturmak.
- Kendi `CLAUDE.md`/`AGENTS.md` dosyan için başlangıç metni olarak kullanmak.

## Avantajlar
- **Sıfır kurulum:** kopyala-yapıştır; bağımlılık, servis, anahtar yok.
- **Doğru teşhis:** Karpathy'nin saydığı hatalar (kontrolsüz varsayım, aşırı mühendislik, anlamadığı kodu değiştirme) gerçekten yaygın ve tanıdık.
- **Küçük ve okunabilir:** 20 KB'lık repo, 9 dosya; dakikalar içinde okunup uyarlanabilir.
- **Taşınabilir:** ajan-agnostik; CLAUDE.md okuyan her araçta çalışır.
- **Ücretsiz:** lisans yok ama kullanım için ödeme de yok.

## Dezavantajlar
- **Lisans yok:** README/dosyada açık bir lisans bulunmuyor. Telif hukuku varsayılanı "tüm hakları saklı" olduğu için **ticari ürüne gömmek veya yeniden dağıtmak hukuken belirsiz**. Kaynak göstermek iyi niyet göstergesi ama yasal izin yerine geçmez.
- **6 aydır güncellenmiyor:** son commit 20 Nisan 2026; model ve ajan yetenekleri o tarihten beri değişti, bazı maddeler eskiyebilir.
- **Tek dosya, proje bağlamı yok:** mimari, dil, test kültürü, kod stili gibi projeye özgü hiçbir şey içermiyor; genel ilkeler seviyesinde kalıyor.
- **Ölçüm yok:** kuralların gerçekten işe yaradığına dair A/B veya metrik yok; etki anekdotal.
- **Yıldız/içerik orantısızlığı:** 228K yıldız, 9 dosyalık bir metin için olağanüstü yüksek; popülerlik "doğrulanmış fayda" değildir.
- **Bakım yok:** issue/PR trafiği ve sürüm geçmişi yok; iyileştirme topluluk fork'larında.
- **Yanlış güven hissi:** iyi yazılmış bir prompt, kötü bir mimariyi veya test eksikliğini telafi etmez.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **238.163** · Fork: **23.639** · Açık issue/PR: **139** · Son push: 2026-04-20 · Son sürüm: yok
- Son commit: **20 Nisan 2026** (`2c60614`) · Yıldız: **228.112** · Fork: 22.750 · Açık issue: **138** · Son sürüm: **yok**
- Oluşturulma: 27 Ocak 2026 · **9 dosya, 20 KB** · lisans dosyası yok
- Değerlendirme: **durgun** — içerik statik ve kısa; 6 aydır güncelleme yok

## Best practices
- **Senaryo:** Kullanmak → **Nasıl kullanılır:** Dosyayı olduğu gibi kopyalama; ilkeleri al, projenin diline/mimarisine ve ekibin gerçek acı noktalarına göre yeniden yaz. Kaynağı ve tarihi not düş.
- **Senaryo:** Lisans → **Nasıl kullanılır:** Ticari ürüne gömmeyi düşünüyorsan yazarından açık izin al veya yalnızca ilham alıp kendi metnini yaz.
- **Senaryo:** Doğrulama → **Nasıl kullanılır:** Kural setini 2 hafta A/B test et: aynı görevlerde "dosya ekleme sayısı", "gereksiz soyutlama", "istenmeyen değişiklik" metriklerine bak.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Yeni modellerle (özellikle reasoning modelleri) eski maddelerin hâlâ gerekli olup olmadığını gözden geçir; bazı kısıtlar artık gereksiz olabilir.

## Alternatifler
- **Kendi `CLAUDE.md` / `AGENTS.md` dosyan** — projeye özgü, tam kontrol; en yüksek getiri.
- **superpowers / ECC** — daha geniş davranış ve iş akışı sistemleri.
- **Anthropic'in resmî skill'leri** — lisansı net, bakımlı, üretim için güvenli.
- **OpenAI/Google'ın prompt rehberleri** — ilke düzeyinde benzer tavsiyeler, açık lisanslı.

## Karar özeti
- ✅ **Kullan:** Kendi ajan davranış dosyanı yazarken ilham almak ve iyi teşhis edilmiş ilkeleri uyarlamak için; lisansı ticari kullanıma engel olmayacak şekilde ele alacaksan.
- ❌ **Kullanma:** Hazır, bakımlı ve lisansı net bir çözüm bekliyorsan; tek dosyanın kod kalitesini düzelteceğine inanıyorsan; 6 aydır güncellenmemiş bir metni güncel model davranışı için otorite sayacaksan.
- ↻ **2026-12-03 kontrolü:** 20 Nisan'dan beri güncelleme yok (~7,5 ay), yıldız 228.112 → **238.163**. «Durgun, statik içerik» değerlendirmesi geçerli.
