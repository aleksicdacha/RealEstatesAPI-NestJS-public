# Newsletter HTML Guide

## 📧 Sending Newsletters with HTML Content

The newsletter system now supports **HTML content** that is safely parsed and rendered in emails.

---

## ✅ Allowed HTML Tags

### Headings
```html
<h1>Main Heading</h1>
<h2>Subheading</h2>
<h3>Smaller Heading</h3>
```

### Text Formatting
```html
<p>A regular paragraph of text.</p>
<strong>Bold text</strong>
<b>Bold text (alternative)</b>
<em>Italic text</em>
<i>Italic text (alternative)</i>
<u>Underlined text</u>
<s>Strikethrough text</s>
```

### Lists
```html
<ul>
  <li>Item 1</li>
  <li>Item 2</li>
</ul>

<ol>
  <li>First item</li>
  <li>Second item</li>
</ol>
```

### Links
```html
<a href="https://example.com">Click here</a>
<a href="mailto:info@example.com">Send email</a>
```

### Images
```html
<img src="https://example.com/image.jpg" alt="Image description" width="300">
```

### Tables
```html
<table>
  <thead>
    <tr>
      <th>Column 1</th>
      <th>Column 2</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>Data 1</td>
      <td>Data 2</td>
    </tr>
  </tbody>
</table>
```

### Layout
```html
<div>Container</div>
<span>Inline element</span>
<br> <!-- Line break -->
<hr> <!-- Horizontal line -->
```

### Quotes and Code
```html
<blockquote>Quote or important message</blockquote>
<pre>Preformatted text</pre>
<code>Code example</code>
```

---

## 🎨 Allowed CSS Styles

You can use the `style` attribute with the following properties:

### Colors
```html
<p style="color: #007bff;">Blue text</p>
<p style="background-color: #f8f9fa;">Light background</p>
```

### Font
```html
<p style="font-size: 18px;">Larger text</p>
<p style="font-weight: bold;">Bold text</p>
```

### Alignment
```html
<p style="text-align: center;">Centered text</p>
<p style="text-align: right;">Right-aligned text</p>
```

### Spacing
```html
<p style="margin: 20px;">With margins</p>
<p style="padding: 15px;">With padding</p>
```

---

## 📝 Newsletter Content Examples

### Example 1: Simple Newsletter
```html
<h1>Monthly News</h1>
<p>Dear subscribers,</p>

<p>We are presenting <strong>3 new properties</strong> that have just entered our offer.</p>

<h2>🏢 Luxury Apartment - Center</h2>
<p>3-room, 85m², fully renovated.</p>
<p style="color: #007bff; font-weight: bold;">Price: 120,000 EUR</p>

<a href="https://example.com/property/1">View details</a>

<hr>

<p style="text-align: center; color: #666;">
  Thank you for being with us!
</p>
```

### Example 2: Newsletter with Images
```html
<h1 style="color: #007bff; text-align: center;">New in Our Offer</h1>

<div style="margin: 20px 0;">
  <h2>Villa with a Pool</h2>
  <img src="https://example.com/villa.jpg" alt="Villa" width="500">
  <p>Luxury villa with a pool and a sea view.</p>
  <ul>
    <li>5 bedrooms</li>
    <li>300m² of living space</li>
    <li>2000m² plot</li>
  </ul>
  <a href="https://example.com/property/2">View more</a>
</div>
```

### Example 3: Newsletter with a Table
```html
<h1>Service Price List</h1>

<table style="width: 100%; border-collapse: collapse;">
  <thead>
    <tr style="background-color: #007bff; color: white;">
      <th style="padding: 10px; text-align: left;">Service</th>
      <th style="padding: 10px; text-align: right;">Price</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #ddd;">Valuation</td>
      <td style="padding: 10px; text-align: right; border-bottom: 1px solid #ddd;">50 EUR</td>
    </tr>
    <tr>
      <td style="padding: 10px; border-bottom: 1px solid #ddd;">Legal assistance</td>
      <td style="padding: 10px; text-align: right; border-bottom: 1px solid #ddd;">150 EUR</td>
    </tr>
  </tbody>
</table>
```

### Example 4: Complete Marketing Campaign
```html
<div style="text-align: center;">
  <h1 style="color: #007bff;">🎉 Special Offer!</h1>
  <h2 style="color: #666;">This month only</h2>
</div>

<div style="background-color: #fff3cd; padding: 20px; border-left: 4px solid #ffc107; margin: 20px 0;">
  <strong>💰 10% DISCOUNT</strong> on all apartments in the city center!
</div>

<h3>Featured Properties:</h3>

<div style="margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 8px;">
  <h4 style="margin-top: 0;">Apartment 1 - Bulevar</h4>
  <p>2-room, 55m², 3rd floor</p>
  <p style="font-size: 20px; color: #007bff; font-weight: bold;">75,000 EUR</p>
  <a href="https://example.com/property/1" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">View</a>
</div>

<div style="margin: 20px 0; padding: 15px; border: 1px solid #ddd; border-radius: 8px;">
  <h4 style="margin-top: 0;">Apartment 2 - Dorćol</h4>
  <p>3-room, 72m², 5th floor with elevator</p>
  <p style="font-size: 20px; color: #007bff; font-weight: bold;">98,000 EUR</p>
  <a href="https://example.com/property/2" style="display: inline-block; padding: 10px 20px; background-color: #007bff; color: white; text-decoration: none; border-radius: 5px;">View</a>
</div>

<hr>

<p style="text-align: center; color: #999; font-size: 12px;">
  The offer is valid until the end of the month. Contact us for more information.
</p>
```

---

## 🔒 Security

The system **automatically sanitizes** HTML content:
- ✅ Removes dangerous tags (`<script>`, `<iframe>`, etc.)
- ✅ Filters XSS attacks
- ✅ Allows only safe URL schemes (`http`, `https`, `mailto`)
- ✅ Adds `target="_blank"` and `rel="noopener noreferrer"` to links

---

## 💡 Best Practices

### 1. Responsiveness
```html
<!-- Always set max-width on images -->
<img src="url" alt="description" style="max-width: 100%; height: auto;">
```

### 2. Colors
```html
<!-- Use hex or rgb colors -->
<p style="color: #007bff;">Blue text</p>
<p style="color: rgb(0, 123, 255);">RGB blue</p>
```

### 3. Links
```html
<!-- Always add href -->
<a href="https://example.com">Click here</a>
<!-- NOT just: <a>Click here</a> -->
```

### 4. Structure
```html
<!-- Well-structured content -->
<h1>Main Heading</h1>
<h2>Section 1</h2>
<p>Section content...</p>
<h2>Section 2</h2>
<p>Section content...</p>
```

---

## ⚠️ Limitations

**Not supported:**
- ❌ `<script>` tags (JavaScript)
- ❌ `<iframe>`, `<embed>`, `<object>`
- ❌ `<form>` elements
- ❌ `data:` URL scheme
- ❌ Inline event handlers (`onclick`, `onload`, etc.)

---

## 🧪 Testing

Before sending a newsletter:
1. Test the HTML in an [HTML Viewer](https://htmledit.squarefree.com/)
2. Check how it looks on mobile (responsive)
3. Send a test email to yourself first
4. Verify that all links work

---

## 📧 Example Admin Form

In the admin panel, the newsletter form looks like this:

```
Subject: [Monthly News - January 2026]

Content:
┌─────────────────────────────────────────┐
│ <h1>Welcome to January</h1>            │
│                                          │
│ <p>We are presenting <strong>5 new     │
│ properties</strong> in our offer.</p>   │
│                                          │
│ <a href="https://...">View all</a>      │
└─────────────────────────────────────────┘

[Send to Selected] / [Send to All Active]
```

---

**Note:** All HTML content is automatically processed and sanitized before sending. You do not need to worry about security!

---

**Date:** January 2026  
**Version:** 2.0  
**Backend:** NestJS + Nodemailer + sanitize-html
