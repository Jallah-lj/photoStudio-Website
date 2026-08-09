'use client';

import React, { useState } from 'react';
import { notFound, useParams, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import {
  Heart,
  ShoppingBag,
  ShieldCheck,
  Truck,
  RotateCcw,
  Sparkles,
  Camera,
  Star,
  CheckCircle2,
  ZoomIn,
  Eye,
  ArrowRight,
  Layers,
} from 'lucide-react';
import { PRODUCTS } from '@/data/products';
import { ProductSize, ProductMaterial, FrameOption, ProductReview } from '@/types';
import { useCart } from '@/context/CartContext';
import { useWishlist } from '@/context/WishlistContext';
import { useCurrency } from '@/context/CurrencyContext';

const WALL_COLORS = [
  { id: 'alabaster', name: 'Warm Alabaster', hex: '#F5F2EB' },
  { id: 'charcoal', name: 'Charcoal Slate', hex: '#222222' },
  { id: 'terracotta', name: 'Heritage Terracotta', hex: '#8B4F39' },
  { id: 'sage', name: 'Forest Pine', hex: '#2C4033' },
  { id: 'navy', name: 'Midnight Navy', hex: '#1B2430' },
];

export default function ProductDetailPage() {
  const params = useParams();
  const router = useRouter();
  const slug = params?.slug as string;

  const product = PRODUCTS.find((p) => p.slug === slug);

  const { addItem } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const { formatPrice } = useCurrency();

  const [selectedSize, setSelectedSize] = useState<ProductSize | null>(null);
  const [selectedMaterial, setSelectedMaterial] = useState<ProductMaterial | null>(null);
  const [selectedFrame, setSelectedFrame] = useState<FrameOption | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [activeImage, setActiveImage] = useState<string>('');
  const [selectedWallColor, setSelectedWallColor] = useState<string>('#F5F2EB');
  const [activeTab, setActiveTab] = useState<'story' | 'specs' | 'framing' | 'shipping'>('story');

  // Review modal state
  const [writeReviewOpen, setWriteReviewOpen] = useState(false);
  const [reviewerName, setReviewerName] = useState('');
  const [reviewerLocation, setReviewerLocation] = useState('');
  const [reviewerRating, setReviewerRating] = useState(5);
  const [reviewerComment, setReviewerComment] = useState('');
  const [reviewSubmitted, setReviewSubmitted] = useState(false);
  const [localReviews, setLocalReviews] = useState<ProductReview[]>([]);

  // Initialize selected options
  React.useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedMaterial(product.materials[0]);
      setSelectedFrame(product.frames[0]);
      setActiveImage(product.images.primary);
      setLocalReviews(product.reviews || []);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-40 pb-24 text-center px-4">
        <h1 className="font-serif text-3xl">Artwork Not Found</h1>
        <p className="text-xs text-[#A7A096] mt-2">This fine art print may have been archived or retired.</p>
        <Link href="/shop" className="mt-6 inline-block px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold">
          Return to Storefront
        </Link>
      </div>
    );
  }

  if (!selectedSize || !selectedMaterial || !selectedFrame) {
    return <div className="min-h-screen bg-[#0B0B0B]" />;
  }

  const currentUnitPrice =
    product.basePrice +
    selectedSize.priceModifier +
    selectedMaterial.priceModifier +
    selectedFrame.priceModifier;

  const isFavorited = isInWishlist(product.id);

  const handleAddToCart = () => {
    addItem(product, selectedSize, selectedMaterial, selectedFrame, quantity);
  };

  const handleInstantBuyNow = () => {
    addItem(product, selectedSize, selectedMaterial, selectedFrame, quantity);
    router.push('/checkout');
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewerName.trim() || !reviewerComment.trim()) return;
    const newRev: ProductReview = {
      id: `rev-${Date.now()}`,
      author: reviewerName,
      location: reviewerLocation || 'Verified Collector',
      rating: reviewerRating,
      date: 'Today',
      title: 'Remarkable archival depth',
      comment: reviewerComment,
      verifiedBuyer: true,
      sizePurchased: `${selectedSize.label} (${selectedFrame.name})`,
      helpfulCount: 1,
    };
    setLocalReviews([newRev, ...localReviews]);
    setReviewSubmitted(true);
    setTimeout(() => {
      setWriteReviewOpen(false);
      setReviewSubmitted(false);
      setReviewerName('');
      setReviewerLocation('');
      setReviewerComment('');
    }, 2000);
  };

  const allGalleryImages = [
    product.images.primary,
    product.images.roomMockup,
    product.images.detail,
    product.images.framing,
    ...(product.images.additional || []),
  ].filter(Boolean);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-[#0B0B0B] text-[#FAF9F6] pt-28 sm:pt-36 pb-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 text-xs text-[#A7A096] mb-8 uppercase tracking-widest font-mono">
          <Link href="/" className="hover:text-[#FAF9F6] transition-colors">Home</Link>
          <span>/</span>
          <Link href="/shop" className="hover:text-[#FAF9F6] transition-colors">Shop</Link>
          <span>/</span>
          <span className="text-[#C6A66B]">{product.title}</span>
        </div>

        {/* Top Product Section: Left Gallery, Right Configurator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Gallery & In-Room Wall Simulator */}
          <div className="lg:col-span-7 space-y-6">
            {/* Main Stage with selected wall background color! */}
            <div
              className="relative w-full aspect-[4/5] sm:aspect-square max-h-[640px] border border-white/15 overflow-hidden flex items-center justify-center p-8 transition-colors duration-500 shadow-2xl"
              style={{ backgroundColor: selectedWallColor }}
            >
              <div className="relative w-full h-full max-w-[85%] max-h-[85%] shadow-[0_25px_60px_rgba(0,0,0,0.65)] flex items-center justify-center">
                <Image
                  src={activeImage || product.images.primary}
                  alt={product.title}
                  fill
                  priority
                  className="object-contain"
                />
              </div>

              {/* Top Badge */}
              <div className="absolute top-4 left-4 z-10">
                <span className="bg-black/80 backdrop-blur-md px-3 py-1 text-[9px] uppercase tracking-widest text-[#C6A66B] border border-white/10 font-mono">
                  {product.edition}
                </span>
              </div>
            </div>

            {/* Wall Paint Color Simulator Switcher */}
            <div className="bg-[#141414] border border-white/10 p-4 rounded-sm flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
              <span className="text-[#A7A096] uppercase tracking-wider font-mono flex items-center gap-1.5">
                <Layers className="w-3.5 h-3.5 text-[#C6A66B]" />
                <span>Simulate Wall Paint:</span>
              </span>
              <div className="flex items-center gap-2">
                {WALL_COLORS.map((w) => (
                  <button
                    key={w.id}
                    onClick={() => setSelectedWallColor(w.hex)}
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-sm border transition-all ${
                      selectedWallColor === w.hex
                        ? 'border-[#C6A66B] bg-white/10 text-[#FAF9F6]'
                        : 'border-white/10 text-[#A7A096] hover:border-white/30'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-white/20"
                      style={{ backgroundColor: w.hex }}
                    />
                    <span className="text-[10px] hidden sm:inline">{w.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Thumbnails Row */}
            <div className="grid grid-cols-4 gap-3">
              {allGalleryImages.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(img)}
                  className={`relative aspect-square bg-black border transition-all ${
                    activeImage === img ? 'border-[#C6A66B]' : 'border-white/10 opacity-70 hover:opacity-100'
                  }`}
                >
                  <Image src={img} alt={`${product.title} view ${idx + 1}`} fill className="object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right Product Configurator & Purchasing Engine */}
          <div className="lg:col-span-5 space-y-8 flex flex-col justify-between">
            <div className="space-y-6">
              {/* Category, Rating & Title */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="uppercase tracking-[0.25em] text-[#C6A66B] font-mono">
                    {product.categoryLabel}
                  </span>
                  <div className="flex items-center gap-1 text-[#C6A66B]">
                    <Star className="w-3.5 h-3.5 fill-[#C6A66B]" />
                    <span className="font-semibold text-xs">{product.rating}</span>
                    <span className="text-[#A7A096] text-[11px]">({localReviews.length} reviews)</span>
                  </div>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl text-[#FAF9F6] font-normal leading-tight">
                  {product.title}
                </h1>
                <p className="text-xs text-[#A7A096] font-light leading-relaxed">
                  {product.subtitle}
                </p>
              </div>

              {/* Dynamic Price Display */}
              <div className="p-4 bg-[#141414] border border-white/10 flex items-baseline justify-between">
                <div>
                  <span className="font-serif text-3xl text-[#FAF9F6] font-semibold">
                    {formatPrice(currentUnitPrice * quantity)}
                  </span>
                  {quantity > 1 && (
                    <span className="text-xs text-[#A7A096] ml-2">
                      ({formatPrice(currentUnitPrice)} each)
                    </span>
                  )}
                </div>
                <span className="text-[11px] text-[#C6A66B] uppercase font-mono">
                  {product.inStock ? 'Ready for Framing' : 'Custom Archival Run'}
                </span>
              </div>

              {/* Size Selector */}
              <div className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <label className="uppercase tracking-wider text-[#FAF9F6] font-medium">
                    1. Print Dimensions
                  </label>
                  <span className="text-[#A7A096] text-[11px] font-mono">{selectedSize.dimensions}</span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {product.sizes.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setSelectedSize(s)}
                      className={`p-2.5 text-xs border text-center transition-all ${
                        selectedSize.id === s.id
                          ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6] font-semibold'
                          : 'border-white/10 text-[#A7A096] hover:border-white/30'
                      }`}
                    >
                      <p>{s.label}</p>
                      {s.priceModifier > 0 && (
                        <p className="text-[10px] text-[#C6A66B] mt-0.5">+{formatPrice(s.priceModifier)}</p>
                      )}
                    </button>
                  ))}
                </div>
              </div>

              {/* Material & Paper Selector */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#FAF9F6] font-medium block">
                  2. Archival Paper & Substrate
                </label>
                <div className="space-y-2">
                  {product.materials.map((m) => (
                    <button
                      key={m.id}
                      onClick={() => setSelectedMaterial(m)}
                      className={`w-full text-left p-3 border text-xs transition-all flex items-start justify-between gap-3 ${
                        selectedMaterial.id === m.id
                          ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                          : 'border-white/10 text-[#A7A096] hover:border-white/30'
                      }`}
                    >
                      <div>
                        <p className="font-semibold text-[#FAF9F6]">{m.name}</p>
                        <p className="text-[10px] text-[#A7A096] leading-snug mt-0.5">{m.description}</p>
                      </div>
                      <span className="text-[#C6A66B] shrink-0 font-medium">
                        {m.priceModifier > 0 ? `+${formatPrice(m.priceModifier)}` : 'Standard'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Hardwood Framing Selector */}
              <div className="space-y-2">
                <label className="text-xs uppercase tracking-wider text-[#FAF9F6] font-medium block">
                  3. Handcrafted Hardwood Frame & Glass
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {product.frames.map((f) => (
                    <button
                      key={f.id}
                      onClick={() => setSelectedFrame(f)}
                      className={`p-2.5 border text-left text-xs transition-all flex items-center gap-2 ${
                        selectedFrame.id === f.id
                          ? 'border-[#C6A66B] bg-[#C6A66B]/10 text-[#FAF9F6]'
                          : 'border-white/10 text-[#A7A096] hover:border-white/30'
                      }`}
                    >
                      <span
                        className="w-3.5 h-3.5 rounded-full border border-white/20 shrink-0 shadow-inner"
                        style={{ backgroundColor: f.colorHex }}
                      />
                      <div className="overflow-hidden flex-1">
                        <p className="truncate font-medium">{f.name}</p>
                        <p className="text-[10px] text-[#C6A66B]">
                          {f.priceModifier > 0 ? `+${formatPrice(f.priceModifier)}` : 'Included'}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center gap-4 pt-2">
                <span className="text-xs uppercase tracking-wider text-[#A7A096]">Quantity:</span>
                <div className="flex items-center border border-white/10 bg-[#141414]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-3 py-1 text-sm text-[#A7A096] hover:text-[#FAF9F6]"
                  >
                    -
                  </button>
                  <span className="px-3 text-xs font-mono text-[#FAF9F6]">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-3 py-1 text-sm text-[#A7A096] hover:text-[#FAF9F6]"
                  >
                    +
                  </button>
                </div>
              </div>
            </div>

            {/* Action Buttons: Add to Cart, Instant Buy Now, Wishlist */}
            <div className="space-y-3 pt-6 border-t border-white/10">
              <div className="flex gap-3">
                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-[#C6A66B] text-[#0B0B0B] text-xs uppercase tracking-[0.2em] font-semibold hover:bg-[#FAF9F6] transition-colors flex items-center justify-center gap-2 shadow-2xl"
                >
                  <ShoppingBag className="w-4 h-4" />
                  <span>Add to Collector Cart</span>
                </button>

                <button
                  onClick={() => toggleWishlist(product.id)}
                  className={`p-4 border border-white/15 transition-colors ${
                    isFavorited ? 'text-[#C6A66B] bg-[#C6A66B]/10' : 'text-[#A7A096] hover:text-[#FAF9F6]'
                  }`}
                  title={isFavorited ? 'Remove from wishlist' : 'Save to wishlist'}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-[#C6A66B]' : ''}`} />
                </button>
              </div>

              <button
                onClick={handleInstantBuyNow}
                className="w-full py-3.5 bg-white/10 hover:bg-white/20 text-[#FAF9F6] text-xs uppercase tracking-[0.2em] font-medium transition-colors"
              >
                Instant Buy Now
              </button>

              {/* Guarantees & Shipping details */}
              <div className="grid grid-cols-2 gap-3 pt-3 text-[11px] text-[#A7A096]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#C6A66B] shrink-0" />
                  <span>100-Year Hahnemühle Guarantee</span>
                </div>
                <div className="flex items-center gap-2">
                  <Truck className="w-4 h-4 text-[#C6A66B] shrink-0" />
                  <span>Insured Global Courier</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Tabs: Story, Archival Specs, Framing, Shipping */}
        <div className="mt-24 pt-12 border-t border-white/10">
          <div className="flex items-center gap-6 border-b border-white/10 pb-4 text-xs">
            <button
              onClick={() => setActiveTab('story')}
              className={`uppercase tracking-[0.2em] pb-2 transition-colors relative ${
                activeTab === 'story' ? 'text-[#C6A66B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
              }`}
            >
              The Story & Light
              {activeTab === 'story' && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#C6A66B]" />}
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`uppercase tracking-[0.2em] pb-2 transition-colors relative ${
                activeTab === 'specs' ? 'text-[#C6A66B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
              }`}
            >
              Archival Specifications
              {activeTab === 'specs' && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#C6A66B]" />}
            </button>
            <button
              onClick={() => setActiveTab('framing')}
              className={`uppercase tracking-[0.2em] pb-2 transition-colors relative ${
                activeTab === 'framing' ? 'text-[#C6A66B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
              }`}
            >
              Hardwood Craftsmanship
              {activeTab === 'framing' && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#C6A66B]" />}
            </button>
            <button
              onClick={() => setActiveTab('shipping')}
              className={`uppercase tracking-[0.2em] pb-2 transition-colors relative ${
                activeTab === 'shipping' ? 'text-[#C6A66B] font-semibold' : 'text-[#A7A096] hover:text-[#FAF9F6]'
              }`}
            >
              Insured Transit & Returns
              {activeTab === 'shipping' && <span className="absolute bottom-0 inset-x-0 h-0.5 bg-[#C6A66B]" />}
            </button>
          </div>

          <div className="py-8 text-sm text-[#A7A096] leading-relaxed max-w-4xl font-light">
            {activeTab === 'story' && (
              <div className="space-y-6">
                <p className="text-base text-[#FAF9F6] font-serif">
                  {product.story.narrative}
                </p>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-5 bg-[#141414] border border-white/10 text-xs font-mono">
                  <div>
                    <span className="text-[#A7A096] block text-[10px] uppercase">Location</span>
                    <span className="text-[#FAF9F6]">{product.story.location}</span>
                  </div>
                  <div>
                    <span className="text-[#A7A096] block text-[10px] uppercase">Camera Body</span>
                    <span className="text-[#FAF9F6]">{product.story.camera}</span>
                  </div>
                  <div>
                    <span className="text-[#A7A096] block text-[10px] uppercase">Optics & Glass</span>
                    <span className="text-[#FAF9F6]">{product.story.lens}</span>
                  </div>
                  <div>
                    <span className="text-[#A7A096] block text-[10px] uppercase">Lighting Profile</span>
                    <span className="text-[#FAF9F6]">{product.story.lightingNotes}</span>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'specs' && (
              <div className="space-y-4">
                <ul className="space-y-2 text-xs">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A66B] shrink-0 mt-0.5" />
                    <span><strong>Paper Substrate:</strong> {product.specs.paper}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A66B] shrink-0 mt-0.5" />
                    <span><strong>Ink Permanence:</strong> {product.specs.ink}</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#C6A66B] shrink-0 mt-0.5" />
                    <span><strong>Collector Provenance:</strong> {product.specs.certificate}</span>
                  </li>
                </ul>
              </div>
            )}

            {activeTab === 'framing' && (
              <div className="space-y-3 text-xs">
                <p>
                  Every framed piece is assembled by master gilders and framers. We use sustainably harvested European hardwoods (White Oak, Ash, and Walnut) kiln-dried to eliminate warping.
                </p>
                <p>
                  Artwork is mounted using acid-free cotton rag matboard and sealed with Tru Vue Museum Glass offering 99% UV radiation absorption and zero glare reflection.
                </p>
              </div>
            )}

            {activeTab === 'shipping' && (
              <div className="space-y-3 text-xs">
                <p>
                  Fine art prints are carefully wrapped in acid-free glassine paper and shipped flat in rigid triple-wall timber boards (sizes up to 16x20) or in heavy-duty crushproof tubes.
                </p>
                <p>
                  Framed artworks are encased in custom custom wooden shipping crates with edge protection and shock monitors. Insured transit guaranteed against damage.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Collector Reviews Section */}
        <div className="mt-16 pt-12 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
            <div>
              <span className="text-[10px] uppercase tracking-[0.25em] text-[#C6A66B] font-mono">
                Collector Impressions
              </span>
              <h3 className="font-serif text-2xl text-[#FAF9F6]">Verified Reviews ({localReviews.length})</h3>
            </div>

            <button
              onClick={() => setWriteReviewOpen(true)}
              className="px-5 py-2 bg-white/10 hover:bg-[#C6A66B] hover:text-[#0B0B0B] text-xs uppercase tracking-widest font-semibold transition-colors"
            >
              Write a Collector Review
            </button>
          </div>

          {/* Reviews List */}
          <div className="space-y-6">
            {localReviews.length === 0 ? (
              <div className="p-8 bg-[#141414] border border-white/10 text-center text-xs text-[#A7A096]">
                Be the first to review this limited edition piece.
              </div>
            ) : (
              localReviews.map((rev) => (
                <div key={rev.id} className="p-6 bg-[#141414] border border-white/10 space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-sm font-semibold text-[#FAF9F6]">{rev.author}</span>
                      <span className="text-[11px] text-[#A7A096]">• {rev.location}</span>
                      {rev.verifiedBuyer && (
                        <span className="text-[9px] uppercase tracking-wider text-[#C6A66B] border border-[#C6A66B]/30 px-1.5 py-0.2 bg-[#C6A66B]/10">
                          Verified Buyer
                        </span>
                      )}
                    </div>
                    <div className="flex items-center text-[#C6A66B]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="w-3 h-3 fill-[#C6A66B]" />
                      ))}
                    </div>
                  </div>
                  <p className="text-xs text-[#FAF9F6] font-medium">{rev.title}</p>
                  <p className="text-xs text-[#A7A096] font-light leading-relaxed">“{rev.comment}”</p>
                  <p className="text-[10px] text-[#A7A096]/70 font-mono">Purchased: {rev.sizePurchased} • {rev.date}</p>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Curator’s Recommended Pairings */}
        <div className="mt-24 pt-12 border-t border-white/10">
          <h3 className="font-serif text-2xl text-[#FAF9F6] mb-8">Curator’s Recommended Pairings</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {relatedProducts.map((rel) => (
              <Link
                key={rel.id}
                href={`/shop/${rel.slug}`}
                className="bg-[#141414] border border-white/10 p-4 group hover:border-[#C6A66B] transition-colors"
              >
                <div className="relative aspect-[4/5] bg-black overflow-hidden mb-3">
                  <Image src={rel.images.primary} alt={rel.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <p className="font-serif text-sm text-[#FAF9F6] truncate group-hover:text-[#C6A66B]">{rel.title}</p>
                <p className="text-xs text-[#C6A66B] mt-1">{formatPrice(rel.basePrice)} • {rel.categoryLabel}</p>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Write a Review Modal */}
      {writeReviewOpen && (
        <div className="fixed inset-0 z-50 bg-[#0B0B0B]/85 backdrop-blur-md flex items-center justify-center p-4 animate-fade-in">
          <div className="bg-[#141414] border border-white/15 p-6 sm:p-8 max-w-lg w-full rounded-sm shadow-2xl space-y-4">
            <h3 className="font-serif text-2xl text-[#FAF9F6]">Review {product.title}</h3>
            {reviewSubmitted ? (
              <div className="p-4 bg-[#C6A66B]/10 border border-[#C6A66B] text-[#C6A66B] text-xs text-center">
                Thank you! Your collector review has been recorded.
              </div>
            ) : (
              <form onSubmit={handleAddReview} className="space-y-4 text-xs">
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={reviewerName}
                    onChange={(e) => setReviewerName(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/10 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    placeholder="e.g. Eleanor Vance"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">City / Country</label>
                  <input
                    type="text"
                    value={reviewerLocation}
                    onChange={(e) => setReviewerLocation(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/10 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    placeholder="e.g. Geneva, Switzerland"
                  />
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Rating</label>
                  <select
                    value={reviewerRating}
                    onChange={(e) => setReviewerRating(Number(e.target.value))}
                    className="w-full bg-[#1e1e1e] border border-white/10 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                  >
                    <option value={5}>5 Stars - Flawless Gallery Craft</option>
                    <option value={4}>4 Stars - Exceptional</option>
                    <option value={3}>3 Stars - Good</option>
                  </select>
                </div>
                <div>
                  <label className="block uppercase tracking-wider text-[#A7A096] mb-1">Collector Impression</label>
                  <textarea
                    rows={4}
                    required
                    value={reviewerComment}
                    onChange={(e) => setReviewerComment(e.target.value)}
                    className="w-full bg-[#1e1e1e] border border-white/10 p-2.5 text-[#FAF9F6] focus:border-[#C6A66B] focus:outline-none"
                    placeholder="Describe how the paper texture, framing, and light depth appear in your space..."
                  />
                </div>
                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setWriteReviewOpen(false)}
                    className="px-4 py-2 text-[#A7A096] hover:text-[#FAF9F6]"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-6 py-2.5 bg-[#C6A66B] text-[#0B0B0B] font-semibold uppercase tracking-widest"
                  >
                    Submit Review
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
