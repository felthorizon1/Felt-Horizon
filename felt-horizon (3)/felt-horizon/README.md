# Felt Horizon Website — Quick Guide

Your site is now **six pages** sharing one design, with a cart-to-inquiry flow (no payment, no checkout):

- `index.html` — Home
- `products.html` — Shop: all products (Rugs, Mats & Coasters, Decor, Pet Products, Flowers, Custom Orders), each with an **Add to Cart** button
- `cart.html` — Cart: shows everything added, lets buyers adjust quantities or remove items, then sends it all to the contact form in one go
- `about.html` — About Us
- `order.html` — How to Order
- `contact.html` — Contact form (auto-fills with cart contents when a buyer arrives from the cart)

Plus two shared files every page uses:
- `styles.css` — all the design/colors/layout, in one place
- `script.js` — mobile menu, scroll animations, the cart system, and the contact form logic

**Keep all of these files together in the same folder** (along with the `images` folder) — pages link to each other by filename and the cart relies on `script.js`, so if you separate them, things will break.

## How the cart works (important: it's not e-commerce)
There's no price shown anywhere and no payment step. A visitor clicks **Add to Cart** on products they want (defaults to a quantity of 500, matching your MOQ), reviews/edits quantities on the Cart page, then clicks **Send Inquiry for These Items** — this takes them to the Contact page with the message field already listing everything they picked. Once they submit, it's a normal inquiry email to felthorizon1@gmail.com, and their cart clears automatically.

The cart is stored in the visitor's own browser (not on a server), so it's just there to help them build up a list before contacting you — nothing is saved on your end until they actually submit the form.

## 1. Adding your real photos
Open any of the `.html` files in a text editor. Placeholders look like this:

```html
<div class="ph" style="background:#3F5A48;"><span class="ph-label">Photo</span></div>
```

Replace it with a real image tag, for example:

```html
<img src="images/round-rug.jpg" alt="Round Felt Ball Rug">
```

Put photo files in the `images` folder. Send them to me and I'll drop them in for you.

## 2. The contact form
The form on `contact.html` sends straight to **felthorizon1@gmail.com** using a free service called FormSubmit — no account needed. The very first submission triggers a one-time confirmation email; click the link inside it to activate. After that, every submission arrives automatically.

## 3. Publishing the site
This is a folder of static files, so you have easy free hosting options:
- **Netlify Drop** (netlify.com/drop) — drag the whole `felt-horizon` folder in, get a live link instantly. This is what you're already using at felthorizon.netlify.app.
- **GitHub Pages** — free hosting tied to a GitHub repo.
- Buy a domain later (e.g. feltohorizon.com) and point it at your Netlify site — no rebuild needed.

To update your live site after making changes, just drag the updated folder into Netlify Drop again (or into your existing Netlify site's deploy area).

## 4. Editing text
All the text (headlines, product names, page copy) is plain English inside each `.html` file — find the words and change them directly, no coding knowledge needed beyond typing.
