"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import { Container } from "@/components/ui/Container";
import { H1, P } from "@/components/ui/Typography";
import { Button } from "@/components/ui/Button";
import { Star, Truck, ShieldCheck, ArrowLeft, Heart } from "lucide-react";
import Link from "next/link";
import { productService, Product } from "@/lib/services/products";
import { reviewService, Review } from "@/lib/services/reviews";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { Input } from "@/components/ui/Input";
import { cn } from "@/lib/utils";
import { toast } from "sonner";
import ProductSchema from "@/components/seo/ProductSchema";
import Head from "next/head";

export default function ProductPage() {
  const params = useParams();
  const slug = params.slug as string;
  const { user } = useAuth();
  const { addItem } = useCart();
  const { isInWishlist, addItem: addToWishlist, removeItem: removeFromWishlist, items: wishlistItems } = useWishlist();

  const [product, setProduct] = useState<Product | null>(null);
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  
  // Variant selection
  const [selectedVariant, setSelectedVariant] = useState<number | null>(null);
  const [quantity, setQuantity] = useState(1);

  // Review form state
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");
  const [submittingReview, setSubmittingReview] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const productData = await productService.getProductBySlug(slug);
        setProduct(productData);
        
        // Auto-select first variant if available
        if (productData.variants && productData.variants.length > 0) {
          setSelectedVariant(productData.variants[0].id);
        }
        
        // Fetch reviews for this product
        const reviewsData = await reviewService.getReviews(productData.id);
        setReviews(reviewsData);
      } catch (err) {
        setError("Errore nel caricamento del prodotto");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [slug]);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!product || !user) return;

    try {
      setSubmittingReview(true);
      const newReview = await reviewService.createReview({
        product: product.id,
        rating: reviewRating,
        comment: reviewComment,
      });
      setReviews([newReview, ...reviews]);
      setReviewComment("");
      setReviewRating(5);
      setShowReviewForm(false);
      toast.success("Recensione pubblicata con successo!");
    } catch (err) {
      console.error("Errore nell'invio della recensione:", err);
      toast.error("Errore durante l'invio della recensione");
    } finally {
      setSubmittingReview(false);
    }
  };
  
  const handleAddToCart = async () => {
    if (!selectedVariant || !product) {
      toast.error("Seleziona una variante");
      return;
    }
    
    const variant = product.variants?.find(v => v.id === selectedVariant);
    if (!variant) return;
    
    try {
      await addItem(selectedVariant, quantity, variant.stock_quantity);
      toast.success(`${product.name} aggiunto al carrello!`);
    } catch (error) {
      console.error("Error adding to cart:", error);
      if (error instanceof Error) {
        toast.error(error.message);
      } else {
        toast.error("Errore durante l'aggiunta al carrello");
      }
    }
  };
  
  const handleWishlistToggle = async () => {
    if (!user || !product) {
      window.location.href = '/login';
      return;
    }
    
    if (isInWishlist(product.id)) {
      const item = wishlistItems.find(i => i.product === product.id);
      if (item) {
        await removeFromWishlist(item.id);
        toast.info("Rimosso dalla wishlist");
      }
    } else {
      await addToWishlist(product.id);
      toast.success("Aggiunto alla wishlist!");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12 flex items-center justify-center">
        <P>Caricamento...</P>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-background pt-24 pb-12">
        <Container>
          <div className="text-center">
            <P className="text-destructive">{error || "Prodotto non trovato"}</P>
            <Button asChild className="mt-4">
              <Link href="/products">Torna al catalogo</Link>
            </Button>
          </div>
        </Container>
      </div>
    );
  }

  return (
    <>
      {product && <ProductSchema product={product} />}
      <div className="min-h-screen bg-background pt-24 pb-12">
      <Container>
        <Link href="/products" className="inline-flex items-center text-muted-foreground hover:text-primary mb-8 transition-colors">
          <ArrowLeft className="w-4 h-4 mr-2" /> Torna al catalogo
        </Link>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Image */}
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="relative aspect-[3/4] overflow-hidden rounded-lg bg-muted"
            >
              <Image
                src="/placeholder.jpg"
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </div>

          {/* Product Info */}
          <div className="space-y-8">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <H1 className="mb-2">{product.name}</H1>
                <div className="flex items-center gap-4 mb-2">
                  <p className="text-2xl font-bold text-foreground">€{product.base_price}</p>
                  {product.average_rating !== undefined && product.average_rating > 0 && (
                    <div className="flex items-center gap-1">
                      <div className="flex">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`w-4 h-4 ${
                              i < Math.floor(product.average_rating || 0)
                                ? "fill-yellow-400 text-yellow-400"
                                : "text-gray-300"
                            }`}
                          />
                        ))}
                      </div>
                      <span className="text-sm text-muted-foreground">
                        ({product.review_count || 0})
                      </span>
                    </div>
                  )}
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={handleWishlistToggle}
                className={cn(
                  "ml-4",
                  isInWishlist(product.id) && "text-red-500 hover:text-red-600"
                )}
              >
                <Heart className={cn("w-6 h-6", isInWishlist(product.id) && "fill-current")} />
              </Button>
            </div>

            <div className="prose prose-stone dark:prose-invert">
              <p>{product.description}</p>
              {product.materials && (
                <div className="mt-4">
                  <strong>Materiali:</strong> {product.materials}
                </div>
              )}
              {product.care_instructions && (
                <div className="mt-2">
                  <strong>Cura:</strong> {product.care_instructions}
                </div>
              )}
            </div>

            {/* Variant Selection */}
            {product.variants && product.variants.length > 0 && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium mb-2">Seleziona Taglia e Colore</label>
                  <div className="grid grid-cols-2 gap-2">
                    {product.variants.map((variant) => (
                      <button
                        key={variant.id}
                        onClick={() => setSelectedVariant(variant.id)}
                        className={cn(
                          "p-3 border rounded-md text-sm transition-colors",
                          selectedVariant === variant.id
                            ? "border-primary bg-primary/10 font-medium"
                            : "border-border hover:border-primary/50",
                          !variant.is_available && "opacity-50 cursor-not-allowed"
                        )}
                        disabled={!variant.is_available}
                      >
                        {variant.size} - {variant.color}
                        <span className="block text-xs text-muted-foreground mt-1">
                          {variant.is_available ? `Stock: ${variant.stock_quantity}` : "Esaurito"}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium mb-2">Quantità</label>
                  <Input
                    type="number"
                    min={1}
                    max={10}
                    value={quantity}
                    onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                    className="w-24"
                  />
                </div>
              </div>
            )}

            <div className="pt-6 border-t">
              <Button 
                size="lg" 
                className="w-full md:w-auto min-w-[200px]"
                onClick={handleAddToCart}
                disabled={!selectedVariant}
              >
                Aggiungi al Carrello
              </Button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-8">
              <div className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-lg">
                <Star className="w-6 h-6 text-accent mb-2" />
                <span className="text-sm font-medium">Fatto a Mano</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-lg">
                <Truck className="w-6 h-6 text-accent mb-2" />
                <span className="text-sm font-medium">Spedizione Veloce</span>
              </div>
              <div className="flex flex-col items-center text-center p-4 bg-muted/30 rounded-lg">
                <ShieldCheck className="w-6 h-6 text-accent mb-2" />
                <span className="text-sm font-medium">Pagamenti Sicuri</span>
              </div>
            </div>
          </div>
        </div>

        {/* Reviews Section */}
        <div className="mt-16 border-t pt-16">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-serif font-bold">Recensioni ({reviews.length})</h2>
            {user && (
              <Button onClick={() => setShowReviewForm(!showReviewForm)}>
                {showReviewForm ? "Annulla" : "Scrivi una recensione"}
              </Button>
            )}
          </div>

          {/* Review Form */}
          {showReviewForm && user && (
            <form onSubmit={handleSubmitReview} className="mb-8 p-6 bg-card rounded-lg border">
              <div className="mb-4">
                <label className="block text-sm font-medium mb-2">Valutazione</label>
                <div className="flex gap-2">
                  {[1, 2, 3, 4, 5].map((rating) => (
                    <button
                      key={rating}
                      type="button"
                      onClick={() => setReviewRating(rating)}
                      className="text-2xl"
                    >
                      <Star
                        className={`w-6 h-6 ${
                          rating <= reviewRating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
                </div>
              </div>
              <div className="mb-4">
                <label htmlFor="comment" className="block text-sm font-medium mb-2">
                  Commento
                </label>
                <textarea
                  id="comment"
                  value={reviewComment}
                  onChange={(e) => setReviewComment(e.target.value)}
                  className="w-full min-h-[100px] p-3 rounded-md border border-input bg-background"
                  required
                />
              </div>
              <Button type="submit" disabled={submittingReview}>
                {submittingReview ? "Invio..." : "Invia Recensione"}
              </Button>
            </form>
          )}

          {/* Reviews List */}
          <div className="space-y-6">
            {reviews.map((review) => (
              <div key={review.id} className="p-6 bg-card rounded-lg border">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex gap-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${
                          i < review.rating ? "fill-yellow-400 text-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-sm text-muted-foreground">
                    {new Date(review.created_at).toLocaleDateString("it-IT")}
                  </span>
                </div>
                <p className="text-foreground">{review.comment}</p>
                {review.is_verified_purchase && (
                  <span className="inline-block mt-2 text-xs text-green-600 bg-green-50 dark:bg-green-900/20 px-2 py-1 rounded">
                    Acquisto verificato
                  </span>
                )}
              </div>
            ))}
            {reviews.length === 0 && (
              <P className="text-center text-muted-foreground">Nessuna recensione ancora.</P>
            )}
          </div>
        </div>
      </Container>
    </div>
    </>
  );
}
