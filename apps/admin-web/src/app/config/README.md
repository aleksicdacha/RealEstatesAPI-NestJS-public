# 🎨 Font Configuration

Centralized font configuration for the Admin Web application.

---

## 🚀 Quick Start

### **Changing the Font**

1. **Open**: `fonts.ts`
2. **Change the import**:
   ```typescript
   import { Poppins } from 'next/font/google';
   ```
3. **Update the configuration**:
   ```typescript
   export const mainFont = Poppins({
     subsets: ['latin', 'latin-ext'],
     weight: ['300', '400', '500', '600', '700', '800'],
     variable: '--font-main',
     display: 'swap',
   });
   ```
4. **Restart the server**: `npm run dev:admin`

---

## 📚 Currently Used Font

**Inter** - Modern, clean, professional (perfect for admin interfaces)

---

## 💡 Recommendations for Admin Panels

- **Inter** ✅ (current) - Modern, great for UI
- **Roboto** - Google Material Design standard
- **Poppins** - Rounded, contemporary
- **Montserrat** - Elegant, business-oriented

---

## 📖 Full Documentation

See: `/documentation/ADMIN_FONT_CONFIGURATION.md`

---

**Changing the font = 3 minutes!** 🚀
