```mermaid
erDiagram
    USER ||--o{ ORDER : "places"
    USER ||--o{ REVIEW : "writes"
    USER ||--o{ ADDRESS : "has"
    USER ||--o{ WISHLIST_ITEM : "saves"
    
    CATEGORY ||--o{ PRODUCT : "contains"
    
    PRODUCT ||--o{ PRODUCT_IMAGE : "has"
    PRODUCT ||--o{ VARIANT : "has"
    PRODUCT ||--o{ REVIEW : "receives"
    PRODUCT ||--o{ WISHLIST_ITEM : "featured_in"
    
    ORDER ||--o{ ORDER_ITEM : "contains"
    ORDER ||--|| ADDRESS : "ships_to"
    ORDER ||--o| COUPON : "uses"
    
    ORDER_ITEM }o--|| VARIANT : "references"
    
    VARIANT ||--o{ CART_ITEM : "added_to"
    
    CART ||--o{ CART_ITEM : "contains"
    USER ||--o| CART : "owns"
    
    USER {
        int id PK
        string email UK
        string password
        string first_name
        string last_name
        string phone
        datetime created_at
        datetime updated_at
        boolean is_active
        boolean is_staff
    }
    
    CATEGORY {
        int id PK
        string name UK
        string slug UK
        text description
        string image
        int parent_id FK
        int order
        boolean is_active
        string meta_title
        text meta_description
    }
    
    PRODUCT {
        int id PK
        string name
        string slug UK
        text description
        text materials
        text care_instructions
        decimal base_price
        int category_id FK
        boolean is_featured
        boolean is_active
        datetime created_at
        datetime updated_at
        int views_count
        string meta_title
        text meta_description
        string meta_keywords
    }
    
    PRODUCT_IMAGE {
        int id PK
        int product_id FK
        string image_url
        string alt_text
        int order
        boolean is_primary
    }
    
    VARIANT {
        int id PK
        int product_id FK
        string size
        string color
        string color_hex
        int stock_quantity
        decimal price_adjustment
        string sku UK
        boolean is_available
    }
    
    REVIEW {
        int id PK
        int user_id FK
        int product_id FK
        int rating
        text comment
        datetime created_at
        datetime edited_at
        boolean is_verified_purchase
    }
    
    CART {
        int id PK
        int user_id FK
        datetime created_at
        datetime updated_at
    }
    
    CART_ITEM {
        int id PK
        int cart_id FK
        int variant_id FK
        int quantity
        datetime added_at
    }
    
    ORDER {
        int id PK
        string order_number UK
        int user_id FK
        int shipping_address_id FK
        decimal subtotal
        decimal shipping_cost
        decimal tax
        decimal discount
        decimal total
        string status
        string payment_status
        string payment_method
        string stripe_payment_id
        int coupon_id FK
        text notes
        datetime created_at
        datetime updated_at
    }
    
    ORDER_ITEM {
        int id PK
        int order_id FK
        int variant_id FK
        int quantity
        decimal unit_price
        decimal total_price
    }
    
    ADDRESS {
        int id PK
        int user_id FK
        string first_name
        string last_name
        string phone
        string street_address
        string city
        string state_province
        string postal_code
        string country
        boolean is_default
        string address_type
    }
    
    COUPON {
        int id PK
        string code UK
        string discount_type
        decimal discount_value
        decimal min_purchase
        datetime valid_from
        datetime valid_until
        int usage_limit
        int times_used
        boolean is_active
    }
    
    WISHLIST_ITEM {
        int id PK
        int user_id FK
        int product_id FK
        datetime added_at
    }
```