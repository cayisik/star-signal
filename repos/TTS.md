# TTS — metni konuşmaya çeviren, XTTS ile ses klonlayan ve çok sayıda hazır modeli olan derin öğrenme araç seti

**Repo:** https://github.com/coqui-ai/TTS · **Dil:** Python · **Lisans:** MPL-2.0 (kod; XTTS-v2 ağırlıkları CPML 1.0.0 — yalnızca ticari olmayan kullanım)

## Ne işe yarar?
Coqui TTS (🐸TTS), metni doğal konuşmaya çeviren derin öğrenme modellerini tek pakette toplayan bir Python kütüphanesi ve eğitim araç seti. Hazır modelleri Python API'si, komut satırı veya Docker sunucusuyla çalıştırabiliyor; kendi verinle yeni model eğitip ince ayar (fine-tuning) de yapabiliyorsun. XTTS-v2 ile birkaç saniyelik bir örnek kayıttan ses klonlayıp başka dillerde konuşturabiliyor, FreeVC ile sesin tonunu dönüştürebiliyorsun.

## Kullanım alanları
- Hazır tek/çok konuşmacılı modellerle (VITS, Glow-TTS, Tacotron2) metinden WAV üretmek; Fairseq üzerinden ~1100 dilde hazır model çağırabilmek
- XTTS-v2 ile 6 saniyelik örnek kayıttan çok dilli ses klonlama — video/müzik projelerine kendi sesini veya izinli bir sesi yerleştirmek
- Kendi ses veri setinle tek konuşmacı model eğitmek ya da XTTS ince ayarı yapmak (Trainer API + hazır tarifler)
- FreeVC ses dönüştürme ve TTS + ses dönüştürme birleşimiyle kaynak sesin tonunu hedef sese çevirmek
- Docker imajı (`ghcr.io/coqui-ai/tts-cpu`) veya `server.py` ile yerel TTS servisi kurmak; akış (streaming) çıktısı almak
- Araştırma: spectrogram modelleri, vocoder'lar (HiFiGAN, MelGAN, WaveGrad) ve konuşmacı kodlayıcıyı karşılaştırmak; veri seti analiz araçlarıyla kayıtları temizlemek

## Avantajlar
- Geniş model hayvanat bahçesi: Tacotron/Tacotron2, Glow-TTS, VITS, YourTTS, XTTS, Bark ve Tortoise tek API'de; 10'dan fazla vocoder ve GE2E/angular konuşmacı kodlayıcı dahil
- MPL-2.0 kod lisansı ve hazır model listesi: `TTS().list_models()` ile modeli seçebiliyor; CLI (`tts --text ... --out_path ...`) ve Python API aynı işi yapıyor
- XTTS-v2 klonlama kalitesi: kısa referans kayıt, çok dilde aynı sesi konuşturma, <200 ms akış (streaming) gecikmesi iddiası; ince ayar tarifleri repoda
- Eğitim araçları olgun: Trainer API, TensorBoard günlükleri, `dataset_analysis` araçları, LJSpeech tarifleri ve defterler
- Büyük topluluk ve dokümantasyon: 46 bin yıldız, ReadTheDocs, Discord; modeller Hugging Face / model zoo üzerinden indiriliyor

## Dezavantajlar
- **Bakım fiilen durdu:** Coqui şirketi Ocak 2024'te kapandı (issue #3488, #4438); son sürüm v0.22.0 (Ara 2023), varsayılan `dev` dalında son commit 10 Şubat 2024 — hata düzeltmesi ve güvenlik güncellemesi gelmiyor
- **Lisans modeli karıştırıyor:** Kod MPL-2.0 olsa da XTTS-v2 ağırlıkları Coqui Public Model License 1.0.0 ile yalnızca **ticari olmayan** kullanıma açık ve çıktıyı da kapsıyor; her modelin lisansını tek tek kontrol etmeden ticari işte kullanma
- **Eski ortam varsayımı:** Python ≥3.9 ve <3.12, Ubuntu 18.04'te test edilmiş; yeni Python (3.12+), güncel PyTorch ve macOS'ta kurulum sık kırılıyor — PyPI'daki `TTS` paketi de eski
- **Kalite modele/dile göre değişir:** 1100 dil iddiası Fairseq hazır modellerine dayanıyor; her model aynı olgunlukta değil, bazıları deneysel ve uzun metinde prosodi (vurgu/tonlama) zayıflayabiliyor
- **Klonlama riski:** Ses klonlama için kayıt sahibinin açık rızası gerekir; gürültülü/kısa referans kaydı robotik veya bozuk çıktı verir. Ayrıca modeller ilk kullanımda ağdan iniyor; sürümü pinlemezsen çıktı sessizce değişebilir

## Repo sağlığı
- **Veri tarihi 2026-12-22:** Yıldız: **46354** · Fork: **6173** · Açık issue/PR: **4** (1 issue + 3 PR) · Son commit: **2024-02-10** · Son sürüm: **v0.22.0 (2023-12-12)** · Son push: 2024-08-16 · Arşiv: hayır
- Değerlendirme (2026-12-22): **durgun** — şirket kapandığından beri resmi geliştirme durdu; buna karşılık topluluk forku `idiap/coqui-ai-TTS` (`coqui-tts` PyPI paketi, v0.29.0 · 2026-12-17) aynı API ve modellerle bakımı sürdürüyor.

## Best practices
- **Senaryo:** Hızlı deneme → **Nasıl kullanılır:** Python 3.11 sanal ortamında `pip install TTS`, sonra `TTS("tts_models/multilingual/multi-dataset/xtts_v2").to(device)` ve `tts.tts_to_file(text="Merhaba", speaker_wav="ornek.wav", language="en", file_path="cikti.wav")`; XTTS'te `speaker_wav` ve `language` zorunlu
- **Senaryo:** Ses klonlama kalitesi → **Nasıl kullanılır:** Sessiz ortamda, gürültüsüz en az 6 saniyelik tek konuşmacı WAV kullan; metni kısa cümlelere böl, dili referansla eşleştir, önce kısa bir test cümlesiyle kaliteyi dinle
- **Senaryo:** Ticari kullanım öncesi lisans → **Nasıl kullanılır:** XTTS-v2 çıktısı CPML'ye tabi (ticari olmayan); ücretli işte MPL-2.0 kod + izinli ağırlık kombinasyonunu (örn. LJSpeech VITS/Glow-TTS) ya da ticari lisanslı alternatifi seç ve model lisansını proje dosyasına kaydet
- **Senaryo:** Kendi modelini eğitmek → **Nasıl kullanılır:** Sıfırdan başlama; repodaki `recipes/ljspeech` tarifini kopyala, `dataset_analysis` ile veriyi denetle, Trainer günlüklerini (TensorBoard) izle; veriyi çoğaltmak yerine kayıt kalitesine yatırım yap
- **Senaryo:** Yerel servis kurmak → **Nasıl kullanılır:** Docker imajını al, modeli önceden indirip sürümü pinle (`ghcr.io/coqui-ai/tts-cpu` + `server.py --model_name tts_models/en/vctk/vits`); üretimde model dosyalarını yerel diske sabitle
- **Senaryo:** Güncel sürümde kalmak → **Nasıl kullanılır:** Yeni işte orijinal repoyu değil bakımı süren `idiap/coqui-ai-TTS` fork'unu (`pip install coqui-tts`) değerlendir; API ve model adları büyük ölçüde aynı

## Alternatifler
- **idiap/coqui-ai-TTS (`coqui-tts`)** — aynı API/model setini güncel Python ve PyTorch ile, hata düzeltmeleriyle kullanmak istiyorsan; yeni işlerde ilk tercihin bu olmalı
- **F5-TTS** — sıfır-shot (kayıt metniyle) klonlamada daha yeni ve hızlı bir mimari istiyorsan; lisansı CC-BY-NC, ticari kullanım yok
- **Piper** — CPU'da çevrimdışı, hızlı ve hafif ses sentezi yeterliyse; ses klonlama yok, doğallık daha düşük
- **Kokoro-82M** — Apache-2.0 ile hızlı, hafif sentez istiyorsan; klonlama yok
- **Fish Speech / Chatterbox** — daha doğal ifade ve duygu kontrolüyle klonlama istiyorsan; lisans ve donanım şartlarını ayrıca oku
- **ElevenLabs gibi bulut servisler** — sıfır kurulum, en yüksek doğallık ve destek istiyorsan; karşılığında maliyet, gizlilik ve çevrimdışı çalışamama var

## Karar özeti
- ✅ **Kullan:** Python 3.9–3.11 ortamı kurabiliyorsan, hazır modeli/araştırmayı hemen denemek, kişisel veya akademik XTTS klonlama ve eski Coqui pipeline'larını aynen çalıştırmak istiyorsan.
- ❌ **Kullanma:** Yeni ticari ürünün ses motoru yapacaksan, XTTS-v2 çıktısını ücretli işte kullanacaksan, uzun vadeli bakım/güvenlik güncellemesi bekliyorsan ya da yeni Python/macOS'ta tak-çalıştır kurulum arıyorsan — önce bakımı süren forku ve lisansı uygun alternatifleri değerlendir.
