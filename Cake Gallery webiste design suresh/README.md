# Cake Gallery

A responsive multi-page bakery storefront made with HTML5, CSS3, and vanilla JavaScript. It uses the supplied Cake Gallery logo and a demo INR catalogue.

## Run the site
1. Open this folder in VS Code.
2. Open `index.html` in a browser, or install and run the VS Code Live Server extension.
3. Browse **Shop**, add a product, adjust its weight and flavour, and continue through the demo checkout.
4. Open `admin/index.html` for the local demo dashboard.

## Project structure
- Root HTML: home, about, shop, categories, product, custom cake, wholesale, gallery, contact, cart, checkout, login/register, wishlist, tracking, blog, and policy pages.
- `admin/`: dashboard, products, orders, customers, categories, inventory, wholesale, custom orders, settings, and reports.
- `css/`: shared design system, responsive rules, shop/product styles, dashboard styles, and animations.
- `js/products.js`: editable sample catalogue and INR prices.
- `js/storage.js`: guarded localStorage helper for demo data.
- `js/main.js`: navigation, product filtering, cart, wishlist, coupon, demo orders, gallery lightbox, and forms.
- `js/cart.js`, `wishlist.js`, `checkout.js`, `authentication.js`, `custom-cake.js`, `wholesale.js`, and `admin.js`: page-specific demo helpers.
- `assets/logo/logo.png`: original uploaded logo.

## Demo limits
Cart, wishlist, product settings, and sample order references stay in the current browser. The checkout does not process payments, account forms do not store passwords, and forms do not send data to the bakery. Admin data is not shared between devices. Connect a secure backend and official payment providers before accepting real orders. Update the business contact and policy placeholders before publishing.

Product photography is stored in assets/images. Google Fonts and the optional chart library require an internet connection. The logo itself is stored locally in the project.
