# Senin İçin Bir Buket 🌷

Farklı renklerde illüstrasyon çiçeklerden oluşan, animasyonlu 2D dijital buket.

## Gereksinimler
- VS Code
- İnternet bağlantısı (Google Fonts CDN üzerinden yüklenir)
- VS Code için Live Server eklentisi

## Çalıştırma
1. ZIP dosyasını çıkar.
2. `flower-gift` klasörünü VS Code ile aç.
3. Extensions bölümünden **Live Server** eklentisini kur.
4. `index.html` dosyasına sağ tıkla.
5. **Open with Live Server** seçeneğine tıkla.

Sayfa genellikle `http://127.0.0.1:5500` adresinde açılır.

> `index.html` dosyasını doğrudan çift tıklayarak (`file://`) açmak yerine Live Server kullan.

## Mesajı değiştirme
`js/main.js` dosyasının sonundaki `sharedMessage` nesnesini düzenle:

```js
const sharedMessage = {
  title: "İyi ki varsın!",
  text: "Buraya kendi mesajını yaz.",
  signature: "Sevgilerle…"
};
```

## Yayınlama
Bu proje statik bir web sitesidir; backend veya veritabanı gerektirmez. GitHub Pages, Netlify veya Vercel ile yayınlayıp bağlantıyı paylaşabilirsin. Yayınlandıktan sonra alıcıların cihazında internet bağlantısı gerekir.

## Not
- Buket, SVG illüstrasyonlarıyla kod içinde oluşturulur; GLB modelleri kullanılmaz.
- Müzik henüz eklenmedi. İstenirse telifsiz veya kullanım izni olan bir ses dosyası, kullanıcı etkileşimiyle başlatılabilir.
