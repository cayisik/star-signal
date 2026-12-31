# freemux — Kodlama ajanlarını tek terminalden yöneten Rust aracı

**Repo:** https://github.com/adam0307a/freemux · **Dil:** Rust · **Lisans:** MIT

## Ne işe yarar?
freemux, bir kodlama ajanının başka ajanlara iş vermesini ve cevabı geri almasını sağlayan `fmx` komutudur. Claude Code ile Codex gibi 10 komut satırı aracını tanır. Rust ile yazılmış yaklaşık 12 MB'lık tek programdır. Verilen iş varsayılan olarak dosyaları yalnız okuyabilir.

`fmx` çalıştırınca tek terminal ekranı açılır. Aynı sohbet için arkadaki ajanı seçebilir, birkaç ajana paralel sorabilir veya A'nın sonucunu B'ye, B'ninkini C'ye verebilirsin. Eski Claude Code veya Codex oturumunu bilgisayardaki kayıttan okuyup başka ajana aktarmak da mümkündür. Okuma işlemi model çağırmaz; devam ettiğin ajan ise kendi kotasını kullanır.

Değişiklik yaptırırken `--worktree` seçersen araç mevcut, henüz commit edilmemiş işini temel alır. Sonunda yalnız çalışanın eklediği farkı gösterir. `F6` ekranında kabul etmeden önce okuyabilir, `--verify` ile test çalıştırabilir ve başarısız sonucu aynı ajana geri gönderebilirsin.

## Kullanım alanları
- Kodu ikinci ajana inceletmek.
- Zor soruda birkaç modelin görüşünü almak.
- Ayrı çalışma klasöründe değişiklik yaptırmak.
- Terminaldeki işi başka ajana devretmek.
- Pahalı modelin kotası dolunca basit incelemeyi başka sağlayıcıya aktarmak.
- Bir planı üç modele ayrı eleştirtip ortak itirazı bulmak.
- Eski IDE konuşmasına terminalden devam etmek.

## Avantajlar
- **Güvenli başlangıç:** görevler varsayılan olarak salt okunur açılıyor.
- **Değişiklikler ayrılabilir:** `--worktree` ana klasöre dokunmadan ayrı Git kopyası kullanıyor.
- **Devralma kolay:** Ctrl+G ile ajanın oturumuna geçilebiliyor.
- **İndirme denetleniyor:** kurulum betiği dosyanın SHA256 özetini doğruluyor.
- **Gizli bilgiyi temizlemeye çalışıyor:** aktarılan oturumda bilinen anahtar ve parola biçimleri otomatik kapatılıyor.
- **Kota görünümü var:** `F1` ekranı arka uçları gösteriyor; sınır dolunca başka ajana geçecek sıra önceden belirlenebiliyor.
- **Klonlanan depo yetki yükseltemiyor:** yabancı projeden gelen ayar dosyasının MCP ve doğrulama kurallarını genişletmesi engelleniyor.
- **MCP isteğe bağlı:** terminalden hemen kullanabilir, daha sonra Claude Desktop veya Cursor'a araç olarak ekleyebilirsin.

## Dezavantajlar
- **Her ajan ayrı kota harcar:** aynı soruyu birkaçına sormak maliyeti artırır.
- **Hesap ve araçlar hazır gelmez:** kullanacağın her komut satırı aracı kurulu ve giriş yapılmış olmalı.
- **Salt okunur gizli demek değildir:** görev verilen ajan dosya içeriğini kendi sağlayıcısına gönderebilir.
- **Ayrı klasör tam yalıtım değildir:** worktree Git değişikliğini ayırır, komutları sandbox içine almaz.
- **Sürüm erken:** v0.5.3'te seçenekler değişebilir; aracı güncelleyince akışını sına.
- **Temizleme kesin değildir:** özel müşteri adı, yeni anahtar biçimi veya uzun kod sırrı kalabilir. Oturum aktarımını veri paylaşımı gibi düşünmelisin.
- **On aracın sürümü ayrı değişir:** bugün çalışan komut seçeneği sağlayıcı güncellemesiyle bozulabilir. Aracı güncelleyince bütün zinciri yeniden denemek gerekir.
- **Ucuz model fazladan iş çıkarabilir:** kota korumak için verdiğin basit inceleme hatalıysa güçlü modelde aynı işi yeniden ödersin.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **198** · Fork: **24** · Açık issue/PR: **2** · Son commit: [2026-12-22](https://github.com/adam0307a/freemux/commit/052d3e828b029d9cab24a15405c3771227b9127d) · Son sürüm: [v0.5.3](https://github.com/adam0307a/freemux/releases/tag/v0.5.3) (2026-12-22) · Son push: 2026-12-28 · Arşiv: hayır · [GitHub](https://github.com/adam0307a/freemux)
- Değerlendirme (2026-12-30): **etkin** — son değişiklik 22 Aralık 2026'da. Açık kayıtlar yalnız bağımlılık güncellemesi. Belgeler incelendi, ajan devri yapılmadı.

## Best practices
- **Senaryo:** İkinci görüş → **Nasıl kullanılır:** Kısa bir diff ve kabul ölçütüyle salt okunur inceleme iste.
- **Senaryo:** Kod değişikliği → **Nasıl kullanılır:** `--worktree` kullan, testten sonra farkı elle birleştir.
- **Senaryo:** Çok ajan → **Nasıl kullanılır:** Önce iki ajanla başla ve kota kullanımını karşılaştır.
- **Senaryo:** Kurulum → **Nasıl kullanılır:** Önce yalnız bir arka ucu bağla ve `Explain this file` gibi okunur soru sor. Dosyanın Git durumunun hiç değişmediğini kontrol et.
- **Senaryo:** Oturum taşıma → **Nasıl kullanılır:** Aktarılacak metni önizle. Proje adı, müşteri verisi ve komut çıktısında kalan anahtarı elle sil, sonra yeni ajana ver.
- **Senaryo:** Zincir → **Nasıl kullanılır:** İlk adıma inceleme, ikinci adıma küçük düzeltme ver. Üçüncü ajan aynı farkı bağımsız okusun; bütün üçüne yazma yetkisi açma.
- **Senaryo:** Doğrulama → **Nasıl kullanılır:** `--verify` komutunu en küçük ilgili testle sınırla. Deneme sayısını bir yap ki bozuk test sonsuz para harcatmasın.
- **Senaryo:** Yedek sırası → **Nasıl kullanılır:** Ucuz ajandan güçlü ajana otomatik geçişte üst harcamayı ayrıca belirle. Sınır doldu diye özel kod istemediğin sağlayıcıya gitmemeli.
- **Senaryo:** Worktree kabulü → **Nasıl kullanılır:** `F6` farkında beklenen dosya sayısını ve silmeleri oku. `Apply` sonrasında testi ana klasörde bir kez daha çalıştır.

İki terminalde aynı projeyi farklı dallarda açın. Oturum değiştirirken etkin dizini ve dal adını doğrulayın.

## Alternatifler

- **[herdr](https://star-signal.winternai.workers.dev/repos/herdr/)** — kodlama ajanlarının içinde yaşadığı terminal çalışma ortamı.
- **[orca](https://star-signal.winternai.workers.dev/repos/orca/)** — birden fazla kodlama ajanını paralel çalıştırıp yönetmeye yarayan açık kaynak ajan IDE'si.

## Karar özeti
- ✅ **Kullan:** Kurulu birden fazla kodlama ajanın var ve küçük, denetlenen işler paslamak istiyorsan.
- ❌ **Kullanma:** Tek ajan yetiyorsa veya kodun ikinci bir sağlayıcıya gitmemesi gerekiyorsa.
