AURA STORE: setup guide

FOLDER
  index.html, products.html, login.html, signup.html, cart.html, profile.html, admin.html
  css/style.css
  js/config.js   (API URL, Web3Forms key, social links)
  js/app.js      (shared logic), js/fx.js (particles), js/admin.js (admin panel), js/style.js (style quiz + recommendations)
  style.html     (style questionnaire shown after sign-up)
  images/        (model photos: model-1.jpg, model-2.jpg, model-3.jpg)
  backend/Code.gs (Google Apps Script)

GOOGLE SHEET TABLES (created automatically)
  Users    customer accounts (role = member)
  Admins   administrator accounts (separate table)
  Products product catalogue (managed from the admin panel)
  Orders   all orders with status
  Carts    saved shopping carts
  StyleProfiles  each customer's style questionnaire answers (used for recommendations)

SETUP
1. Open your Google Sheet > Extensions > Apps Script. Replace the code with backend/Code.gs.
2. At the top of Code.gs set ADMIN_EMAIL, ADMIN_NAME and ADMIN_PASSWORD (8+ characters).
3. Choose the function "setupAdmin" in the toolbar and click Run. Allow the permissions.
   This creates the Admins row. If the same email was previously registered as a member, that member row is removed.
4. Set ADMIN_PASSWORD back to 'CHANGE_ME_NOW' and save.
5. Deploy > Manage deployments > pencil > Version: New version > Deploy.
6. Open the Web app URL once in the browser. It should show {"ok":true,"msg":"AURA API is running",...}
7. Put that URL in js/config.js (API). Add your Web3Forms key and social links.
8. Serve the folder from a web server (Vercel, Netlify, VS Code Live Server).
9. Sign in with the admin email and password on the normal login page. You are sent to the admin panel.

MODEL PHOTOS
  Put model-1.jpg, model-2.jpg, model-3.jpg in images/ (portrait, about 900 x 1300 px), or upload a photo per product in Admin > Products.

ADMIN PANEL
  Dashboard: revenue over time (7 / 30 / 90 days, 12 months), orders by status, best-selling products
  Orders:    accept, reject, mark as shipped or delivered (the customer is emailed)
  Products:  create, edit, delete, upload photos, set category and visibility

STYLE QUESTIONNAIRE AND RECOMMENDATIONS
  After sign-up, a new customer is asked 8 optional questions: who they shop for, build, size, fit, styles,
  colour palette, occasions and budget. Answers are saved in the StyleProfiles sheet and used to rank products
  ("Picked for you" on the home and profile pages, "Recommended for you" sort in the shop, with a match % and the reasons).
  Customers can edit the answers (profile > Edit style profile) or delete them (profile > Delete style data).
  Recommendations work best when each product has its tags set in Admin > Products: gender, fit, colour palette and style tags.
  Build only influences which fits are suggested; no product is ever hidden because of it.

TROUBLESHOOTING
  "TypeError: Cannot read properties of undefined (reading 'length')" in Apps Script:
    You ran a helper function from the toolbar. In the function drop-down choose "setupAdmin" (or "setup") and click Run.
    Only setup, setupAdmin and addAdmin are meant to be run by hand; the other functions end with an underscore and are hidden.

  Navigation bar, products or footer missing (blank page):
    Browsers keep saved data (login, cart) per site, and every file opened from your computer (file://) shares the same storage,
    including data left by older versions. The site now ignores damaged or outdated saved data automatically.
    If you still see a blank page: press F12, open the Console tab, type  localStorage.clear()  and press Enter, then reload.
    Hosting the site (Vercel, Netlify) or using VS Code Live Server gives it its own storage and avoids this.


=====================================================================
WHAT'S NEW (version 2026-12-05-google)
=====================================================================
Customers:  product page with size picker + reviews + similar items, wishlist (heart),
            coupons at checkout, order timeline + tracking number, printable invoice,
            forgot-password (8-digit code by email), optional online payment (Razorpay test mode).
Admin:      Coupons, Customers and Reviews tabs; tracking number, "Mark paid" and invoice on every
            order; CSV export of orders and customers; product description field.

HOW TO UPDATE (in this order)
1. Replace your project files with this folder, but KEEP your own js/config.js.
2. Apps Script: paste backend/Code.gs, save, then Deploy > Manage deployments > pencil >
   Version: New version > Deploy. (Running a function in the editor is NOT enough.)
3. Open your web-app link in a browser. It must show  "version":"2026-12-05-google".
4. Run addSampleProducts once (fills the sizes/occasions of the sample products if they are blank).
   The new sheets (Coupons, Reviews, Wishlist, Resets) and the new order columns are created automatically.
   A WELCOME10 coupon (10% off) is created so you can test coupons straight away.
5. Everybody signs in once again after the update (old admin sessions are rejected on purpose).

ONLINE PAYMENT (optional - the shop works without it, customers then pay on delivery)
1. Create a free Razorpay account and copy the TEST key id and key secret.
2. In Code.gs put them in RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET (top of the file).
3. Run the function setupPayments once. Then set RAZORPAY_KEY_SECRET back to 'CHANGE_ME_NOW' and save.
   (The keys are now stored in Script Properties; the website never sees the secret.)
4. Deploy a new version again. "Pay online now" appears at checkout.
Note: Razorpay charges in PAY_CURRENCY (INR by default). Prices on the site are plain numbers,
so the amount charged is the same number in that currency.


PAY BY UPI (no payment gateway needed)
1. In Code.gs set UPI_ID to your own UPI ID (for example aura@okhdfcbank) and UPI_NAME to your shop name.
2. Deploy a new version. "Pay by UPI" now appears at checkout.
3. The customer pays your UPI ID (on a phone the "Open my UPI app" button fills in the amount) and then enters the
   transaction ID (UTR) from their UPI app. The same transaction ID cannot be used on two orders.
4. In the admin panel, Orders: the order shows "UPI: check reference ...". Check your bank/UPI app, then click
   "Confirm payment". Only the admin can mark an order as paid.
If UPI_ID is left as yourname@upi the option stays hidden. Pay on delivery is always available.


SIGN IN / SIGN UP WITH GOOGLE (optional - the button only appears once this is set up)
1. Open https://console.cloud.google.com and create a project (any name).
2. APIs & Services > OAuth consent screen: choose "External", enter the app name (AURA) and your email, save.
   While the status is "Testing", only the test users you add can sign in. Press "Publish app" so everyone can
   (basic email and name sign-in needs no Google review).
3. APIs & Services > Credentials > Create credentials > OAuth client ID > Application type: "Web application".
4. Under "Authorized JavaScript origins" add EVERY address where the site runs, exactly as in the browser bar,
   for example  http://localhost:8000  and  https://your-shop.vercel.app  (no trailing slash, no page name).
   Leave "Authorized redirect URIs" empty. Changes can take a few minutes to apply.
5. Copy the Client ID (it ends with .apps.googleusercontent.com) into GOOGLE_CLIENT_ID near the top of Code.gs.
6. Save, then Deploy > Manage deployments > pencil > Version: New version > Deploy.
7. Open the site from http://localhost... or your hosted address. Google sign-in does NOT work when a page is
   opened straight from the folder (file:///...). On localhost you will see a short developer note until step 5 is done;
   visitors on your real website see nothing until then.
How it behaves: Google proves the person owns the email, and the server double-checks the token with Google.
If a customer account with that email already exists, Google signs into that same account (orders, address and
bag stay). Admin accounts can never sign in with Google. A Google customer can still choose a password later with
"Forgot your password?".
