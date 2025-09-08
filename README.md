---

# Technologies Used

**Next.js 13**, **React**, **TypeScript**, **Prisma ORM**, **MongoDB**, **Tailwind CSS**, **Firebase Authentication**, **NextAuth.js**, **Cloud Storage**

---

# Next.js E-Commerce Project

This project is a full-featured e-commerce platform built with modern web technologies. Users can browse products, add them to the cart, register, log in, and place orders. The admin panel allows for product management and order tracking.

---

## Features

- User registration and login with secure authentication
- Product listing and detail pages with category filtering
- Cart management: add, remove, and view products
- Admin panel for product and order management
- Order history for users and admin
- Responsive, modern, and elegant design for all devices

---

## Project Structure

The project is organized for scalability and maintainability:

- `app/` – Pages, layouts, and routes
- `components/` – All UI components
- `hooks/` – Custom React hooks
- `libs/` – Firebase and Prisma configuration
- `pages/` – Next.js API routes (legacy)
- `prisma/` – Prisma schema
- `provider/` – Context providers
- `public/` – Static files and images
- `scripts/` – Helper scripts
- `utils/` – Utility functions

---

## Getting Started

1. **Clone the repository:**

- `git clone https://github.com/ErkaySen26/Nextjs-Ecommerce-Project.git`
- `cd next13-youtube-content-main`

2. **Install dependencies:**

- `npm install`

3. **Set up environment variables:**

- Create a `.env` file and add the required keys

4. **Run database migrations:**

- `npx prisma migrate dev`

5. **Start the development server:**

- `npm run dev`

---

## Contributing

Contributions are welcome! Please open an issue before submitting a pull request.

---

## License

This project is licensed under the MIT License.

---

**Developer:** [Erkay Şen](https://github.com/ErkaySen26)
signIn('credentials', { ...data, redirect: false }).then((callback) => {
if(callback?.ok){
router.push('/cart') // Giriş başarılıysa sepete gönder
toast.success('Giriş başarılı!') // Başarı mesajı
}
if(callback?.error){
toast.error(callback.error) // Hata mesajı
}
})
}

useEffect(() => {
if(currentUser){
router.push('/cart') // Zaten giriş yaptıysa sepete gönder
}
}, [])

return (
// ...formun ekrana çizilmesi...
)
}

````

**Açıklama:**
- Formu doldurunca, bilgiler kontrol edilir. Doğruysa sepete yönlendirilir, yanlışsa hata gösterilir.
- Giriş yapan kullanıcıyı hatırlıyoruz.

---

## 2. Footer (Alt Bilgi) Bileşeni

```tsx
import { FaInstagram, FaGithub, FaLinkedin } from "react-icons/fa";
import Image from "next/image";

const Footer = () => {
  return (
    <footer>
      {/* Logo ve slogan */}
      {/* Hızlı linkler: Anasayfa, Ürünler, Sepetim, Giriş, Kayıt */}
      {/* İletişim: Adres, telefon, e-posta */}
      {/* Bilgilendirme: Güvenli ödeme, müşteri desteği, hızlı kargo, kolay iade */}
      {/* Telif hakkı */}
    </footer>
  );
};
````

**Açıklama:**

- Sitenin en altında, dükkanın tabelası gibi bilgiler var.
- Sosyal medya ikonları, iletişim ve hızlı linkler burada.

---

## 3. Sepet State Yönetimi

```tsx
const [cart, setCart] = useState([]); // Sepetteki ürünleri tutan kutu

function addToCart(product) {
  setCart([...cart, product]); // Sepete yeni ürün ekler
}
```

**Açıklama:**

- Sepet, bir alışveriş arabası gibi. İçine ürün ekleyip çıkarabiliyoruz.

---

## 4. API Route (Ürünler)

```ts
export default function handler(req, res) {
  if (req.method === "GET") {
    // Tüm ürünleri getir
  }
  if (req.method === "POST") {
    // Yeni ürün ekle
  }
}
```

**Açıklama:**

- Mutfaktaki aşçı gibi, arka planda veri işlerini yapar.
- GET: Rafları göster. POST: Yeni ürün ekle.

---

## 5. Prisma Modeli (Veritabanı Kutusu)

```prisma
model Product {
  id      String   @id @default(auto())
  name    String
  price   Float
}
```

**Açıklama:**

- Her ürünün bir kimliği, adı ve fiyatı var.
- Veritabanında ürünleri bu şekilde saklıyoruz.

---

## 6. Kullanıcı Tipi (TypeScript)

```ts
interface User {
  id: string;
  email: string;
  name: string;
}
```

**Açıklama:**

- Kullanıcıların hangi bilgileri olacağını söylüyoruz.

---

## 7. Stil Verme (Tailwind CSS)

```tsx
<div className="bg-orange-700 text-white p-4 rounded shadow">Merhaba!</div>
```

**Açıklama:**

- Kutunun rengi, yazısı, kenarı ve gölgesi ayarlanıyor.

---

# SONUÇ

Bu projede, her şeyin ne işe yaradığını ve nasıl çalıştığını, sanki hiç kod bilmeyen birine anlatır gibi açıkladık. Kodlar, dükkanın rafları, alışveriş arabası, kasası gibi gerçek hayattaki şeylere benziyor. Böylece hem yazmak hem anlamak çok kolay!
