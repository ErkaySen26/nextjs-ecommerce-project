# 🛍️ Next.js E-Commerce Project

<div align="center">

![E-Commerce Banner](https://via.placeholder.com/800x200/4F46E5/FFFFFF?text=🛍️+Modern+E-Commerce+Platform)

[![Next.js](https://img.shields.io/badge/Next.js-13.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React](https://img.shields.io/badge/React-18.0-61DAFB?style=for-the-badge&logo=react)](https://reactjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-3.0-38B2AC?style=for-the-badge&logo=tailwind-css)](https://tailwindcss.com/)

</div>

This project is a full-featured e-commerce platform built with modern web technologies. Users can browse products, add them to cart, register, log in, and place orders. The admin panel allows for comprehensive product management and order tracking.

<div align="center">

![Demo GIF](https://via.placeholder.com/600x300/F3F4F6/6B7280?text=🎬+Demo+Video+/+GIF)

</div>

---

## ✨ Features

<div align="center">

| 👤 User | 🛒 Cart | ⚙️ Admin | 📱 Mobile |
|:-------:|:-------:|:--------:|:---------:|
| ![User](https://via.placeholder.com/150x100/EF4444/FFFFFF?text=👤+User) | ![Cart](https://via.placeholder.com/150x100/10B981/FFFFFF?text=🛒+Cart) | ![Admin](https://via.placeholder.com/150x100/8B5CF6/FFFFFF?text=⚙️+Admin) | ![Mobile](https://via.placeholder.com/150x100/F59E0B/FFFFFF?text=📱+Mobile) |

</div>

<div style="display: flex; flex-wrap: wrap; gap: 20px; margin: 20px 0;">

### 👤 **User Experience**
- 🔐 **Secure Authentication:** User management with Firebase Authentication
- 🔍 **Smart Search:** Category-based filtering and search functionality
- ❤️ **Wishlist:** Save favorite products for later
- 📧 **Notifications:** Order status updates and alerts

### 🛒 **Shopping & Cart**
- ➕ **Easy Adding:** One-click product addition to cart
- ✏️ **Quantity Management:** Adjust product quantities in cart
- 💰 **Price Calculation:** Automatic total calculation
- 🎯 **Quick Checkout:** Streamlined checkout process

### ⚙️ **Admin Panel**
- 📦 **Product Management:** Add, edit, delete product operations
- 📊 **Order Tracking:** Detailed order management and status updates
- 👥 **User Management:** Customer information and transaction history
- 📈 **Reporting:** Sales and performance analytics

### 📱 **Responsive Design**
- 🖥️ **Desktop Optimized:** Optimized interface for large screens
- 📱 **Mobile First:** Priority design for mobile devices
- 🎨 **Modern UI/UX:** Elegant and user-friendly design with Tailwind CSS
- ⚡ **Fast Performance:** Optimized loading speeds with Next.js

</div>

---

## 🛠️ Technologies Used

<div align="center">

### Frontend Technologies
![Next.js](https://img.shields.io/badge/Next.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white)

### Backend & Database
![Prisma](https://img.shields.io/badge/Prisma-3982CE?style=for-the-badge&logo=Prisma&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-4EA94B?style=for-the-badge&logo=mongodb&logoColor=white)
![Firebase](https://img.shields.io/badge/Firebase-039BE5?style=for-the-badge&logo=Firebase&logoColor=white)

### Authentication & Deployment
![NextAuth](https://img.shields.io/badge/NextAuth.js-000000?style=for-the-badge&logo=next.js&logoColor=white)
![Vercel](https://img.shields.io/badge/Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)

</div>

<br>

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin: 20px 0;">

**🎨 Frontend Stack:**
- ⚡ **Next.js 13:** App Router, Server Components and modern routing
- ⚛️ **React 18:** Hooks, Context API and component-based architecture
- 🔷 **TypeScript:** Type safety and enhanced IDE support
- 🎨 **Tailwind CSS:** Utility-first CSS framework

**🔧 Backend & Database:**
- 🔗 **Prisma ORM:** Type-safe database client and schema management
- 🍃 **MongoDB:** NoSQL database with flexible document storage
- 🔥 **Firebase:** Authentication services and cloud storage

**🔐 Authentication & Hosting:**
- 🔑 **NextAuth.js:** Flexible authentication library
- ▲ **Vercel:** Seamless deployment and hosting platform

</div>

---

## 📁 Project Structure

<div align="center">

![Project Structure](https://via.placeholder.com/500x300/F9FAFB/374151?text=📁+Project+Folder+Structure)

</div>

```
🏗️ next13-youtube-content-main/
├── 📱 app/                 # Next.js 13 App Router
│   ├── 🔧 admin/           # Admin panel pages
│   ├── 🌐 api/             # API routes
│   ├── 🛒 cart/            # Cart page
│   ├── 🧩 components/      # UI components
│   ├── 📄 page.tsx         # Home page
│   └── 🎨 layout.tsx       # Root layout
├── 🎣 hooks/               # Custom React hooks
├── 📚 libs/                # Third-party configurations
│   ├── 🔥 firebase.ts      # Firebase config
│   └── 🗄️ prisma.ts        # Prisma client
├── 📄 pages/               # Legacy API routes
├── 🏗️ prisma/              # Database schema
│   └── 📋 schema.prisma    # Database schema
├── 🎯 provider/            # React Context providers
├── 🖼️ public/              # Static files
│   ├── 🎨 images/          # Image files
│   └── 📄 favicon.ico      # Site icon
├── 🔧 scripts/             # Build and deployment scripts
├── 🛠️ utils/               # Helper functions
├── ⚙️ tailwind.config.ts   # Tailwind configuration
├── 📝 tsconfig.json        # TypeScript configuration
└── 📦 package.json         # Project dependencies
```

<div align="center">

### 🗂️ Folder Descriptions

| 📁 Folder | 📝 Description | 🎯 Purpose |
|-----------|----------------|------------|
| `app/` | Next.js 13 App Router structure | Modern routing and layout system |
| `components/` | Reusable UI components | Component-based architecture |
| `hooks/` | Custom React hooks | Logic reusability |
| `libs/` | External service configs | Service integrations |
| `prisma/` | Database schema and migrations | Database management |
| `utils/` | Helper functions | Code reusability |

</div>

---

## ⚡ Installation & Setup

<div align="center">

![Installation Steps](https://via.placeholder.com/600x150/EEF2FF/7C3AED?text=⚡+Quick+Setup+Guide)

</div>

### 🚀 Quick Start

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); gap: 20px; margin: 20px 0;">

**1️⃣ Clone Repository**
```bash
git clone https://github.com/ErkaySen26/Nextjs-Ecommerce-Project.git
cd next13-youtube-content-main
```

**2️⃣ Install Dependencies**
```bash
npm install
# or
yarn install
```

**3️⃣ Environment Setup**
```bash
# Create .env.local file
cp .env.example .env.local
```

**4️⃣ Database Migration**
```bash
npx prisma migrate dev
npx prisma generate
```

**5️⃣ Start Development**
```bash
npm run dev
# http://localhost:3000
```

</div>

### 🔧 Environment Variables

<div align="center">

| 🔑 Variable | 📝 Description | 🔗 Source |
|-------------|----------------|-----------|
| `DATABASE_URL` | MongoDB connection string | [MongoDB Atlas](https://mongodb.com) |
| `NEXTAUTH_SECRET` | NextAuth.js security key | Random string |
| `NEXTAUTH_URL` | Site URL | `http://localhost:3000` |
| `FIREBASE_*` | Firebase configuration | [Firebase Console](https://console.firebase.google.com) |

</div>

### 📋 Requirements

<div align="center">

![Node.js](https://img.shields.io/badge/Node.js-18.0+-339933?style=for-the-badge&logo=node.js&logoColor=white)
![npm](https://img.shields.io/badge/npm-8.0+-CB3837?style=for-the-badge&logo=npm&logoColor=white)
![Git](https://img.shields.io/badge/Git-2.0+-F05032?style=for-the-badge&logo=git&logoColor=white)

**✅ Minimum System Requirements:**
- Node.js 18.0 or higher
- npm 8.0 or higher
- Git 2.0 or higher
- 2GB RAM (for development)

</div>

---

## 🤝 Contributing

<div align="center">

![Contribution Process](https://via.placeholder.com/500x200/DBEAFE/3B82F6?text=🤝+Let's+Build+Together!)

</div>

### 💡 How to Contribute?

<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; margin: 20px 0;">

**🐛 Bug Reports**
- Report bugs you find
- Provide detailed descriptions
- Include screenshots

**✨ Feature Requests**
- Suggest new features
- Explain use cases
- Share mockups

**📝 Documentation**
- Improve README
- Add code comments
- Write tutorials

**🔧 Code Contributions**
- Fix bugs
- Add new features
- Performance improvements

</div>

### 🔄 Contribution Workflow

```mermaid
graph LR
    A[🍴 Fork] --> B[📝 Clone]
    B --> C[🌿 Branch]
    C --> D[💻 Code]
    D --> E[✅ Test]
    E --> F[📤 Push]
    F --> G[🔄 PR]
```

**Step by Step Process:**
1. 🍴 Fork the repository
2. 📁 Clone to local
3. 🌿 Create feature branch (`git checkout -b feature/amazing-feature`)
4. 💻 Make your changes
5. ✅ Test and commit (`git commit -m 'feat: add amazing feature'`)
6. 📤 Push your branch (`git push origin feature/amazing-feature`)
7. 🔄 Open a Pull Request

---

## 📝 License

<div align="center">

![MIT License](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)

This project is licensed under the **MIT License**. See the [LICENSE](LICENSE) file for details.

</div>

---

## 👨‍💻 Developer

<div align="center">

**Erkay Şen**

[![GitHub](https://img.shields.io/badge/GitHub-100000?style=for-the-badge&logo=github&logoColor=white)](https://github.com/ErkaySen26)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://linkedin.com/in/erkaysen)
[![Email](https://img.shields.io/badge/Email-D14836?style=for-the-badge&logo=gmail&logoColor=white)](mailto:erkaysen@example.com)

*Full-Stack Developer | React & Next.js Enthusiast*

</div>
