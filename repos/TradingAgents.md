# TradingAgents — LLM ajanlarıyla "sanal trading firması" kurup hisse analizi yaptıran açık kaynak framework

**Repo:** https://github.com/TauricResearch/TradingAgents · **Dil:** Python · **Lisans:** Apache-2.0

## Ne işe yarar?
TradingAgents, gerçek bir trading firmasının iş bölümünü taklit eden çok ajanlı bir LLM sistemi kurar: temel analist, teknik analist ve haber/duygu analisti veri toplar; boğa ve ayı araştırmacıları tartışır; trader ve risk yönetimi ekibi kararı verir. Çıktı bir al/sat/tut kararı ve gerekçeli raporlardır. Bir pip paketi, CLI ve Docker imajı olarak çalışır; ayrıca geçmiş tarihler üzerinde backtest yapabilir.

## Kullanım alanları
- Tek bir hisse için "çok ajanlı ikinci görüş" üretmek (temel + teknik + haber sentezi).
- LLM ajan mimarilerini (LangGraph, rol tabanlı tartışma, bellek) incelemek ve kendi sistemine örnek almak.
- Ticker/tarih ızgarası üzerinde karar kalitesini geriye dönük ölçmek (backtest + decision log).
- Yerel modellerle (Ollama, vLLM, LM Studio) maliyet düşük prototip kurmak.
- Portföy bağlamlı analiz: mevcut pozisyonları verip kararı portföye göre yorumlatmak.
- Finans + ajan konulu eğitim, atölye veya paper reprodüksiyonu.

## Avantajlar
- **Bakımı gerçekten aktif:** son 30 günde 56 commit, 2026 içinde ayda ~1 sürüm (v0.2.0 → v0.7.1), ayrıntılı CHANGELOG.
- **Point-in-time disiplini:** sürüm notları look-ahead bias, bayat bar, tatil günü kapanışı ve SEC EDGAR "dosyalanma tarihi" düzeltmeleriyle dolu — çoğu LLM-finans reposunun umursamadığı yer.
- **Geniş model ve veri desteği:** OpenAI, Anthropic, Gemini, Grok, DeepSeek, Qwen, GLM, Bedrock, Azure, Ollama ve herhangi bir OpenAI uyumlu endpoint; veri tarafında yfinance, Alpha Vantage, FRED, SEC EDGAR, Polymarket.
- **Üç kullanım yolu:** `pip install` + kütüphane, `tradingagents` CLI, Docker Compose.
- **Mühendislik detayları:** checkpoint ile yarıda kalan koşuyu devam ettirme, HTML rapor, koşu ayarlarının rapora yazılması, CI.
- **Apache-2.0:** ticari kullanıma ve değiştirmeye uygun; paper (arXiv:2412.20138) ile kod eşleşiyor.

## Dezavantajlar
- **Token maliyeti ve bağlam şişmesi:** tek analizde onlarca LLM çağrısı; açık issue'ların birinde haber akışı açıkken 329 bin token'lık istek hatası var. Günlük kullanımda maliyet hızla artar.
- **Yavaş:** ajanlar sırayla tartıştığı için tek ticker analizi dakikalarla ölçülür; canlı fiyat takibi için uygun değil.
- **Veri kalitesi dışa bağımlı:** yfinance kırılgan; ABD dışı piyasalarda eksik (Hindistan hisselerinde haber gelmemesi gibi açık issue'lar mevcut).
- **Backtest ≠ canlı performans:** komisyon, slippage ve likidite modeli yok; paper'daki Sharpe/getiri iyileşmesi kendi deney düzeneğine ait, bağımsız doğrulanmış değil.
- **Yıldız/katkıcı dengesizliği:** 119 bin yıldıza karşı 23 katkıcı — ilgi hype kaynaklı, kod tabanı nispeten küçük bir ekibin elinde.
- **Hızlı kırılan API:** sürümler arasında import yolları değişiyor (v0.5.1'de taşındı); eski örneklere göre yazılan kod çalışmayabilir.
- **Üretim için değil:** emir göndermez, risk limiti uygulamaz; çıktı yatırım tavsiyesi değil, karar destek malzemesidir.

## Repo sağlığı
- **Canlı (2026-12-03):** Yıldız: **124.508** · Fork: **23.809** · Açık issue/PR: **164** · Son push: 2026-12-01 · Son sürüm: **v1.0.1** (2026-11-25)
- Son commit: 2026-10-27 (`c454491`) · Yıldız: 119.622 · Fork: 22.878 · Açık issue: 33 (PR hariç) · Son sürüm: v0.7.1 (2026-10-27) · Katkıcı: 23 · Toplam sürüm: 21
- Değerlendirme: **aktif** — düzenli sürüm, hızlı issue yanıtı, ciddi hata düzeltme pratiği

## Best practices
- **Senaryo:** Tek hisse hakkında hızlı ama gerekçeli ikinci görüş → **Nasıl kullanılır:** CLI'da `--ticker` ve `--date` verip koşuyu önceden ayarlanmış modellerle çalıştır; çıkan HTML raporu karar gerekçesi olarak oku, kararı doğrudan uygulama.
- **Senaryo:** API faturasını kontrol altında tutmak → **Nasıl kullanılır:** Katman başına farklı sağlayıcı tanımla (analistler ucuz/yerel model, manager'lar güçlü model); geliştirme sırasında Ollama veya LM Studio'ya yönlendir.
- **Senaryo:** Fikrin gerçekten işe yarayıp yaramadığını ölçmek → **Nasıl kullanılır:** Backtest'i geniş ticker/tarih ızgarasında çalıştır, sonra sonuçlara kendi komisyon-slippage varsayımını ekle; tek dönemlik iyi sonuca güvenme.
- **Senaryo:** ABD dışı veya kendi verinle çalışmak → **Nasıl kullanılır:** Yerleşik sağlayıcı yetersizse veri katmanını değiştir; `.env`/`TRADINGAGENTS_*` değişkenleriyle kaynak seçimi yap (issue'larda en çok istenen özellik).
- **Senaryo:** Uzun koşuların ortasında kesilmesi → **Nasıl kullanılır:** Checkpoint resume'yu açık bırak; aynı koşuyu baştan başlatmak yerine kaldığı yerden devam ettir.

## Alternatifler
- **FinRobot (AI4Finance)** — kurumsal finansal analiz raporu ve geniş veri entegrasyonu istiyorsan.
- **OpenBB** — ajan değil, veri ve araştırma platformu; TradingAgents'a veri sağlamak veya elle analiz için.
- **Microsoft Qlib** — LLM'siz, kanıtlanmış nicel backtest altyapısı; ciddi strateji ölçümü hedefse.
- **FinGPT** — model eğitme/fine-tune odaklıysan, framework değil model arıyorsan.
- **LangGraph / CrewAI** — mimariyi örnek alıp kendi dar kapsamlı ajanını kurmak istiyorsan.
- **TradingView + Pine** — sadece teknik sinyal yeterliyse; ajan karmaşıklığına gerek yok.

## Karar özeti
- ✅ **Kullan:** Çok ajanlı finans mimarisini öğrenmek, araştırma/prototip yapmak, tek hisse için gerekçeli ikinci görüş almak veya point-in-time disiplinli bir backtest iskeleti aramak istiyorsan.
- ❌ **Kullanma:** Canlı emir yürütmek, düşük gecikmeli sinyal üretmek, sıfır LLM maliyetiyle çalışmak veya "hazır para kazandıran bot" beklemek için uygun değil.
