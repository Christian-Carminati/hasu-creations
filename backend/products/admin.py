from django.contrib import admin
from .models import Category, Product, ProductImage, Variant

class ProductImageInline(admin.TabularInline):
    model = ProductImage
    extra = 1
    fields = ('image_url', 'alt_text', 'order', 'is_primary')

class VariantInline(admin.TabularInline):
    model = Variant
    extra = 1
    fields = ('size', 'color', 'color_hex', 'stock_quantity', 'price_adjustment', 'sku', 'is_available')

@admin.register(Category)
class CategoryAdmin(admin.ModelAdmin):
    list_display = ('name', 'slug', 'parent', 'order', 'is_active')
    list_filter = ('is_active', 'parent')
    search_fields = ('name', 'slug', 'description')
    prepopulated_fields = {'slug': ('name',)}
    ordering = ('order', 'name')

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'category', 'base_price', 'is_featured', 'is_active', 'views_count', 'created_at')
    list_filter = ('is_featured', 'is_active', 'category', 'created_at')
    search_fields = ('name', 'slug', 'description')
    prepopulated_fields = {'slug': ('name',)}
    readonly_fields = ('created_at', 'updated_at', 'views_count')
    inlines = [ProductImageInline, VariantInline]
    
    fieldsets = (
        ('Basic Info', {
            'fields': ('name', 'slug', 'category', 'base_price')
        }),
        ('Details', {
            'fields': ('description', 'materials', 'care_instructions')
        }),
        ('Status', {
            'fields': ('is_featured', 'is_active', 'views_count')
        }),
        ('SEO', {
            'fields': ('meta_title', 'meta_description', 'meta_keywords'),
            'classes': ('collapse',)
        }),
        ('Timestamps', {
            'fields': ('created_at', 'updated_at'),
            'classes': ('collapse',)
        }),
    )

@admin.register(ProductImage)
class ProductImageAdmin(admin.ModelAdmin):
    list_display = ('product', 'order', 'is_primary', 'alt_text')
    list_filter = ('is_primary', 'product')
    search_fields = ('product__name', 'alt_text')

@admin.register(Variant)
class VariantAdmin(admin.ModelAdmin):
    list_display = ('product', 'size', 'color', 'stock_quantity', 'price_adjustment', 'sku', 'is_available')
    list_filter = ('is_available', 'size', 'color', 'product')
    search_fields = ('product__name', 'sku', 'color')
    readonly_fields = ('sku',)
