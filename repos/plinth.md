# Plinth — Yerel dil modelinin bilgisayara sığıp sığmayacağını indirmeden tahmin eder

**Repo:** https://github.com/sc117-labs/plinth · **Dil:** Rust · **Lisans:** Apache-2.0

## Ne işe yarar?
Plinth, yerel yapay zekâ modelinin bilgisayarında çalışıp çalışmayacağını büyük dosyayı indirmeden tahmin eder. Model başlığını okuyup ekran kartı belleği, RAM ve boş disk alanıyla karşılaştırır. Sonra uygun sürümü indirir, başlatır ve OpenAI ya da Anthropic biçimli tek yerel adres verir. Windows ve Linux için masaüstü uygulamasıdır.

GGUF dosyasının başında katman sayısı, hassasiyet ve bağlam gibi bilgiler bulunur. Plinth yalnız bu küçük bölümü okur. Sonra bilgisayarındaki ekran belleği, RAM ve disk alanıyla karşılaştırıp "çalışır", "sıkışır" veya başka sürüm öner gibi bir sonuç verir. Karar, tam model dosyasını deneyerek değil, tahminle alınır.

Model çalışınca uygulamalar `127.0.0.1:17870` adresine bağlanır. Arkadaki modeli veya motoru değiştirsen de bu adres kalır. Claude Code Anthropic biçimini, Cline gibi araçlar OpenAI biçimini kullanır. Aynı adres, iki modelin aynı kalite veya özellikte olduğu anlamına gelmez.

## Kullanım alanları
- 40 GB indirmeden önce modeli elemek.
- Farklı uygulamaları aynı yerel modele bağlamak.
- İki model motorunu aynı bilgisayarda karşılaştırmak.
- İndirilmiş GGUF klasörünü içe aktarmak.
- Eski ekran kartı için anlamlı en büyük sürümü seçmek.
- Yerel modeli kod düzenleyicisiyle sohbet uygulamasında ortak kullanmak.
- Her model için farklı bağlam ve katman ayarı saklamak.

## Avantajlar
- **Ön karar açık:** hangi model sürümünün sığacağını indirmeden gösteriyor.
- **Adres değişmez:** modeli değiştirince Cline veya sohbet uygulamasını yeniden ayarlamazsın.
- **Dört motor seçeneği** ve güncellemeden önce deneme bulunuyor.
- **Hesap ve telemetri yok;** Apache 2.0 lisanslı.
- **Yarım indirme sürdürülüyor:** kopan büyük dosyaya baştan başlamıyor. Bozulan dosya kurulmak yerine ayrı yere alınıyor.
- **Var olan klasör taşınmıyor:** model aynı sürücüdeyse kopyalamadan içeri alınabiliyor; onlarca gigabaytlık ikinci kopya oluşmuyor.
- **Motor güncellemesi geri alınabiliyor:** yeni sürüm önce deneniyor, sorun çıkarsa eskiye dönüş bırakılıyor.
- **Ölçüm ekranı bulunuyor:** hız, ilk yanıt süresi, bağlam ve kart yükü aynı yerde. İki motoru tahmine değil kendi bilgisayarına göre seçebiliyorsun.

## Dezavantajlar
- **Tahmin kesin değildir:** uzun belge ve paralel kullanım ek bellek ister.
- **macOS desteklenmiyor;** Windows kurulumu da imzasız.
- **Motor desteği kafa karıştırabilir:** RTX 4070 SUPER kaydında Basalt reddedilirken farklı motor öneriliyor ([#763](https://github.com/sc117-labs/plinth/issues/763)).
- **Bazı motorlar model dönüşümü ister;** ek disk alanı ayır.
- **Varsayılan indirme sırası `hf-mirror.com` ile başlayabiliyor;** kurum kuralın varsa Settings'ten değiştir.
- **Üç motor çok az kartta denenmiş:** README Strata, PolyStrata ve Basalt sonuçlarının tek RTX 5070 Ti'ye dayandığını belirtiyor. Diğer kartta destek yazması sorunsuz çalışacağı anlamına gelmez.
- **Birden fazla katman hata ayıklamayı zorlaştırır:** model, motor, sürücü ve Plinth ayrı sürüm taşır. "Başlamadı" iletisinde hangisinin sorumlu olduğunu bulman gerekir.
- **Ev ağına açmak yeni risktir:** örnek anahtar herkesin bildiği `plinth` sözcüğüdür. LAN erişiminde bunu güvenlik parolası sanmamalısın.
- **Kaynak kayıtlarını izlemek dil ister:** hata tartışmalarının çoğu Çince; çeviri küçük ama önemli ayarı yanlış aktarabilir.

## Repo sağlığı
- **Veri tarihi 2026-12-30:** Yıldız: **269** · Fork: **13** · Açık issue/PR: **41** · Son commit: [2026-12-30](https://github.com/sc117-labs/plinth/commit/25932f3dccc19e20b9b997f251f925a3c5baf14b) · Son sürüm: [v0.2.6](https://github.com/sc117-labs/plinth/releases/tag/v0.2.6) (2026-12-29) · Son push: 2026-12-30 · Arşiv: hayır · [GitHub](https://github.com/sc117-labs/plinth)
- Değerlendirme (2026-12-30): **çok aktif** — 7 Aralık 2026'da açıldı, 0.2.6 yayımlandı. Açık kayıtların büyük bölümü Çince ve motor uyumluluğu üzerine. Belgeler incelendi, model çalıştırılmadı.

## Best practices
- **Senaryo:** İlk model → **Nasıl kullanılır:** İstediğin bağlam uzunluğunu gir, tahminin üstüne en az birkaç GB pay bırak ve küçük sürümle başla.
- **Senaryo:** Güvenli indirme → **Nasıl kullanılır:** Kaynak sırasını seç, SHA-256 sonucunu ve model lisansını kontrol et.
- **Senaryo:** Uygulama bağlama → **Nasıl kullanılır:** `127.0.0.1:17870/v1` adresini kullan; ağ paylaşımını gerekmedikçe açma.
- **Senaryo:** Bellek payı → **Nasıl kullanılır:** Tarayıcı ve oyun kapalıyken değil, günlük programların açıkken ölç. Tahmin sınırdaysa bir küçük sürüm veya daha kısa bağlam seç.
- **Senaryo:** Sürüm karşılaştırma → **Nasıl kullanılır:** Aynı modelin Q4 ve Q6 sürümüne on gerçek soru sor. Yalnız hızına değil, sayı ve kod hatalarına da bak.
- **Senaryo:** Motor seçimi → **Nasıl kullanılır:** Önce llama.cpp ile başlangıç sonucu al. Dönüştürme isteyen motora geçmeden disk alanını ve kazancın ne kadar sürdüğünü ölç.
- **Senaryo:** Uygulama bağlamak → **Nasıl kullanılır:** Claude Code'a `/v1` eklenmemiş, OpenAI uyumlu araca eklenmiş adresi ver. Bağlantı hatasında önce bu farkı kontrol et.
- **Senaryo:** Ağ paylaşımı → **Nasıl kullanılır:** Yalnız güvenilen ev ağında aç, rastgele uzun anahtar koy ve yönlendiricide dışarı port açma. İşin bitince kapat.
- **Senaryo:** Hata bildirimi → **Nasıl kullanılır:** Kart, sürücü, model adı, motor sürümü ve bağlam uzunluğunu birlikte yaz. "Model yavaş" sözü aynı sorunu yeniden kurmaya yetmez.

## Alternatifler
- **LM Studio** — macOS veya daha olgun masaüstü model aracı istiyorsan.
- **Ollama** — Basit komut ve yaygın yerel API yetiyorsa.
- **llama.cpp** — Bütün ayarları kendin yöneteceksen.
- **Jan** — Açık kaynak yerel sohbet uygulamasını Mac dahil üç sistemde kullanmak istiyorsan.
- **KoboldCpp** — GGUF modelini tek dosyalık programla ve oyun/yazı arayüzüyle çalıştırmak yeterliyse.

## Karar özeti
- ✅ **Kullan:** Windows veya Linux'ta büyük model indirmeden önce seçenekleri daraltmak istiyorsan.
- ❌ **Kullanma:** Mac kullanıyorsan, imzalı kurulum şartsa veya tahmini hızın garanti olmasını bekliyorsan.
