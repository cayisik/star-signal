# piratecontextprotocol — Sıradan HTTPS linkiyle herhangi bir web yetenekli LLM'i (büyük dil modeli) sizin kontrol ettiğiniz veriye bağlayan açık protokol

**Repo:** https://github.com/thom-heinrich/piratecontextprotocol · **Dil:** Python · **Lisans:** MIT

## Ne işe yarar?
Pirate Context Protocol (PCP), yapay zekâ ajanının (agent) bir tarayıcı ya da web aracıyla açabildiği sıradan HTTPS linkleri üzerinden uygulamalarınızı kullanmasını sağlayan açık bir protokoldür (protocol — iletişim kuralları). Eklenti (plugin), SDK (geliştirme kiti) ya da satıcı onayı gerekmez: ilk sayfa sitenizin o link için izin verdiği veriyi ve eylemleri gösterir, ajan `NEXT` ve `HELP` ile ilerler. Sahibi hangi linkin neyi okuyup değiştirebileceğini belirler ve istediği an iptal edebilir.

## Kullanım alanları
- Web sohbetine veri/eylem açma: ChatGPT, Claude gibi web aracı olan bir LLM'e, sizin hesabınızda çalışan link üzerinden okuma ve sınırlı yazma verme
- Kendi verinizi ajana bağlama: **Anything** bağdaştırıcısıyla salt-okunur JSON uç noktasından alan seçme; her okumada kaynak yeniden çekilir
- MCP (Model Context Protocol — ajanların araçlara bağlanma standardı) sunucusundan anlık görüntü paylaşma: alan/sütun seçip linke özgü kopya verme
- Cihazdan dosya paylaşma: sekme açıkken salt-okunur, on dakikada dolan link ile seçili metni/dosyayı ajana açma
- Çok düğümlü ve hizmet işleri: Liberation Protocol (LP) modülleriyle keşif, salt-okunur federasyon ve yerel hizmet görevleri
- Deneme: kayıtsız 60 dakikalık geçici çalışma alanı ile test verisi üzerinde ilk yazımı doğrulama

## Avantajlar
- Evrensel istemci: ajan yalnızca link açabilen bir web aracına ihtiyaç duyar; PCP eklentisi kurmak, satıcı onayı almak gerekmez — neredeyse her yapay zekâ aracı link açabilir
- Sahibi merkezde: izin sahibi linki belirler, her çağrıda sunucu kontrol eder, link istenildiği an iptal edilir; ilk sayfa erişilebilir veri ve eylemleri listeler
- Yazmalarda güvenlik mekanizmaları: atomik yerel toplu yazma (atomic batch), kuru koşu (dry run — değişiklik yapmadan deneme), sürüm kontrolü ve tekrar denemelerde makbuz (receipt)
- MCP ile birlikte çalışabilir: MCP sunucusundan alan seçilmiş anlık görüntüler link üzerinden paylaşılır, MCP kimlik bilgileri sahibinde kalır; dashboard'dan (**Applications → PCP → MCP**) eşleme kaydedilip tekrarlanabilir
- Kendi makinenizde çalıştırılabilir: Python 3.11+ ile `pcp cockpit` (8766) ve `pcp serve` (8765); Docker ve dağıtım belgeleri hazır, referans sunucu PCP 0.5 Basic + NBL 0.1'i destekler
- Sürüm ve ekosistem: v0.5.10 sürümü 24 Aralık'ta yayımlandı, şartname (specification), uyumluluk matrisi, CHANGELOG ve SECURITY dosyası repoda

## Dezavantajlar
- GET ile yazma bilerek riskli: PCP yazmalar için GET kullanır (HTTP güvenli-yöntem anlambilimine aykırı); bir ön-getirme (prefetch) ilk yazmayı tetikleyebilir, tekrar oynatma koruması yalnızca ikinciyi engeller — README bunu açıkça uyarır
- Taşıyıcı link = yetki: URL'yi bilen herkes linkin izinlerini kullanabilir; linki paylaşmak, yetkiyi paylaşmak demektir — ödeme/silme gibi işlerde link sızıntısı doğrudan risktir
- Çok yeni protokol: 20 Aralık 2026'da açıldı, PCP 0.5 sürümünde; Liberation Protocol modüllerinden LP-03, LP-04 ve LP-06…09 hâlâ açık, MCP canlı köprüsü yalnızca öneri aşamasında
- Taşıma sınırları: varsayılan URL sınırı 2.000 bayt; büyük veri ve karmaşık parametreler linke sığmaz, sonuçlar HTML/Markdown döner — makine okur yapısallık MCP'deki JSON kadar değildir
- Geçici çalışma alanı yalnızca test içindir: 60 dakikalık demo iş alanı test verisi ister, gerçek veri için kendi sunucunuzu kurmanız ve uzaktan erişimi kendiniz güvenceye almanız gerekir
- Tek tarayıcıya bağımlı keşif: ajanınız link açamıyorsa ya da takip edemiyorsa protokol çalışmaz; keşif, ajanın NEXT/HELP sayfalarını doğru izleme disiplinine bağlıdır

## Repo sağlığı
- **Veri tarihi 2026-12-27:** Yıldız: **1149** · Fork: **74** · Açık issue: **4** · Son commit: [2026-12-24](https://github.com/thom-heinrich/piratecontextprotocol/commit/602caa215fc3339ce30fd98349bfcbad197b378f) · Son sürüm: [v0.5.10](https://github.com/thom-heinrich/piratecontextprotocol/releases/tag/v0.5.10) (2026-12-24) · Son push: 2026-12-24 · Arşiv: hayır · [GitHub](https://github.com/thom-heinrich/piratecontextprotocol)
- Değerlendirme (2026-12-27): **aktif** — 20 Aralık'ta açıldı, 24 Aralık'ta v0.5.10 yayımlandı ve 1.149 yıldıza ulaştı; ancak protokol 0.5 aşamasında ve bazı LP modülleri tamamlanmadı.

## Best practices
- **Senaryo:** İlk deneme → **Nasıl kullanılır:** Kayıtsız 60 dakikalık geçici çalışma alanında test verisiyle başlayın, izin düzeyini seçip istemi sohbete yapıştırın; ajanın ilk yazımını gerçekten yaptığını doğrulayın
- **Senaryo:** Kendi makinenizde sunucu → **Nasıl kullanılır:** Terminal erişimli ajana "https://pcp.cx/try'dan localhost PCP sunucusu kur" istemini verdirin ya da kendiniz `pcp cockpit` çalıştırın; varsayılan yalnızca yereldir, uzaktan erişim belgelerini ayrıca okuyun
- **Senaryo:** Bir JSON uç noktasını bağlama → **Nasıl kullanılır:** **Applications → Anything**'den alan seçin; kaynağın her okumada yeniden çekildiğini bilin ve alanları dar tutun
- **Senaryo:** MCP verisini paylaşma → **Nasıl kullanılır:** **Applications → PCP → MCP**'de güvenilir bir okuma yapıp alanları seçin ve eşlemeyi kaydedin; linkin anlık görüntü taşıdığını, canlı MCP çağrısı olmadığını unutmayın
- **Senaryo:** Link güvenliği → **Nasıl kullanılır:** Linki yetki sayın: kısa ömürlü ve dar izinle oluşturun, kullanmayacağınız linki hemen iptal edin ve GET-yazma riskini (ön-getirme) hassas işlemlerde hesaba katın

## Alternatifler
- **MCP (Model Context Protocol)** — geliştirici olarak kendi uygulamanıza araç/bağlam entegre ediyor ve JSON-RPC, şema tanımlı çağrılar istiyorsan; web linki açabilen her ajana yetki verme işi PCP'de
- **OpenAPI/REST + API anahtarı** — kendi sunucunuzda klasik, iyi bilinen HTTP sözleşmesi yeterliyse; PCP'nin link-keşfi ve iptal edilebilir taşıyıcı link modeli burada yok
- **ngrok / Cloudflare Tunnel** — yalnızca yerel sunucunuzu internete açmak istiyorsan; PCP yetki, keşif sayfaları ve eylem sunumu katmanını ekler
- **Zapier/Make gibi otomasyonlar** — kod yazmadan hazır uygulamaları bağlıyorsan; PCP kendi veriniz üzerinde ajan-directed (ajanın kendisinin takip edip yazdığı) erişim için

## Karar özeti
- ✅ **Kullan:** Herhangi bir web-yetenekli LLM'e, eklenti kurmadan, tek bir iptal edilebilir link üzerinden kendi verinize okuma ve sınırlı yazma açmak istiyorsan; linki yetki sayacak olgunlukta, dar izinli ve kısa ömürlü kullanacaksan.
- ❌ **Kullanma:** Link paylaşmanın yetki paylaşmak olduğu işlerde (ödeme, kalıcı silme) GET-yazma ve ön-getirme riskini kabul edemiyorsan; olgun, tamamlanmış bir protokol (çift yönlü MCP canlı köprüsü, tamamlanmış LP modülleri) bekliyorsan; ya da ajanın link açma yeteneği yoksa.
