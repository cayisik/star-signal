# ai-pose-gallery-zh — Poz, kıyafet ve portre referans galerilerini Çinceye çevirip ComfyUI eklentisi ve AI görsel üretim tezgâhıyla birleştiren kaynak

**Repo:** https://github.com/anhao/ai-pose-gallery-zh · **Dil:** TypeScript · **Lisans:** MIT

## Ne işe yarar?
Üç ayrı Japon AI çizim referans sitesini (ギア / @giaaibusi'nin poz, kıyafet ve portre galerileri) tek depoda toplayıp tüm meta verisini Çinceye çevirmiş bir referans kütüphanesi. Üstüne React tabanlı bir "AI karakter stüdyosu" ekliyor: portre + kıyafet + poz (beyaz manken ya da derinlik haritası) seçip 1800×1200 referans kolajı üretiyor ve bunu Gemini, OpenAI GPT Image, Qwen, Doubao, PixAI ya da yerel ComfyUI'ye doğrudan gönderiyor. Depo aynı zamanda bir ComfyUI custom node eklentisi: `custom_nodes` içine klonlanınca 4 düğüm ve 6.162 kayıtlık görsel seçici ComfyUI tuvaline geliyor. Çevrimiçi demo: ai-pose-gallery.anhao.app.

## Kullanım alanları
- AI karakter/illüstrasyon üretiminde "poz tarif edilemiyor" sorununu çözmek: poz grubu (288 grup, 1.439 görsel, 5 açı) seçip referans vermek
- 1.439 beyaz manken ve bire bir eşleşen derinlik haritasını ControlNet Depth'e beslemek; tek tıkla manken/derinlik geçişi
- ComfyUI akışında portre + kıyafet + pozu tek "tarif" düğümüyle birleştirip otomatik Çince/İngilizce prompt almak
- Web stüdyosundan kendi API anahtarınla (BYOK) hızlı deneme üretimi yapmak; sonuçlar tarayıcı IndexedDB'sinde saklanır
- Claude Code gibi ajanlara `skills/` altındaki 9 SKILL.md'yi tanıtıp referans aramasını otomatikleştirmek
- Çince prompt yazan veya Çince öğrenen ekipler için Japonca etiketleri Çince karşılıklarıyla değiştirmek

## Avantajlar
- Gerçek veri ve gerçek mühendislik: 288 poz grubu/1.439 poz kaydı, 1.407 gerçekçi kıyafet, 57 tarihi Çin kıyafeti (227 açı), 1.499 portre; toplam 6.162 kayıt, ~6.011 özgün görsel (ayrıca 1.320 anime + 440 CharaDB kıyafet yalnız meta veri, görseller kaynak siteden canlı yükleniyor)
- Derinlik haritası (Depth) desteği: pozlarla bire bir eşleşen 1.439 depth görseli; hem webde hem ComfyUI düğümlerinde `use_depth` anahtarı
- Tek depoda 4 kullanım biçimi: statik galeri, web stüdyosu, ComfyUI eklentisi, Agent Skills; 5 bulut API'si + ComfyUI + PixAI bağlantısı
- Çok dilli arayüz (Çince varsayılan, English, ไทย); SFW güvenli mod varsayılan açık
- Aktif geliştirme ve MIT kod: 27 Ekim 2026'da açıldı, o günden beri ~109 commit; 15 Aralık'ta toplu üretim/duraklatma, 19 Aralık'ta PR birleştirmeleri; `pnpm test` ile 5 test dosyası
- Ücretsiz ve çevrimdışı kullanılabilir: Cloudflare Workers/Pages'e ya da tamamen yerel statik olarak sunulabiliyor

## Dezavantajlar
- Telif hakkı kodun dışında: MIT yalnız `src/`, `comfyui_plugin/`, `scripts/`'i kapsıyor; `img/`, `thumbs/`, `data/` orijinal yazar ギア'nın ve kaynak sitenin görsellerin yeniden dağıtımını yasaklıyor. Depo bunu açıkça söylüyor; ticari kullanım riskli, #47 numaralı açık issue da izin sorusuna yanıt bekliyor
- Sayı şaşırtması: README'deki "12.022 yerel yüksek çözünürlüklü görsel" aslında 6.011 özgün + 6.011 küçük resim; bağımsız incelemeler README rakamlarında tutarsızlıklar buldu (görsel sayısı, çeviri sözlüğü satır sayısı)
- Ağır depo: ~1,1 GB, ~11.600 dosya; `--depth 1` klonu bile uzun sürer, GitHub web arayüzü zorlanır, Cloudflare'in 20.000 dosya sınırına yakın
- Yeni API kırılganlığı: ilk sürümlerde Qwen/Doubao uçlarında parametre hataları bildirildi; açık issue'lar arasında mobilde "Failed to Fetch" / CORS, yüklenmeyen önizlemeler ve ComfyUI iş akışı uyumluluk hataları var
- Güvenlik: `/api/proxy` başta açık yönlendirme proxy'siydi (#26); yazar alan adı beyaz listesini eklediğini söyledi ama issue hâlâ açık. Sunucu tarafını kendin kurarsan proxy kapsamını daralt
- NSFW içerik: 18+ manken pozları ve iç çamaşırı/seksi kombin referansları var; güvenli mod varsayılan açık olsa da kurumsal/paylaşımlı ortamda uygun değil. Ayrıca veri etiketleri ağırlıklı Çince; Çince bilmeyen için arama sınırlı
- Aşırı yeni sürüm yığını (React 19.3, TypeScript 7, Vite 8) ve ana geliştirici ağırlıklı katkı (en yüksek katkı 58 commit); release/tag yok

## Repo sağlığı
- **Canlı (2026-12-21):** Yıldız: **10.818** · Fork: **2.797** · Açık issue: **16** (+3 açık PR) · Son commit: 19 Aralık 2026 · Son sürüm: **yok** (release/tag yok; package.json v2.0.0)
- Değerlendirme: **aktif** — 27 Ekim 2026'da açıldı, ~2 ayda 10,8K yıldız ve ~109 commit; son hafta da PR birleştirmeleri sürüyor. Not: fork/yıldız oranı ~%26, incelemelere göre bu oran yedekleme amaçlı fork'ları da içeriyor, gerçek geliştirici sayısını göstermiyor.

## Best practices
- **İlk deneme (kurulum yok):** Önce çevrimiçi demoyu aç, poz/kıyafet/portre seç ve 1800×1200 kolajı indir; modelin referansı ne kadar takip ettiğini gör. Kod klonlamaya gerek yok.
- **ComfyUI'de seçici:** Depoyu `custom_nodes/ai-pose-gallery-zh` olarak `git clone --depth 1` yap; yeniden başlat, sağ tık → "AI角色三合一参考图集" → `CharacterRecipeNode`. Poz düğümünde `use_depth`'i açıp ControlNet Depth'e bağla; kıyafet adı ile görsel uyuşmazsa görseli esas al (README'nin kendi uyarısı).
- **Web stüdyosundan yerel ComfyUI:** ComfyUI'yi `--enable-cors-header "*"` ile başlat; aksi halde tarayıcı CORS'a takılır. Hata alırsan tarayıcı ağ (Network) sekmesindeki yanıta bak; issue'larda en sık sorulan bu.
- **API anahtarı ve maliyet:** Anahtarlar tarayıcıda kalır, ancak ChatGPT Plus / Google AI Pro aboneliği API kullanımını kapsamaz. Birkaç deneme için kolajı indirip kendi aracında kullanmak daha ucuz.
- **Kurumsal/telif:** Dağıtım yapacaksan orijinal sitenin (pose/costume/portrait.pages.dev) yeniden dağıtım yasağını oku; kendi sunucunda `PROXY_ALLOWED_ORIGINS` listesini kısıtla ve 1,1 GB'lık görsel arşivini herkese açık yayınlama.

## Alternatifler
- **Orijinal Japon siteleri (ギア / @giaaibusi)** — çeviriye güvenmek istemiyor, en güncel ve telif açısından birincil kaynağı kullanmak istiyorsan
- **CharaDB (たき AI)** — yalnız anime kıyafet referansı lazımsa ve 440 setin tamamını etiketiyle arıyorsan
- **artokun/ComfyUI_PoseGenerator** — topluluğun bağımsız ComfyUI uyarlaması; sadece ComfyUI düğümü istiyor, 1,1 GB depoyu çekmek istemiyorsan (#47'de bağlantılı)
- **ControlNet OpenPose / DWPose veya 3D poz araçları (Magic Poser, DesignDoll)** — açıyı kendin kurgulamak ve teliften bağımsız üretmek istiyorsan
- **Civitai / yerel referans panoları (PureRef)** — içerik seçkisini kendi zevkine göre kurmak istiyorsan

## Karar özeti
- ✅ **Kullan:** AI karakter/illüstrasyon üretiminde poz, kıyafet ve portreyi ayrı ayrı kontrol etmek isteyen bireysel üreticiysen; ComfyUI + ControlNet Depth akışın varsa ve hazır, Çince etiketli geniş bir referans kütüphanesi eklemek istiyorsan; ~1,1 GB indirmek ve lisans riskini göze almak senin için sorun değilse.
- ❌ **Kullanma:** Ticari ürün/dağıtım için lisans güvencesi arıyorsan (görseller MIT dışı, yeniden dağıtım yasak); 18+ içerik barındıran depoyu kurumsal veya paylaşımlı cihaza koyacaksan; disk/bant genişliği sınırlıysa ya da yalnız hafif bir ComfyUI düğümü istiyorsan (bağımsız uyarlamaya bak); üretim kalitesini araçtan bekliyorsan (bu bir referans + prompt yardımcısı, model değil).
