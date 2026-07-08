# Ankara Karton Çanta

## 1. Project Description
Ankara Karton Çanta is a professional cardboard and kraft bag manufacturing company website. The site serves as a comprehensive product catalog showcasing various bag types, dimensions, prices, and ordering information. Target users are businesses (retailers, boutiques, restaurants, event organizers) and individuals looking for custom printed bags in Turkey.

Core value: Easy access to complete product information (sizes, prices, materials) with a modern, professional presentation that builds trust and encourages quote requests.

## 2. Page Structure
- `/` - Home (hero banner, featured products, services, trust badges)
- `/ebatlar` - Dimensions Overview (all bag type dimensions)
- `/ebatlar/dikey` - Dikey Karton Çanta Ebatları
- `/ebatlar/yatay` - Yatay Karton Çanta Ebatları
- `/ebatlar/el-gecme` - El Geçme / Zarf Çanta Ebatları
- `/ebatlar/battal` - Battal Boy Çanta Ebatları
- `/ebatlar/genis-koruk` - Geniş Körüklü Çanta Ebatları
- `/ebatlar/mekik-kutu` - Mekik Kutu Ebatları
- `/fiyatlar` - Prices Overview
- `/fiyatlar/abristol` - A.Bristol Fiyatları (all types)
- `/fiyatlar/kraft` - Kraft Fiyatları (all types)
- `/urunler` - Products Overview
- `/urunler/karton` - Karton Çantalar
- `/urunler/kraft` - Kraft Çantalar
- `/hakkimizda` - Hakkımızda
- `/iletisim` - İletişim

## 3. Core Features
- [ ] Product catalog with dimensions, materials, and specifications
- [ ] Price tables for A.Bristol and Kraft bag types
- [ ] Interactive bag size calculator / quote estimator
- [ ] Product image gallery
- [ ] Contact form for quote requests
- [ ] Mobile-responsive navigation with dropdown menus
- [ ] SEO-optimized pages with structured data

## 4. Data Model Design
No database needed for Phase 1-3. Static mock data files for product information.

## 5. Backend / Third-party Integration Plan
- Supabase: Not needed for basic catalog site (no user auth, no orders)
- Contact form: Will use Readdy's built-in form feature
- No Shopify/Stripe needed (catalog only, no online payment)

## 6. Development Phase Plan

### Phase 1: Homepage + Global Layout
- Goal: Create the main landing page with hero section, featured products, and global navbar/footer
- Deliverable: Complete homepage with all sections, responsive navigation, footer

### Phase 2: Dimensions + Price Pages
- Goal: Create all dimensions and price pages with complete data tables
- Deliverable: All ebatlar pages, all fiyatlar pages with A.Bristol and Kraft pricing

### Phase 3: About + Contact
- Goal: Create About Us and Contact pages with form
- Deliverable: Hakkımizda and Iletisim pages with working contact form

### Phase 4: Polish + Animations + SEO
- Goal: Add scroll animations, improve SEO meta tags, final polish
- Deliverable: Production-ready website with animations and full SEO