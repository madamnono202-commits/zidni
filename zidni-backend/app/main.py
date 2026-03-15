from fastapi import FastAPI, HTTPException, Query
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
import uuid
import random
from datetime import datetime

app = FastAPI()

# Disable CORS. Do not remove this for full-stack development.
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Allows all origins
    allow_credentials=True,
    allow_methods=["*"],  # Allows all methods
    allow_headers=["*"],  # Allows all headers
)

# ── In-memory data stores ──────────────────────────────────────────────

PRODUCTS: list[dict] = []
ORDERS: list[dict] = []
BLOG_POSTS: list[dict] = []
PROMO_CODES: list[dict] = []
CATEGORIES: list[dict] = []

# ── Pydantic models ────────────────────────────────────────────────────

class OrderCreate(BaseModel):
    full_name: str
    phone: str
    city: str
    address: str
    items: list[dict]
    promo_code: Optional[str] = None

class PromoValidate(BaseModel):
    code: str

class ChatMessage(BaseModel):
    message: str
    language: str = "ar"

# ── Seed Data ──────────────────────────────────────────────────────────

def seed_data():
    global CATEGORIES, PRODUCTS, BLOG_POSTS, PROMO_CODES

    CATEGORIES.extend([
        {"id": "electronics", "name_ar": "إلكترونيات", "name_fr": "Électronique", "icon": "Smartphone", "image": "https://images.unsplash.com/photo-1498049794561-7780e7231661?w=400"},
        {"id": "fashion", "name_ar": "موضة", "name_fr": "Mode", "icon": "Shirt", "image": "https://images.unsplash.com/photo-1445205170230-053b83016050?w=400"},
        {"id": "beauty", "name_ar": "جمال", "name_fr": "Beauté", "icon": "Sparkles", "image": "https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=400"},
        {"id": "home", "name_ar": "منزل", "name_fr": "Maison", "icon": "Home", "image": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400"},
        {"id": "health", "name_ar": "صحة", "name_fr": "Santé", "icon": "Heart", "image": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400"},
        {"id": "baby", "name_ar": "أطفال", "name_fr": "Bébé", "icon": "Baby", "image": "https://images.unsplash.com/photo-1515488042361-ee00e0ddd4e4?w=400"},
        {"id": "sports", "name_ar": "رياضة", "name_fr": "Sport", "icon": "Dumbbell", "image": "https://images.unsplash.com/photo-1461896836934-bd45ba8bab85?w=400"},
    ])

    PRODUCTS.extend([
        {"id": "p1", "name_ar": "سماعات بلوتوث لاسلكية برو", "name_fr": "Écouteurs Bluetooth Pro sans fil", "description_ar": "سماعات بلوتوث لاسلكية عالية الجودة مع خاصية إلغاء الضوضاء النشط. بطارية تدوم حتى 30 ساعة مع علبة الشحن. صوت استريو فائق النقاء مع ميكروفون مدمج للمكالمات.", "description_fr": "Écouteurs Bluetooth sans fil de haute qualité avec suppression active du bruit. Autonomie jusqu'à 30h avec le boîtier de charge.", "price": 349, "old_price": 599, "category": "electronics", "image": "https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600", "images": ["https://images.unsplash.com/photo-1590658268037-6bf12f032f55?w=600", "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600"], "badge": "sale", "badge_text_ar": "-42%", "badge_text_fr": "-42%", "in_stock": True, "rating": 4.7, "reviews": 234, "featured": True},
        {"id": "p2", "name_ar": "ساعة ذكية متعددة الوظائف", "name_fr": "Montre connectée multifonction", "description_ar": "ساعة ذكية أنيقة مع شاشة AMOLED ومقاومة للماء. تتبع اللياقة البدنية ومعدل نبض القلب وجودة النوم.", "description_fr": "Montre connectée élégante avec écran AMOLED et résistance à l'eau. Suivi fitness, fréquence cardiaque et qualité du sommeil.", "price": 499, "old_price": 799, "category": "electronics", "image": "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600", "images": ["https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600"], "badge": "new", "badge_text_ar": "جديد", "badge_text_fr": "Nouveau", "in_stock": True, "rating": 4.5, "reviews": 189, "featured": True},
        {"id": "p3", "name_ar": "شاحن لاسلكي سريع 15 واط", "name_fr": "Chargeur sans fil rapide 15W", "description_ar": "شاحن لاسلكي سريع بقوة 15 واط متوافق مع جميع الأجهزة التي تدعم الشحن اللاسلكي.", "description_fr": "Chargeur sans fil rapide 15W compatible avec tous les appareils supportant la charge sans fil.", "price": 149, "old_price": 249, "category": "electronics", "image": "https://images.unsplash.com/photo-1586953208270-767889fa9b0e?w=600", "images": ["https://images.unsplash.com/photo-1586953208270-767889fa9b0e?w=600"], "badge": "bestseller", "badge_text_ar": "الأكثر مبيعاً", "badge_text_fr": "Best-seller", "in_stock": True, "rating": 4.8, "reviews": 456, "featured": True},
        {"id": "p4", "name_ar": "كاميرا مراقبة ذكية واي فاي", "name_fr": "Caméra de surveillance WiFi intelligente", "description_ar": "كاميرا مراقبة ذكية بدقة 1080p مع رؤية ليلية وكشف الحركة.", "description_fr": "Caméra de surveillance intelligente 1080p avec vision nocturne et détection de mouvement.", "price": 299, "old_price": 450, "category": "electronics", "image": "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600", "images": ["https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600"], "badge": "limited", "badge_text_ar": "عرض محدود", "badge_text_fr": "Offre limitée", "in_stock": True, "rating": 4.3, "reviews": 98, "featured": False},
        {"id": "p5", "name_ar": "حقيبة يد جلدية فاخرة", "name_fr": "Sac à main en cuir premium", "description_ar": "حقيبة يد نسائية من الجلد الطبيعي الفاخر. تصميم عصري وأنيق مع جيوب داخلية متعددة.", "description_fr": "Sac à main femme en cuir véritable premium. Design moderne et élégant avec poches intérieures multiples.", "price": 599, "old_price": 899, "category": "fashion", "image": "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600", "images": ["https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600"], "badge": "sale", "badge_text_ar": "-33%", "badge_text_fr": "-33%", "in_stock": True, "rating": 4.6, "reviews": 312, "featured": True},
        {"id": "p6", "name_ar": "نظارات شمسية بولارايزد", "name_fr": "Lunettes de soleil polarisées", "description_ar": "نظارات شمسية بولارايزد مع حماية UV400. إطار خفيف ومتين.", "description_fr": "Lunettes de soleil polarisées avec protection UV400. Monture légère et durable.", "price": 199, "old_price": 349, "category": "fashion", "image": "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600", "images": ["https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600"], "badge": "sale", "badge_text_ar": "-43%", "badge_text_fr": "-43%", "in_stock": True, "rating": 4.4, "reviews": 178, "featured": False},
        {"id": "p7", "name_ar": "حذاء رياضي عصري للرجال", "name_fr": "Baskets tendance pour homme", "description_ar": "حذاء رياضي عصري ومريح للاستخدام اليومي. نعل مرن مع تقنية امتصاص الصدمات.", "description_fr": "Baskets tendance et confortables pour un usage quotidien. Semelle flexible avec technologie d'absorption des chocs.", "price": 399, "old_price": 599, "category": "fashion", "image": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600", "images": ["https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600"], "badge": "bestseller", "badge_text_ar": "الأكثر مبيعاً", "badge_text_fr": "Best-seller", "in_stock": True, "rating": 4.8, "reviews": 523, "featured": True},
        {"id": "p8", "name_ar": "مجموعة العناية بالبشرة الكاملة", "name_fr": "Kit complet de soin du visage", "description_ar": "مجموعة كاملة للعناية بالبشرة تشمل منظف، تونر، سيروم فيتامين سي، ومرطب. مكونات طبيعية 100%.", "description_fr": "Kit complet de soins comprenant nettoyant, tonique, sérum vitamine C et hydratant. Ingrédients 100% naturels.", "price": 449, "old_price": 699, "category": "beauty", "image": "https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600", "images": ["https://images.unsplash.com/photo-1556228578-0d85b1a4d571?w=600"], "badge": "sale", "badge_text_ar": "-36%", "badge_text_fr": "-36%", "in_stock": True, "rating": 4.9, "reviews": 678, "featured": True},
        {"id": "p9", "name_ar": "عطر فاخر للرجال أو برفيوم", "name_fr": "Parfum de luxe pour homme", "description_ar": "عطر فاخر للرجال برائحة خشبية وعنبرية مميزة. يدوم طوال اليوم. زجاجة أنيقة 100 مل.", "description_fr": "Parfum luxe homme à notes boisées et ambrées distinctives. Longue tenue. Flacon élégant 100ml.", "price": 349, "old_price": 550, "category": "beauty", "image": "https://images.unsplash.com/photo-1541643600914-78b084683601?w=600", "images": ["https://images.unsplash.com/photo-1541643600914-78b084683601?w=600"], "badge": "new", "badge_text_ar": "جديد", "badge_text_fr": "Nouveau", "in_stock": True, "rating": 4.5, "reviews": 201, "featured": False},
        {"id": "p10", "name_ar": "مصباح طاولة LED ذكي", "name_fr": "Lampe de bureau LED intelligente", "description_ar": "مصباح طاولة LED ذكي مع تحكم باللمس و3 مستويات إضاءة. شحن لاسلكي مدمج.", "description_fr": "Lampe de bureau LED intelligente avec contrôle tactile et 3 niveaux d'éclairage.", "price": 249, "old_price": 399, "category": "home", "image": "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600", "images": ["https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600"], "badge": "sale", "badge_text_ar": "-38%", "badge_text_fr": "-38%", "in_stock": True, "rating": 4.6, "reviews": 145, "featured": True},
        {"id": "p11", "name_ar": "طقم أدوات المطبخ الفاخر", "name_fr": "Set d'ustensiles de cuisine premium", "description_ar": "طقم أدوات مطبخ فاخر من 12 قطعة من الستانلس ستيل.", "description_fr": "Set d'ustensiles de cuisine premium 12 pièces en acier inoxydable.", "price": 299, "old_price": 499, "category": "home", "image": "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600", "images": ["https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600"], "badge": "bestseller", "badge_text_ar": "الأكثر مبيعاً", "badge_text_fr": "Best-seller", "in_stock": True, "rating": 4.7, "reviews": 389, "featured": False},
        {"id": "p12", "name_ar": "جهاز قياس ضغط الدم الرقمي", "name_fr": "Tensiomètre numérique", "description_ar": "جهاز قياس ضغط الدم الرقمي الذكي مع شاشة LCD كبيرة. دقيق ومعتمد طبياً.", "description_fr": "Tensiomètre numérique intelligent avec grand écran LCD. Précis et certifié médicalement.", "price": 199, "old_price": 350, "category": "health", "image": "https://images.unsplash.com/photo-1559757175-7cb057fba93c?w=600", "images": ["https://images.unsplash.com/photo-1559757175-7cb057fba93c?w=600"], "badge": "sale", "badge_text_ar": "-43%", "badge_text_fr": "-43%", "in_stock": True, "rating": 4.8, "reviews": 267, "featured": False},
        {"id": "p13", "name_ar": "حزام مقاومة للتمارين الرياضية", "name_fr": "Bandes de résistance pour fitness", "description_ar": "مجموعة أحزمة مقاومة من 5 مستويات للتمارين المنزلية. مصنوعة من اللاتكس الطبيعي المتين.", "description_fr": "Set de 5 bandes de résistance multi-niveaux pour entraînement à domicile.", "price": 129, "old_price": 199, "category": "sports", "image": "https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600", "images": ["https://images.unsplash.com/photo-1598289431512-b97b0917affc?w=600"], "badge": "sale", "badge_text_ar": "-35%", "badge_text_fr": "-35%", "in_stock": True, "rating": 4.5, "reviews": 412, "featured": True},
        {"id": "p14", "name_ar": "حقيبة أمومة متعددة الاستخدامات", "name_fr": "Sac à langer multifonction", "description_ar": "حقيبة أمومة عملية ومتعددة الاستخدامات مع 12 جيباً منظماً.", "description_fr": "Sac à langer pratique et multifonction avec 12 poches organisées.", "price": 279, "old_price": 449, "category": "baby", "image": "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600", "images": ["https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600"], "badge": "new", "badge_text_ar": "جديد", "badge_text_fr": "Nouveau", "in_stock": True, "rating": 4.7, "reviews": 156, "featured": False},
        {"id": "p15", "name_ar": "مكبر صوت بلوتوث محمول", "name_fr": "Enceinte Bluetooth portable", "description_ar": "مكبر صوت بلوتوث محمول مقاوم للماء IPX7. بطارية تدوم 24 ساعة.", "description_fr": "Enceinte Bluetooth portable étanche IPX7. Autonomie 24h.", "price": 249, "old_price": 399, "category": "electronics", "image": "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600", "images": ["https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=600"], "badge": "sale", "badge_text_ar": "-38%", "badge_text_fr": "-38%", "in_stock": True, "rating": 4.6, "reviews": 334, "featured": True},
        {"id": "p16", "name_ar": "لوحة مفاتيح ميكانيكية للألعاب", "name_fr": "Clavier mécanique gaming", "description_ar": "لوحة مفاتيح ميكانيكية للألعاب مع إضاءة RGB. مفاتيح Cherry MX Red.", "description_fr": "Clavier mécanique gaming avec rétroéclairage RGB. Switches Cherry MX Red.", "price": 599, "old_price": 899, "category": "electronics", "image": "https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600", "images": ["https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=600"], "badge": "new", "badge_text_ar": "جديد", "badge_text_fr": "Nouveau", "in_stock": True, "rating": 4.8, "reviews": 189, "featured": False},
    ])

    BLOG_POSTS.extend([
        {"id": "b1", "title_ar": "أفضل 10 سماعات بلوتوث في المغرب لعام 2026", "title_fr": "Top 10 des écouteurs Bluetooth au Maroc en 2026", "excerpt_ar": "اكتشف أفضل سماعات بلوتوث المتوفرة في السوق المغربي مع مقارنة شاملة.", "excerpt_fr": "Découvrez les meilleurs écouteurs Bluetooth disponibles sur le marché marocain.", "content_ar": "في هذا المقال الشامل، نستعرض لكم أفضل 10 سماعات بلوتوث متوفرة في السوق المغربي لعام 2026. قمنا بمقارنة دقيقة تشمل جودة الصوت، عمر البطارية، الراحة، ومقاومة الماء لمساعدتكم في اختيار السماعة المثالية.", "content_fr": "Dans cet article complet, nous passons en revue les 10 meilleurs écouteurs Bluetooth disponibles sur le marché marocain en 2026.", "image": "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800", "category": "electronics", "date": "2026-03-10", "author": "فريق زيدني"},
        {"id": "b2", "title_ar": "دليلك الشامل للتسوق عبر الإنترنت بالدفع عند الاستلام", "title_fr": "Guide complet pour acheter en ligne avec paiement à la livraison", "excerpt_ar": "كل ما تحتاج معرفته عن التسوق الآمن عبر الإنترنت في المغرب.", "excerpt_fr": "Tout ce que vous devez savoir sur les achats en ligne sécurisés au Maroc.", "content_ar": "التسوق عبر الإنترنت أصبح جزءاً لا يتجزأ من حياتنا اليومية في المغرب. في هذا الدليل الشامل، نشرح لكم كيفية التسوق بأمان عبر الإنترنت مع خدمة الدفع عند الاستلام.", "content_fr": "Les achats en ligne sont devenus une partie intégrante de notre vie quotidienne au Maroc.", "image": "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800", "category": "guide", "date": "2026-03-08", "author": "فريق زيدني"},
        {"id": "b3", "title_ar": "اتجاهات الموضة في المغرب لربيع 2026", "title_fr": "Tendances mode au Maroc pour le printemps 2026", "excerpt_ar": "اكتشفوا أحدث صيحات الموضة التي تسيطر على الساحة المغربية.", "excerpt_fr": "Découvrez les dernières tendances mode qui dominent la scène marocaine.", "content_ar": "الربيع في المغرب يعني ألوان جديدة وصيحات مميزة. في هذا المقال نستعرض أبرز اتجاهات الموضة لربيع 2026.", "content_fr": "Le printemps au Maroc signifie de nouvelles couleurs et des tendances distinctives.", "image": "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800", "category": "fashion", "date": "2026-03-05", "author": "فريق زيدني"},
        {"id": "b4", "title_ar": "كيف تختار أفضل منتجات العناية بالبشرة", "title_fr": "Comment choisir les meilleurs produits de soin", "excerpt_ar": "نصائح خبراء لاختيار منتجات العناية بالبشرة المناسبة.", "excerpt_fr": "Conseils d'experts pour choisir les produits de soin adaptés.", "content_ar": "العناية بالبشرة فن يحتاج معرفة. في هذا المقال نقدم لكم نصائح خبراء لمساعدتكم في اختيار المنتجات المثالية.", "content_fr": "Les soins de la peau sont un art qui nécessite des connaissances.", "image": "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=800", "category": "beauty", "date": "2026-03-01", "author": "فريق زيدني"},
        {"id": "b5", "title_ar": "أفضل أجهزة المنزل الذكي بأسعار معقولة", "title_fr": "Les meilleurs appareils domotiques à prix abordables", "excerpt_ar": "حوّل منزلك إلى منزل ذكي بميزانية محدودة.", "excerpt_fr": "Transformez votre maison en maison intelligente avec un budget limité.", "content_ar": "المنزل الذكي لم يعد حلماً بعيداً. اكتشفوا أفضل الأجهزة الذكية المتوفرة في المغرب.", "content_fr": "La maison intelligente n'est plus un rêve lointain.", "image": "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800", "category": "home", "date": "2026-02-25", "author": "فريق زيدني"},
        {"id": "b6", "title_ar": "نصائح للحفاظ على لياقتك البدنية في المنزل", "title_fr": "Conseils pour rester en forme à la maison", "excerpt_ar": "تمارين فعالة يمكنك ممارستها في المنزل.", "excerpt_fr": "Exercices efficaces que vous pouvez pratiquer à la maison.", "content_ar": "الحفاظ على اللياقة البدنية ممكن حتى بدون صالة رياضية.", "content_fr": "Rester en forme est possible même sans salle de sport.", "image": "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800", "category": "health", "date": "2026-02-20", "author": "فريق زيدني"},
    ])

    PROMO_CODES.extend([
        {"id": "promo1", "code": "ZIDNI30", "discount_percent": 30, "description_ar": "خصم 30% على جميع المنتجات", "description_fr": "30% de réduction sur tous les produits", "min_order": 200, "max_discount": 300, "active": True, "expires": "2026-06-30"},
        {"id": "promo2", "code": "WELCOME20", "discount_percent": 20, "description_ar": "خصم 20% للعملاء الجدد", "description_fr": "20% de réduction pour les nouveaux clients", "min_order": 100, "max_discount": 200, "active": True, "expires": "2026-12-31"},
        {"id": "promo3", "code": "SUMMER50", "discount_percent": 50, "description_ar": "خصم 50% على مجموعة الصيف", "description_fr": "50% de réduction sur la collection été", "min_order": 300, "max_discount": 500, "active": True, "expires": "2026-09-30"},
        {"id": "promo4", "code": "FLASH15", "discount_percent": 15, "description_ar": "خصم 15% - عرض فلاش", "description_fr": "15% de réduction - Vente flash", "min_order": 50, "max_discount": 150, "active": True, "expires": "2026-04-15"},
        {"id": "promo5", "code": "BEAUTY25", "discount_percent": 25, "description_ar": "خصم 25% على منتجات الجمال", "description_fr": "25% de réduction sur les produits beauté", "min_order": 150, "max_discount": 250, "active": True, "expires": "2026-08-31"},
    ])

seed_data()

# ── API Routes ─────────────────────────────────────────────────────────

@app.get("/healthz")
async def healthz():
    return {"status": "ok"}

@app.get("/api/categories")
async def get_categories():
    return CATEGORIES

@app.get("/api/products")
async def get_products(category: Optional[str] = None, featured: Optional[bool] = None, search: Optional[str] = None, limit: int = Query(default=50, le=100)):
    results = PRODUCTS
    if category:
        results = [p for p in results if p["category"] == category]
    if featured is not None:
        results = [p for p in results if p.get("featured") == featured]
    if search:
        sl = search.lower()
        results = [p for p in results if sl in p["name_ar"].lower() or sl in p["name_fr"].lower() or sl in p.get("description_ar", "").lower() or sl in p.get("description_fr", "").lower()]
    return results[:limit]

@app.get("/api/products/{product_id}")
async def get_product(product_id: str):
    for p in PRODUCTS:
        if p["id"] == product_id:
            return p
    raise HTTPException(status_code=404, detail="Product not found")

@app.post("/api/orders")
async def create_order(order: OrderCreate):
    subtotal = 0
    order_items = []
    for item in order.items:
        product = next((p for p in PRODUCTS if p["id"] == item.get("product_id")), None)
        if not product:
            raise HTTPException(status_code=400, detail=f"Product {item.get('product_id')} not found")
        qty = item.get("quantity", 1)
        subtotal += product["price"] * qty
        order_items.append({"product_id": product["id"], "name_ar": product["name_ar"], "name_fr": product["name_fr"], "price": product["price"], "quantity": qty, "image": product["image"]})

    discount = 0
    if order.promo_code:
        promo = next((p for p in PROMO_CODES if p["code"].upper() == order.promo_code.upper() and p["active"]), None)
        if promo and subtotal >= promo["min_order"]:
            discount = min(subtotal * promo["discount_percent"] / 100, promo["max_discount"])

    total = subtotal - discount
    new_order = {
        "id": str(uuid.uuid4())[:8],
        "full_name": order.full_name,
        "phone": order.phone,
        "city": order.city,
        "address": order.address,
        "items": order_items,
        "subtotal": subtotal,
        "discount": discount,
        "total": total,
        "promo_code": order.promo_code,
        "status": "pending",
        "created_at": datetime.utcnow().isoformat(),
    }
    ORDERS.append(new_order)
    return new_order

@app.get("/api/orders")
async def get_orders():
    return sorted(ORDERS, key=lambda x: x["created_at"], reverse=True)

@app.patch("/api/orders/{order_id}")
async def update_order_status(order_id: str, status: str = Query(...)):
    for order in ORDERS:
        if order["id"] == order_id:
            order["status"] = status
            return order
    raise HTTPException(status_code=404, detail="Order not found")

@app.get("/api/blog")
async def get_blog_posts():
    return sorted(BLOG_POSTS, key=lambda x: x["date"], reverse=True)

@app.get("/api/blog/{post_id}")
async def get_blog_post(post_id: str):
    for post in BLOG_POSTS:
        if post["id"] == post_id:
            return post
    raise HTTPException(status_code=404, detail="Blog post not found")

@app.get("/api/promos")
async def get_promos():
    return [p for p in PROMO_CODES if p["active"]]

@app.post("/api/promos/validate")
async def validate_promo(data: PromoValidate):
    promo = next((p for p in PROMO_CODES if p["code"].upper() == data.code.upper() and p["active"]), None)
    if not promo:
        raise HTTPException(status_code=404, detail="Invalid or expired promo code")
    return {"valid": True, "discount_percent": promo["discount_percent"], "description_ar": promo["description_ar"], "description_fr": promo["description_fr"], "min_order": promo["min_order"], "max_discount": promo["max_discount"]}

@app.post("/api/chat")
async def chat(msg: ChatMessage):
    responses_ar = [
        "مرحباً بك في زيدني! كيف يمكنني مساعدتك اليوم؟",
        "شكراً لتواصلك معنا. جميع منتجاتنا متوفرة بخدمة الدفع عند الاستلام في جميع مدن المغرب.",
        "يمكنك تصفح منتجاتنا واختيار ما يناسبك. الدفع يكون عند استلام الطلب.",
        "لأي استفسار حول طلبك، يمكنك التواصل معنا عبر الواتساب أو من خلال هذه المحادثة.",
    ]
    responses_fr = [
        "Bienvenue chez Zidni ! Comment puis-je vous aider aujourd'hui ?",
        "Merci de nous contacter. Tous nos produits sont disponibles en paiement à la livraison dans toutes les villes du Maroc.",
        "Vous pouvez parcourir nos produits et choisir ce qui vous convient. Le paiement se fait à la réception.",
        "Pour toute question concernant votre commande, contactez-nous via WhatsApp ou cette conversation.",
    ]
    if msg.language == "fr":
        return {"response": random.choice(responses_fr), "language": "fr"}
    return {"response": random.choice(responses_ar), "language": "ar"}

@app.get("/api/admin/stats")
async def get_admin_stats():
    total_orders = len(ORDERS)
    total_revenue = sum(o["total"] for o in ORDERS)
    pending_orders = len([o for o in ORDERS if o["status"] == "pending"])
    completed_orders = len([o for o in ORDERS if o["status"] == "completed"])
    return {
        "total_orders": total_orders,
        "total_revenue": total_revenue,
        "pending_orders": pending_orders,
        "completed_orders": completed_orders,
        "total_products": len(PRODUCTS),
        "total_blog_posts": len(BLOG_POSTS),
        "active_promos": len([p for p in PROMO_CODES if p["active"]]),
    }
