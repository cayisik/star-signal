# tick-stock-panel (TSP) — A股 için self-hosted, tek Docker'lık strateji + backtest + izleme + faktör madenciliği tezgahı

**Repo:** https://github.com/shy3130/tick-stock-panel · **Dil:** Python (+ React) · **Lisans:** MIT

## Ne işe yarar?
Çin A股 piyasasına odaklı, kendi sunucunda çalıştırdığın bir nicel işlem çalışma tezgahı. Strateji yazma, backtest, canlı izleme, faktör madenciliği ve LLM destekli "AI asistan" aynı arayüzde; çekirdek yeteneklerin tamamı API olarak açık. Veri tarafında DuckDB, hesaplama tarafında Polars, servis tarafında FastAPI, arayüzde React 18 kullanıyor. Tek Docker imajıyla (`ghcr.io/shy3130/...`) ayağa kalkıyor; harici veri kaynağı eklemek ve kendi uzantılarını yazmak mümkün.

## Kullanım alanları
- A股 için kural tabanlı strateji yazıp hızlı backtest etmek.
- Faktör madenciliği: aday faktörleri tarayıp IC/getiri ilişkisine göre elemek.
- Canlı izleme panosu: seçili hisselerde sinyal, hareket ve anomali takibi.
- LLM asistanıyla strateji fikrini koda çevirmek, tek hisse analizi ve geriye dönük inceleme yapmak.
- Kendi veri kaynağını (TDX, üçüncü taraf API, özel veri) bağlayıp aynı boru hattında kullanmak.
- Küçük ekip/eğitim ortamı: tek makinede uçtan uca nicel iş akışı göstermek.

## Avantajlar
- **Kurulumu gerçekten kolay:** tek Docker imajı / tek komut; "zero-ops" iddiası mimariye yansımış (DuckDB + Polars ile harici veritabanı gerekmiyor).
- **Performans odaklı seçimler:** Polars (vektörel hesap) + DuckDB (gömülü analitik) — büyük A股 panel verisinde pandas'a göre belirgin avantaj.
- **Tek yerde uçtan uca akış:** strateji → backtest → izleme → faktör; parça parça araç zinciri kurma ihtiyacı azalıyor.
- **API-first:** her yetenek REST üzerinden açık; kendi arayüzünü veya otomasyonunu bağlamak mümkün.
- **AI asistanı yerleşik:** strateji özelleştirme ve tek hisse incelemesini LLM ile yapmak, ayrı bir ajan kurmaya göre daha az sürtünmeli.
- **Aktif geliştirme ve CI:** backend + frontend testleri ve Docker build CI'da; son sürüm 1 Kasım 2026 (v0.3.26).
- **MIT lisans:** değiştirme ve ticari kullanım serbest.

## Dezavantajlar
- **Sadece A股:** Hong Kong, ABD, kripto, forex ve türev yok. Çin dışı portföy için uygun değil.
- **Dokümantasyon Çince ağırlıklı:** README ve kurulum notları büyük ölçüde Çince; İngilizce konuşan ekip için öğrenme eğrisi dikleşiyor.
- **Sürüm temposu çok hızlı:** neredeyse günlük yama (v0.3.21 → v0.3.26 aynı hafta içinde). 0.x sürümde API ve davranış değişebilir; üretimde sürüm sabitlemek şart.
- **Tek geliştirici riski (bus factor 1):** proje tek kişinin aktif çalışmasıyla ilerliyor; uzun vadeli bakım garantisi yok.
- **Veri kaynağı bağımlılığı:** TDX gibi yerel/üçüncü taraf kaynaklara bağlı; kaynak değiştiğinde veya sunucu yanıt vermediğinde boru hattı bozulabiliyor (sürüm notlarında "除权空结果 ile sunucu hatasını ayırma" gibi düzeltmeler bunu doğruluyor).
- **LLM anahtarı ve maliyeti:** AI asistan için harici model gerekir; ücretsiz değil.
- **Backtest ≠ canlı:** A股'ya özgü kurallar (T+1, fiyat limitleri, lot büyüklüğü, stamp tax) modellenmiş olsa da gerçek dolum, likidite ve kayma farkı sürer.
- **Güvenlik yüzeyi:** self-hosted servis + tarayıcı arayüzü + API anahtarları; erişim kontrolü ve ağ izolasyonu kullanıcıya kalıyor.

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **9.274** · Fork: **2.281** · Açık issue/PR: **90** · Son commit: **2026-12-21** · Son sürüm: **v0.5.3** (2026-12-19) · Son push: 2026-12-21 · Arşiv: hayır
- Değerlendirme (2026-12-22): **aktif** — Son commit 2026-12-21 ve son sürüm v0.5.3 2026-12-19; 19 günde yıldız 8.618'den 9.274'e çıkmış, sürüm temposu sürüyor.

## Best practices
- **Senaryo:** İlk kurulum → **Nasıl kullanılır:** Docker imajını sabit bir tag ile çek (latest değil), veriyi kalıcı bir volume'a bağla; ilk açılışta veri indirme/güncelleme işini tamamlamadan strateji çalıştırma.
- **Senaryo:** Strateji geliştirme → **Nasıl kullanılır:** Önce basit bir eşik stratejisi yaz, backtest sonucunu farklı rejim dönemlerinde tekrarla; komisyon ve stamp tax varsayımlarını gerçekçi tut.
- **Senaryo:** Faktör madenciliği → **Nasıl kullanılır:** Aday faktörleri geniş tara, sonra çoklu test düzeltmesi uygula; tek faktörün IC'si yüksek diye pozisyon açma.
- **Senaryo:** AI asistanı → **Nasıl kullanılır:** Üretilen strateji kodunu okumadan çalıştırma; backtest'i asistanın iddiasıyla değil kendi sonucunla doğrula.
- **Senaryo:** Güncelleme → **Nasıl kullanılır:** Sürüm notlarını oku ve sabit tag'e geç; yeni sürümü önce ayrı bir volume/port üzerinde dene.

Bir stratejinin geçmiş sonuçlarını incelerken her işlem gününde gerçekten erişilebilen verileri belirleyin. Açıklanma tarihi daha geç olan bir mali tabloyu önceki günlere taşımayın. İşlem görmeyen hisselerin ve eksik fiyatların nasıl işlendiğini örnek tarihler üzerinden kontrol edin.

## Alternatifler

- **[daily_stock_analysis](https://star-signal.winternai.workers.dev/repos/daily_stock_analysis/)** — LLM ile çok pazarlı hisse analizi yapıp her gün karar panosunu kanallara iten sistem.
- **[Vibe-Trading](https://star-signal.winternai.workers.dev/repos/Vibe-Trading/)** — doğal dille araştırma, backtest ve (istersen) broker'a bağlı otonom işlem yapan açık kaynak trading çalışma alanı.

## Karar özeti
- ✅ **Kullan:** A股 üzerine nicel strateji geliştirip backtest etmek, faktör taramak ve kendi sunucunda tek servisle izlemek istiyorsan; Çince dokümantasyonla baş edebiliyorsan.
- ❌ **Kullanma:** Çin dışı piyasa, çok varlıklı portföy veya kurumsal destek bekliyorsan; günlük değişen 0.x sürümle üretim çalıştıracaksan; veri kaynağı kırılganlığını yönetecek vaktin yoksa.
