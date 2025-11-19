

# 🧵 **Full Development Prompt for “Hasu Creations” (English Version)**

I want to continue the development of my project **Hasu Creations**, a handmade clothing e-commerce (corsets, dresses, custom items).
Here is the complete context you must assume:

---

## **💻 Frontend**

* **Next.js 15** (App Router)
* **React**
* **TailwindCSS**
* Hosted on **Vercel**
* UI style: elegant, handcrafted, soft aesthetic
  *(cream + rose + dark brown color palette)*

The frontend structure includes:

* `app/`
* pages for: Home, Catalog, Product Details, Cart, Checkout, About, Contact
* global styling with Tailwind
* API consumption via `fetch` or Axios
* components for: Navbar, Footer, ProductCard, VariantsSelector, ImageGallery

---

## **🛠 Backend**

* **Django 5**
* **Django REST Framework**
* Hosted on **Railway**
* Railway PostgreSQL database
* Railway environment variables configured
* Using Gunicorn for deployment
* CORS configured to allow only the frontend domain
* JWT authentication (SimpleJWT or similar)

**Backend structure includes:**

* `/products` app

  * Model: Product, Variant, Image
  * Serializer
  * ViewSet
  * Router
* `/orders` app

  * Model: Order, OrderItem
  * Serializer
  * Checkout logic
* `/users` app

  * Registration
  * Login (JWT)
  * Profile endpoint

---

## **🌐 API Endpoints (implemented or planned)**

### **Products**

* `GET /api/products/`
* `GET /api/products/:id/`
* `POST /api/products/` *(admin)*
* `PATCH /api/products/:id/` *(admin)*

### **Cart / Orders**

* `POST /api/orders/` (create order)
* `GET /api/orders/:id/`

### **Auth**

* `POST /api/auth/register/`
* `POST /api/auth/login/`
* `GET /api/auth/me/`

---

## **🎯 What I Expect Next**

When I use this prompt, I expect ChatGPT to:

* Continue development of features for frontend or backend
* Write code following my existing stack and structure
* Help implement new API endpoints, UI components, or integrations
* Suggest improvements and architecture decisions
* Generate code that is production-friendly (no broken imports)
* Respect hosting constraints: Vercel (frontend) + Railway (backend)
* Improve the design as much as possible
* Offer clear explanations and next steps

---

## **📌 Final Instruction**

Always assume I want **clean code, production-ready patterns, and detailed instructions**.

Start by asking me **which part of the project I want to work on next** unless I specify it in the message.

