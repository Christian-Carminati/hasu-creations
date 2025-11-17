# Hasu Creations -- Analisi delle Specifiche del Problema

## 1. Introduzione

Hasu Creations è un e-commerce dedicato alla vendita di vestiti fatti a
mano. L'obiettivo è creare una piattaforma moderna, veloce, responsive e
altamente personalizzabile utilizzando tecnologie moderne come
**Next.js**, **React**, **TailwindCSS** e un backend basato su
**Django + Django REST Framework**.

Questo documento raccoglie le specifiche funzionali, tecniche e
progettuali per guidare lo sviluppo.

------------------------------------------------------------------------

## 2. Obiettivi del Progetto

-   Creare un e-commerce performante e scalabile.
-   Promuovere prodotti artigianali tramite un design elegante e
    naturale.
-   Offrire un'esperienza utente semplice e fluida, soprattutto da
    mobile.
-   Fornire un pannello admin per la gestione del negozio.
-   Supportare pagamenti online sicuri tramite Stripe.

------------------------------------------------------------------------

## 3. Requisiti Funzionali

### 3.1. Homepage

-   Hero section con immagini ad alta qualità.
-   Mission del brand ("Handmade • Sustainable • Unique").
-   Prodotti in evidenza / best seller.
-   Sezione nuovi arrivi.
-   Footer con link utili, contatti, social.

### 3.2. Catalogo Prodotti

-   Lista di prodotti con foto, prezzi, taglie.
-   Filtri: categoria, materiali, taglie, colori, prezzo.
-   Ordinamento: prezzo crescente/decrescente, popolarità, novità.
-   Sistema di pagination

### 3.3. Pagina Prodotto

-   Galleria immagini.
-   [Specifica prodotto](product.md).
-   Prezzo, disponibilità, quantità.
-   Recensioni + rating in stelle.
-   Pulsante "Aggiungi al carrello".
-   Prodotti correlati.

### 3.4. Carrello e Checkout

-   Carrello persistente lato client.
-   Checkout in 1 o 2 step.
-   Inserimento dati spedizione.
-   Integrazione con Stripe (carta di credito).
-   Email di conferma ordine.

### 3.5. Area Utente (Autenticazione)

-   Login / registrazione / logout.
-   Google/Facebook login.
-   Recupero password.
-   Profilo personale:
    -   Dati personali
    -   Storico ordini
    -   Wishlist (facoltativa)
-   Gestione indirizzi di spedizione.

### 3.6. Dashboard Admin

-   Gestione prodotti (CRUD).
-   Gestione varianti (taglie, colori).
-   Gestione ordini e stato (in preparazione, spedito...).
-   Gestione inventario (stock).
-   Gestione categorie e tag.
-   Gestione sconti/coupon.
-   Gestione utenti (CRUD).

------------------------------------------------------------------------

## 4. Requisiti Non Funzionali

### 4.1. Prestazioni

-   Rendering SSR/ISR tramite Next.js.
-   Ottimizzazione automatica immagini.
-   Lazy loading dove possibile.

### 4.2. Sicurezza

-   JWT o sessioni sicure per autenticazione.
-   Connessione HTTPS.
-   Stripe per pagamenti sicuri.

### 4.3. Scalabilità

-   Backend Django scalabile su Railway/Render.

### 4.4. Usabilità

-   Design mobile-first.
-   Layout semplice ed elegante.
-   Palette colori coerente con il brand.

------------------------------------------------------------------------

## 5. Stack Tecnologico

### 5.1. Frontend

-   **Next.js** (React Framework)
-   **TailwindCSS**
-   **Shadcn/ui**
-   **Zustand** o **Redux Toolkit** per lo stato globale
-   **React Query/SWR** per caching API
-   **Next/Image**

### 5.2. Backend

-   **Django**
-   **Django REST Framework**
-   **Django-allauth** per autenticazione
-   
-   Autenticazione JWT o session-based

### 5.3. Database

-   **PostgreSQL** (Railway o Render)

### 5.4. Servizi esterni

-   Stripe (pagamenti)
-   Cloudinary / Supabase (storage immagini)
-   SendGrid / Mailgun (email)

------------------------------------------------------------------------

## 6. Hosting

### 6.1. Frontend

-   **Vercel** (consigliato)
-   Supporto nativo Next.js
-   Possibilità di hostare più progetti

### 6.2. Backend

-   Railway (consigliato)
-   Render (alternativa)
-   Fly.io (per progetti più avanzati)

------------------------------------------------------------------------

## 7. Palette Colori -- Hasu Creations

  Nome           Colore   Hex         Utilizzo
  -------------- -------- ----------- ----------------------
  Sakura Pink    🌸       `#F6DCE9`   Sfondo sezioni soft
  Loto Pink      ⭐       `#E85C8B`   Pulsanti primari
  Deep Plum      🟣       `#4A2744`   Titoli e testo forte
  Natural Sand   🏜️       `#F2E9D8`   Background neutro
  Ink Black      ⚫       `#1A1A1A`   Testo principale
  Leaf Green     🌿       `#88A36E`   Accenti naturali

------------------------------------------------------------------------

## 8. Architettura del Sistema

    Docker

    Next.js (Frontend)
       | --> API Calls
    Django REST Framework (Backend)
       |
       | --> PostgreSQL (DB)
       | --> Stripe (Pagamenti)
       | --> Cloudinary / Supabase (Media)

------------------------------------------------------------------------

## 9. Roadmap di Sviluppo

### Fase 1 --- Setup

-   Repo GitHub frontend e backend
-   Configurazione Next.js e TailwindCSS
-   Configurazione Django + DRF + Postgres

### Fase 2 --- Backend API

-   Modelli: Product, Category, Variant, Order, Cart, User
-   Endpoint CRUD + autenticazione
-   Admin panel

### Fase 3 --- Frontend

-   Layout + componenti Shadcn
-   Pagina homepage → catalogo → prodotto → carrello → checkout
-   Stato globale (Zustand/Redux)

### Fase 4 --- Integrazioni

-   Stripe
-   Email
-   Upload immagini

### Fase 5 --- Deploy

-   Vercel (Next.js)
-   Railway (Django + Postgres)

------------------------------------------------------------------------

## 10. Conclusione

Questo documento fornisce una base completa per sviluppare Hasu
Creations come e-commerce moderno e scalabile. Può essere espanso,
modificato o specializzato per esigenze future.
