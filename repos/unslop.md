# unslop — Claude Code, Codex ve Antigravity için, AI kokan (vibecoded) arayüzü ürüne özgü tasarlanmış bir ekrana çeviren ajan skill'i

**Repo:** https://github.com/heydamir/unslop · **Dil:** JavaScript · **Lisans:** CC-BY-4.0

## Ne işe yarar?
unslop bir uygulama kütüphanesi değil, kodlama ajanına yüklenen talimatlar + yardımcı script'lerden oluşan bir skill'dir. Ekrandaki "slop" işaretlerini (mor degrade, parlama/glow, emoji ikonlar, bağıran metinler, düzensiz aralıklar) önce konumuyla denetler, üründen bir tasarım yönü (karakter, dünya, rengi taşıyacak 1-2 an, imza detay) çıkarıp onaylatır, sonra ekranı dokuz ardışık geçişle (aralık → renk → ikon → metin → tipografi → yerleşim → detay → görsel → hareket) düzeltir. Özellik, içerik ve bölüm sırası korunur; değişen boyut, renk, sözcük ve görüntüdür. React/Next, Vue, Svelte, Tailwind, düz HTML/CSS ve hatta yalnızca canlı URL üzerinde çalışır.

## Kullanım alanları
- Claude Code/Codex ile üretilmiş, "AI tarafından yapılmış" hissi veren dashboard, uygulama ekranı veya landing page'i tasarlanmış görünüme çevirmek
- Kod sahibi olmadığın canlı sitenin kopyasını `snapshot.mjs` ile alıp yeniden tasarlamak ve sonucu site sahibine teslim etmek
- Ekipte birden çok kişinin vibecode yaptığı projede tek UI kalite tabanı (audit listesi + token değerleri) dayatmak
- Onay sonrası ekranın kendi kendini düzeltmesini gösteren 10 saniyenin altında story videosu üretip paylaşmak
- Hazır ekranın zaten iyi olup olmadığını denetletmek; hafif slop'ta yalnız bulunanları düzeltip (polish modu) markayı bozmak, slop yoksa dokunmamak

## Avantajlar
- Önce denetim, sonra düzenleme: `references/signs.md`'deki 78 işaret 11 grupta konumuyla listelenir; yön onayı gelmeden kod değişmez, bu geri dönüşü azaltır
- Dokuz geçiş sabit sırada ve `tokens.md`'de kesin değerlerle tanımlı (örn. 4px grid); aralık önce geldiği için ritim baştan kurulur
- İçeriği korur: bağımsız bir karşılaştırmada düz "güzelleştir" prompt'u plan listesini silip yeni kartlar eklerken unslop mevcut bölümü korudu; emoji sayıları 30→0 gibi ölçülebilir temizlik raporlandı
- Stack bağımsız ve çok ajanlı: Claude Code plugin'i (`claude plugin install unslop --marketplace heydamir/unslop`), Codex ve Antigravity için skill klasörü kopyası; repoda örnek ekranlar ve snapshot/story script'leri için testler var
- Sessiz çerçeveye renk zenginliğini tek odak noktada toplama ilkesi ("quiet chrome, one bright element") ürünü şablondan ayırır
- Çok düşük açık issue yükü ve hızlı yıldız artışı; lisans ticari kullanımda atıfla serbest

## Dezavantajlar
- Kod değil prompt: uygulama zorlaması yok, sonuç modele bağlı. Bağımsız testler 4px kuralı ihlali, uydurma rakamlar ve hatalı kendi kendini kontrol listesi yakaladı; çıktı mutlaka script/gözle doğrulanmalı
- Çok yeni: 29 Ekim 2026'da açıldı, sürüm (release) yok; kurallar ve dosya düzeni hızla değişebilir, tek yazar riski var
- Yön onayı adımı etkileşimsiz/headless çalıştırmada atlanabiliyor (ajan "onaylı" sayıp devam edebiliyor); teyit istemiyorsan bunu açıkça yazman gerekir
- Hero görseli gerekirse fal/Replicate/OpenAI images/Higgsfield gibi ücretli servis ister (her üretimde prompt gösterilip onay istenir); görsel servisi ekli değilse bu adım atlanır
- Canlı site modu (Playwright snapshot) script'le çizilen animasyonlu arka planları taşımaz; story videosu ayrıca Playwright + ffmpeg ister
- Olgun tasarım sistemi olan projede "markayı koru" demezsen tüm ekranı yeniden tasarlayabilir; promosyon atmosferi satan sayfada sadeleştirici yaklaşım dönüşümü bozabilir
- CC BY 4.0 atıf şartı: kopya/uyarlamada Damir Sokolovsky'ye kredi + repoya link gerekir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **32.720** · Fork: **2.205** · Açık issue/PR: **5** · Son commit: **2026-12-18** · Son sürüm: **yok** · Son push: 2026-12-18 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit ve son push 2026-12-18; 2026-10-29'da açılan repo 32.720 yıldıza ulaşmış, ancak sürüm yayımlanmamış.

## Best practices
- **Claude Code kurulumu:** `claude plugin install unslop --marketplace heydamir/unslop` çalıştır, yeni oturumda `/unslop bu dashboard` de. Eski `~/.claude/skills/` kopyası varsa sil; yoksa `/unslop` onu çalıştırır
- **Ekipte tek projeye sabitleme:** Proje kökünden `--scope local` (yalnız sende) veya `--scope project` (ekipte) kur; arkadaşlarının da marketplace'i ekleyip aynı komutu çalıştırması gerekir
- **Yönü sen yazdır:** Ekrana bakıp "kişi ekranda neyi anlamalı, hangi somut görüntü/veri bunu taşır" diye brief ver; beş satırlık yön önerisini okumadan geçme — yön yanlışsa dokuz geçişin tamamı boşa gider
- **Kodun yoksa canlı link:** `node scripts/snapshot.mjs <url> unslop/original.html` ile kopya al, `original.live.png` ile karşılaştırarak başla; sonucun site sahibine verilecek kopya olduğunu raporda belirt
- **Çıktıyı doğrula:** Modelin kendi kontrol listesine güvenme; aralık değerlerini script'le, rakamları ve metinleri gözle, render'ı tarayıcıda kontrol et

## Alternatifler
- **Düz prompt** ("bu UI'ı AI kokmayacak şekilde güzelleştir") — aynı ekranda degrade/emoji'yi çoğunlukla temizler; ancak bölümü silme/yeni içerik uydurma ve yön onayı adımı yoktur
- **Hallmark (Nutlope/hallmark)** — tema kütüphanesi ve anti-pattern taraması ağırlıklı, "sıfırdan marka hissi" istediğinde unslop'a alternatif rota
- **Kendi tasarım sistemin / frontend-design skill'leri** — zaten tasarım sistemin varsa unslop'un yeniden tasarımını değil yalnız denetim + polish modunu kullan
- **Profesyonel designer** — yazarın kendisi $199'a tek ekran unslop hizmeti sunuyor; kritik ekranlarda insan gözü hâlâ en güvenilir seçenek

## Karar özeti
- ✅ **Kullan:** Ajana yaptırdığın ekran "bunu da AI yapmış" hissi veriyorsa ve düz prompt yetmiyorsa; önce denetim ve yön onayı isteyip içeriği koruyarak dokuz geçişle temizlemek istiyorsan; Claude Code/Codex/Antigravity kullanıyorsan.
- ❌ **Kullanma:** Çıktıyı kimse denetlemeden yayına alacaksan (uydurma rakam riski); markan ve tasarım sistemin zaten oturmuşsa "markayı koru" demeden çalıştıracaksan; promosyon atmosferi dönüşümün parçasıysa; sürüm disiplini ve uzun geçmiş arıyorsan.
