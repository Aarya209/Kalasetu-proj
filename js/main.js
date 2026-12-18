document.addEventListener("DOMContentLoaded", () => {
  const translations = {
    en: {
      "language.label": "Language",
      "language.select": "Select language",
      "auth.accessibleLabel": "KalaSetu account access",
      "auth.visualAlt": "Handcrafted pottery in a sunlit artisan studio",
      "auth.homeLabel": "KalaSetu home",
      "auth.tagline": "A living home for handmade India",
      "auth.madeSlowly": "Made slowly.",
      "auth.meantToStay": "Meant to stay.",
      "auth.visualCopy": "Meet the makers behind meaningful objects and bring a little more story into everyday life.",
      "auth.note": "Every craft carries a place, a person, and a way of seeing.",
      "auth.imageCredit": "CRAFTED BY HAND · SHARED WITH HEART",
      "auth.welcome": "WELCOME TO KALASETU",
      "auth.signinHeading": "Sign in to your account",
      "auth.signupHeading": "Create your account",
      "auth.intro": "Continue your journey with independent Indian artisans.",
      "auth.modeLabel": "Choose sign-in or account creation",
      "auth.signin": "Sign In",
      "auth.createAccount": "Create Account",
      "auth.joiningAs": "I’m joining as",
      "auth.customer": "Customer",
      "auth.customerHint": "Discover and collect",
      "auth.artisan": "Artisan",
      "auth.artisanHint": "Share your craft",
      "auth.emailLabel": "Email address",
      "auth.emailPlaceholder": "you@example.com",
      "auth.passwordPlaceholder": "At least 6 characters",
      "auth.footnote": "Your role is saved to your KalaSetu account and can be changed by creating or signing into the other account.",
      "auth.panelFooter": "A thoughtful marketplace for things made with care.",
      "auth.signout": "Sign Out",
      "auth.customerAccount": "Customer account",
      "auth.artisanAccount": "Artisan account",
      "auth.accountRoleNote": "{role} account · role is set on the account",
      "auth.unavailable": "Authentication is unavailable. Check your Supabase configuration.",
      "auth.accountCreated": "Account created. Check your email to confirm it, then sign in.",
      "auth.signinProgress": "Signing in...",
      "auth.signupProgress": "Creating account...",
      "auth.signedOut": "You have signed out.",
      "auth.restoreFailed": "Could not restore your session. Please sign in again.",
      "auth.failed": "Could not authenticate. Please try again.",
      "form.name": "Name",
      "form.email": "Email",
      "form.password": "Password",
      "form.message": "Message",
      "form.phone": "Phone",
      "form.city": "City",
      "form.state": "State",
      "form.pin": "PIN code",
      "form.optional": "(optional)",
      "nav.sidebar": "KalaSetu sidebar",
      "nav.primary": "Primary navigation",
      "nav.home": "Home",
      "nav.shop": "Shop All",
      "nav.categories": "Categories",
      "nav.studio": "Artisan Studio",
      "nav.artisans": "Artisans",
      "nav.about": "About Us",
      "nav.contact": "Contact",
      "nav.search": "Search",
      "nav.cart": "Cart",
      "hero.tag": "Connecting Hands, Preserving Heritage",
      "hero.title": "Discover the Beauty of Handmade India",
      "hero.copy": "Explore unique handicrafts made with passion, creativity and traditional skills by local artisans.",
      "hero.explore": "Explore Handicrafts",
      "hero.meet": "Meet Our Artisans",
      "hero.caption": "Timeless crafts, thoughtfully made",
      "hero.handFinished": "100% Hand-Finished",
      "hero.directArtisan": "Direct Artisan Craft",
      "hero.salesMeta": "1 orders • 1 units sold",
      "categories.tag": "Explore the collection",
      "categories.title": "Featured Categories",
      "categories.copy": "Discover treasured forms of Indian craftsmanship, from everyday essentials to timeless decor.",
      "categories.explore": "Explore collection",
      "category.pottery": "Pottery & Ceramics",
      "category.textiles": "Handwoven Textiles",
      "category.woodwork": "Wooden Crafts",
      "products.tag": "Handpicked for you",
      "products.title": "Featured Products",
      "products.copy": "Authentic, handcrafted pieces that bring heritage and warmth into your home.",
      "products.searchLabel": "Search products",
      "products.searchPlaceholder": "Try pottery or textiles",
      "products.filterLabel": "Filter crafts by category",
      "products.empty": "No products match your search.",
      "filter.all": "All",
      "filter.pottery": "Pottery",
      "filter.textiles": "Textiles",
      "filter.woodwork": "Woodwork",
      "filter.metalwork": "Metalwork",
      "product.add": "Add to Cart",
      "product.buy": "Buy Now",
      "product.added": "Added!",
      "product.addedToCart": "Added to Cart",
      "product.ratingNone": "No ratings yet",
      "product.reviewCommentsEmpty": "No written comments yet.",
      "product.ratingSummary": "★ {average} / 5 · {count} reviews",
      "product.ratingOneReview": "★ {average} / 5 · 1 review",
      "product.ratingLoading": "Loading ratings...",
      "product.ratingUnavailable": "Ratings unavailable.",
      "product.reviewHeading": "Customer review",
      "product.rate": "Rate Product",
      "product.reviewRating": "Your rating",
      "product.reviewComment": "Comment (optional)",
      "product.reviewCommentPlaceholder": "Share a little about your experience",
      "product.reviewSubmit": "Submit rating",
      "product.reviewSaving": "Saving your rating...",
      "product.reviewSaved": "Your rating has been saved.",
      "product.reviewFailed": "Could not save your rating. Please try again.",
      "product.reviewChecking": "Checking purchase...",
      "product.reviewSignIn": "Sign in to rate a product you purchased.",
      "product.reviewVerifiedOnly": "Only customers with a completed purchase can rate this product.",
      "product.reviewSelectRating": "Choose a rating from 1 to 5 stars.",
      "quantity.label": "Quantity",
      "quantity.decrease": "Decrease quantity",
      "quantity.increase": "Increase quantity",
      "product.by": "By {name}",
      "product.close": "Close product details",
      "product.angleLabel": "Product photo angle",
      "product.front": "Front",
      "product.side": "Side",
      "product.back": "Back",
      "product.viewAlt": "{title} - {angle} view",
      "product.handFinished": "100% Hand-Finished",
      "product.authenticityNote": "Minor variations in glaze, weave, or grain are the mark of authentic handwork, not defects.",
      "artisan.title": "Artisan Studio — List Your Handmade Product",
      "artisan.salesSummaryLabel": "Your sales summary",
      "artisan.totalProducts": "Your products",
      "artisan.totalOrders": "Orders received",
      "artisan.totalQuantity": "Total units sold",
      "artisan.myProducts": "My Uploaded Products & Sales",
      "artisan.emptyProducts": "You have not uploaded any products yet.",
      "artisan.productSales": "{orders} orders · {quantity} units sold",
      "artisan.salesUnavailable": "Sales details unavailable.",
      "artisan.delete": "Delete",
      "artisan.confirmDelete": "Delete {title} from your products? This cannot be undone.",
      "artisan.productDeleted": "{title} was deleted.",
      "artisan.deleteDenied": "This product does not belong to your account or is no longer available.",
      "artisan.deleteFailed": "Could not delete this product. Please try again.",
      "artisan.deletePermissionDenied": "Supabase denied deletion. Check product ownership and the products DELETE RLS policy.",
      "artisan.deleteHasOrders": "This product cannot be deleted because existing order items reference it.",
      "artisan.deleteFailedWithReason": "Could not delete this product: {reason}",
      "artisan.productPlaceholder": "Product name (e.g., Hand-Painted Terracotta Planter)",
      "artisan.namePlaceholder": "Your name & region (e.g., Meera Devi, Kutch)",
      "artisan.originPlaceholder": "e.g., Hand-thrown in Khurja using river clay",
      "artisan.categoryPlaceholder": "Category (e.g., Pottery, Textiles)",
      "artisan.pricePlaceholder": "Price in ₹ (e.g., 1450)",
      "artisan.mainPhoto": "Main photo",
      "artisan.sidePhoto": "Side View photo (optional)",
      "artisan.backPhoto": "Back View photo (optional)",
      "artisan.previewAlt": "Selected craft preview",
      "artisan.publish": "Publish Craft to Showcase",
      "artisan.signinRequired": "Sign in with an artisan account to publish products.",
      "artisan.invalidPhoto": "Please select a valid image file.",
      "artisan.photoReady": "Photo ready to publish.",
      "artisan.anglePhotoReady": "{angle} view photo ready.",
      "artisan.photoProcessingFailed": "The selected photo could not be processed. Please choose another image.",
      "artisan.productNameRequired": "Please enter the product name.",
      "artisan.nameRequired": "Please enter the artisan name and region.",
      "artisan.categoryRequired": "Please enter a product category.",
      "artisan.priceRequired": "Please enter a price greater than ₹0.",
      "artisan.waitingMainPhoto": "Please wait for the main photo to finish processing.",
      "artisan.waitingAnglePhotos": "Please wait for the selected angle photos to finish processing.",
      "artisan.supabaseMissing": "Supabase is not configured. Check your URL and publishable key in index.html.",
      "artisan.publishing": "Uploading photos and publishing to KalaSetu...",
      "artisan.published": "{title} was published to the showcase.",
      "artisan.publishFailed": "Could not publish product. Please try again.",
      "artisans.tag": "Meet the makers",
      "artisans.title": "Meet Our Artisans",
      "artisans.copy1": "Behind every KalaSetu piece is a skilled artisan carrying forward generations of knowledge, creativity and cultural identity.",
      "artisans.copy2": "We work directly with craftspeople across India, creating a transparent marketplace that celebrates their work and supports sustainable livelihoods.",
      "artisans.button": "Discover Their Stories",
      "about.tag": "Our purpose",
      "about.title": "About KalaSetu",
      "about.copy1": "KalaSetu means a bridge between art and community. We connect discerning buyers with independent Indian artisans, preserving traditional skills while creating meaningful economic opportunities.",
      "about.copy2": "Every purchase honours human creativity, responsible making and the rich heritage woven into India's handicraft traditions.",
      "contact.tag": "Get in touch",
      "contact.title": "Connect with KalaSetu",
      "contact.copy": "Questions about a craft, an artisan or a custom order? Our team would be happy to help.",
      "contact.emailLabel": "Email:",
      "contact.phoneLabel": "Phone:",
      "contact.locationLabel": "Location:",
      "contact.location": "Jaipur, Rajasthan, India",
      "contact.send": "Send Message",
      "contact.nameRequired": "Please enter your name.",
      "contact.emailRequired": "Please enter your email address.",
      "contact.emailInvalid": "Please enter a valid email address.",
      "contact.messageRequired": "Please enter a message.",
      "contact.mailReady": "Your email app should open with this message ready to send. If it doesn't, email hello@kalasetu.com.",
      "contact.mailFailed": "Could not open your email app. Please email hello@kalasetu.com directly.",
      "footer.tagline": "Connecting hands, preserving heritage.",
      "footer.navigation": "Footer navigation",
      "footer.explore": "Explore",
      "footer.products": "Featured Products",
      "footer.copyright": "© 2026 KalaSetu. All rights reserved.",
      "cart.heading": "Your Cart",
      "cart.close": "Close cart",
      "cart.total": "Total",
      "cart.empty": "Your cart is empty.",
      "cart.each": "₹{price} each",
      "cart.decrease": "Decrease {item} quantity",
      "cart.increase": "Increase {item} quantity",
      "cart.remove": "Remove",
      "cart.proceed": "Proceed to Checkout",
      "checkout.brand": "KalaSetu checkout",
      "checkout.title": "Delivery details",
      "checkout.close": "Close checkout",
      "checkout.customerName": "Customer name",
      "checkout.address": "Delivery address",
      "checkout.paymentMethod": "Payment method",
      "checkout.cod": "Cash on Delivery",
      "checkout.online": "Demo UPI / Online",
      "checkout.summary": "Order summary",
      "checkout.placeOrder": "Place Order",
      "checkout.addBefore": "Add an item before proceeding to checkout.",
      "checkout.placing": "Placing Order...",
      "checkout.saving": "Saving your order...",
      "checkout.success": "Order {id} placed successfully. Total: ₹{total}.",
      "checkout.failed": "Could not place your order. Please try again.",
      "common.cancel": "Cancel"
    },
    hi: {
      "language.label": "भाषा",
      "language.select": "भाषा चुनें",
      "auth.accessibleLabel": "KalaSetu खाते में प्रवेश",
      "auth.visualAlt": "धूप से रोशन कारीगर के स्टूडियो में हस्तनिर्मित मिट्टी के बर्तन",
      "auth.homeLabel": "KalaSetu मुखपृष्ठ",
      "auth.tagline": "हस्तनिर्मित भारत का जीवंत घर",
      "auth.madeSlowly": "धीरे-धीरे बना।",
      "auth.meantToStay": "हमेशा साथ रहने के लिए।",
      "auth.visualCopy": "अर्थपूर्ण वस्तुओं के पीछे के कारीगरों से मिलें और रोज़मर्रा की ज़िंदगी में उनकी कहानी जोड़ें।",
      "auth.note": "हर शिल्प में एक जगह, एक व्यक्ति और देखने का एक अनूठा नज़रिया बसता है।",
      "auth.imageCredit": "हाथों से बना · दिल से साझा",
      "auth.welcome": "कलासेतु में आपका स्वागत है",
      "auth.signinHeading": "अपने खाते में साइन इन करें",
      "auth.signupHeading": "अपना खाता बनाएँ",
      "auth.intro": "भारत के स्वतंत्र कारीगरों के साथ अपनी यात्रा जारी रखें।",
      "auth.modeLabel": "साइन इन या खाता बनाएँ चुनें",
      "auth.signin": "साइन इन",
      "auth.createAccount": "खाता बनाएँ",
      "auth.joiningAs": "मैं इस रूप में जुड़ रहा/रही हूँ",
      "auth.customer": "ग्राहक",
      "auth.customerHint": "खोजें और चुनें",
      "auth.artisan": "कारीगर",
      "auth.artisanHint": "अपना शिल्प साझा करें",
      "auth.emailLabel": "ईमेल पता",
      "auth.emailPlaceholder": "you@example.com",
      "auth.passwordPlaceholder": "कम से कम 6 अक्षर",
      "auth.footnote": "आपकी भूमिका KalaSetu खाते में सहेजी जाती है। दूसरे खाते से साइन इन करके भूमिका बदली जा सकती है।",
      "auth.panelFooter": "सलीके से बनी चीज़ों का संवेदनशील बाज़ार।",
      "auth.signout": "साइन आउट",
      "auth.customerAccount": "ग्राहक खाता",
      "auth.artisanAccount": "कारीगर खाता",
      "auth.accountRoleNote": "{role} खाता · भूमिका खाते में तय है",
      "auth.unavailable": "प्रमाणीकरण उपलब्ध नहीं है। Supabase कॉन्फ़िगरेशन जाँचें।",
      "auth.accountCreated": "खाता बन गया। ईमेल की पुष्टि करें, फिर साइन इन करें।",
      "auth.signinProgress": "साइन इन हो रहा है...",
      "auth.signupProgress": "खाता बनाया जा रहा है...",
      "auth.signedOut": "आप साइन आउट हो गए हैं।",
      "auth.restoreFailed": "आपका सत्र वापस नहीं मिला। कृपया फिर से साइन इन करें।",
      "auth.failed": "साइन इन नहीं हो सका। कृपया फिर कोशिश करें।",
      "form.name": "नाम",
      "form.email": "ईमेल",
      "form.password": "पासवर्ड",
      "form.message": "संदेश",
      "form.phone": "फ़ोन",
      "form.city": "शहर",
      "form.state": "राज्य",
      "form.pin": "पिन कोड",
      "form.optional": "(वैकल्पिक)",
      "nav.sidebar": "KalaSetu साइडबार",
      "nav.primary": "मुख्य नेविगेशन",
      "nav.home": "होम",
      "nav.shop": "सभी उत्पाद",
      "nav.categories": "श्रेणियाँ",
      "nav.studio": "कारीगर स्टूडियो",
      "nav.artisans": "कारीगर",
      "nav.about": "हमारे बारे में",
      "nav.contact": "संपर्क",
      "nav.search": "खोजें",
      "nav.cart": "कार्ट",
      "hero.tag": "हाथों को जोड़ें, विरासत सँजोएँ",
      "hero.title": "हस्तनिर्मित भारत की सुंदरता खोजें",
      "hero.copy": "स्थानीय कारीगरों के जुनून, रचनात्मकता और पारंपरिक कौशल से बने अनूठे हस्तशिल्प देखें।",
      "hero.explore": "हस्तशिल्प देखें",
      "hero.meet": "हमारे कारीगरों से मिलें",
      "hero.caption": "सोच-समझकर बने, कालातीत शिल्प",
      "hero.handFinished": "100% हाथ से तैयार",
      "hero.directArtisan": "सीधे कारीगर से",
      "hero.salesMeta": "1 ऑर्डर • 1 इकाई बिकी",
      "categories.tag": "संग्रह देखें",
      "categories.title": "चुनिंदा श्रेणियाँ",
      "categories.copy": "रोज़मर्रा की ज़रूरतों से लेकर कालातीत सजावट तक, भारतीय शिल्पकला की अनमोल विधियाँ खोजें।",
      "categories.explore": "संग्रह देखें",
      "category.pottery": "मिट्टी के बर्तन और सिरेमिक",
      "category.textiles": "हाथ से बुने वस्त्र",
      "category.woodwork": "लकड़ी के शिल्प",
      "products.tag": "आपके लिए चुने गए",
      "products.title": "चुनिंदा उत्पाद",
      "products.copy": "प्रामाणिक हस्तनिर्मित चीज़ें, जो आपके घर में विरासत और अपनापन लाती हैं।",
      "products.searchLabel": "उत्पाद खोजें",
      "products.searchPlaceholder": "मिट्टी के बर्तन या वस्त्र खोजें",
      "products.filterLabel": "शिल्प श्रेणी के अनुसार छाँटें",
      "products.empty": "आपकी खोज से कोई उत्पाद नहीं मिला।",
      "filter.all": "सभी",
      "filter.pottery": "मिट्टी के बर्तन",
      "filter.textiles": "वस्त्र",
      "filter.woodwork": "लकड़ी का काम",
      "filter.metalwork": "धातु का काम",
      "product.add": "कार्ट में जोड़ें",
      "product.buy": "अभी खरीदें",
      "product.added": "जोड़ दिया!",
      "product.addedToCart": "कार्ट में जोड़ दिया",
      "product.by": "{name} द्वारा",
      "product.close": "उत्पाद विवरण बंद करें",
      "product.angleLabel": "उत्पाद की तस्वीर का कोण",
      "product.front": "सामने",
      "product.side": "बगल",
      "product.back": "पीछे",
      "product.viewAlt": "{title} - {angle} का दृश्य",
      "product.handFinished": "100% हाथ से तैयार",
      "product.authenticityNote": "ग्लेज़, बुनाई या लकड़ी के दाने में छोटे अंतर असली हाथ के काम की पहचान हैं, दोष नहीं।",
      "artisan.title": "कारीगर स्टूडियो — अपना हस्तनिर्मित उत्पाद सूचीबद्ध करें",
      "artisan.productPlaceholder": "उत्पाद का नाम (जैसे, हाथ से चित्रित टेराकोटा गमला)",
      "artisan.namePlaceholder": "आपका नाम और क्षेत्र (जैसे, मीरा देवी, कच्छ)",
      "artisan.originPlaceholder": "जैसे, खुरजा में नदी की मिट्टी से हाथ से बनाया",
      "artisan.categoryPlaceholder": "श्रेणी (जैसे, मिट्टी के बर्तन, वस्त्र)",
      "artisan.pricePlaceholder": "₹ में कीमत (जैसे, 1450)",
      "artisan.mainPhoto": "मुख्य तस्वीर",
      "artisan.sidePhoto": "बगल की तस्वीर (वैकल्पिक)",
      "artisan.backPhoto": "पीछे की तस्वीर (वैकल्पिक)",
      "artisan.previewAlt": "चुने गए शिल्प का पूर्वावलोकन",
      "artisan.publish": "शिल्प को प्रदर्शनी में प्रकाशित करें",
      "artisan.signinRequired": "उत्पाद प्रकाशित करने के लिए कारीगर खाते से साइन इन करें।",
      "artisan.invalidPhoto": "कृपया मान्य छवि फ़ाइल चुनें।",
      "artisan.photoReady": "तस्वीर प्रकाशित करने के लिए तैयार है।",
      "artisan.anglePhotoReady": "{angle} की तस्वीर तैयार है।",
      "artisan.photoProcessingFailed": "चुनी गई तस्वीर तैयार नहीं हो सकी। कृपया दूसरी तस्वीर चुनें।",
      "artisan.productNameRequired": "कृपया उत्पाद का नाम लिखें।",
      "artisan.nameRequired": "कृपया कारीगर का नाम और क्षेत्र लिखें।",
      "artisan.categoryRequired": "कृपया उत्पाद की श्रेणी लिखें।",
      "artisan.priceRequired": "कृपया ₹0 से अधिक कीमत लिखें।",
      "artisan.waitingMainPhoto": "मुख्य तस्वीर तैयार होने तक प्रतीक्षा करें।",
      "artisan.waitingAnglePhotos": "चुनी गई कोण वाली तस्वीरें तैयार होने तक प्रतीक्षा करें।",
      "artisan.supabaseMissing": "Supabase कॉन्फ़िगर नहीं है। index.html में URL और publishable key जाँचें।",
      "artisan.publishing": "तस्वीरें अपलोड करके KalaSetu पर प्रकाशित किया जा रहा है...",
      "artisan.published": "{title} को प्रदर्शनी में प्रकाशित कर दिया गया।",
      "artisan.publishFailed": "उत्पाद प्रकाशित नहीं हो सका। कृपया फिर कोशिश करें।",
      "artisans.tag": "कारीगरों से मिलें",
      "artisans.title": "हमारे कारीगरों से मिलें",
      "artisans.copy1": "हर KalaSetu रचना के पीछे एक कुशल कारीगर है, जो पीढ़ियों का ज्ञान, रचनात्मकता और सांस्कृतिक पहचान आगे बढ़ाता है।",
      "artisans.copy2": "हम भारत भर के शिल्पकारों के साथ सीधे काम करते हैं और उनके काम का सम्मान व आजीविका का समर्थन करने वाला पारदर्शी बाज़ार बनाते हैं।",
      "artisans.button": "उनकी कहानियाँ जानें",
      "about.tag": "हमारा उद्देश्य",
      "about.title": "KalaSetu के बारे में",
      "about.copy1": "KalaSetu कला और समुदाय के बीच पुल है। हम पारंपरिक कौशल सँजोते हुए ग्राहकों को स्वतंत्र भारतीय कारीगरों से जोड़ते हैं और सार्थक आर्थिक अवसर बनाते हैं।",
      "about.copy2": "हर खरीद मानवीय रचनात्मकता, ज़िम्मेदार निर्माण और भारतीय हस्तशिल्प की समृद्ध विरासत का सम्मान करती है।",
      "contact.tag": "संपर्क करें",
      "contact.title": "KalaSetu से जुड़ें",
      "contact.copy": "किसी शिल्प, कारीगर या विशेष ऑर्डर के बारे में सवाल हैं? हमारी टीम मदद के लिए तैयार है।",
      "contact.emailLabel": "ईमेल:",
      "contact.phoneLabel": "फ़ोन:",
      "contact.locationLabel": "स्थान:",
      "contact.location": "जयपुर, राजस्थान, भारत",
      "contact.send": "संदेश भेजें",
      "contact.nameRequired": "कृपया अपना नाम लिखें।",
      "contact.emailRequired": "कृपया अपना ईमेल पता लिखें।",
      "contact.emailInvalid": "कृपया मान्य ईमेल पता लिखें।",
      "contact.messageRequired": "कृपया संदेश लिखें।",
      "contact.mailReady": "आपका ईमेल ऐप भेजने के लिए तैयार संदेश के साथ खुलेगा। न खुले तो hello@kalasetu.com पर ईमेल करें।",
      "contact.mailFailed": "ईमेल ऐप नहीं खुला। कृपया सीधे hello@kalasetu.com पर ईमेल करें।",
      "footer.tagline": "हाथों को जोड़ें, विरासत सँजोएँ।",
      "footer.navigation": "फ़ुटर नेविगेशन",
      "footer.explore": "देखें",
      "footer.products": "चुनिंदा उत्पाद",
      "footer.copyright": "© 2026 KalaSetu. सर्वाधिकार सुरक्षित।",
      "cart.heading": "आपका कार्ट",
      "cart.close": "कार्ट बंद करें",
      "cart.total": "कुल",
      "cart.empty": "आपका कार्ट खाली है।",
      "cart.each": "₹{price} प्रति वस्तु",
      "cart.decrease": "{item} की मात्रा घटाएँ",
      "cart.increase": "{item} की मात्रा बढ़ाएँ",
      "cart.remove": "हटाएँ",
      "cart.proceed": "चेकआउट पर जाएँ",
      "checkout.brand": "KalaSetu चेकआउट",
      "checkout.title": "डिलीवरी का विवरण",
      "checkout.close": "चेकआउट बंद करें",
      "checkout.customerName": "ग्राहक का नाम",
      "checkout.address": "डिलीवरी का पता",
      "checkout.paymentMethod": "भुगतान का तरीका",
      "checkout.cod": "कैश ऑन डिलीवरी",
      "checkout.online": "डेमो UPI / ऑनलाइन",
      "checkout.summary": "ऑर्डर का सारांश",
      "checkout.placeOrder": "ऑर्डर दें",
      "checkout.addBefore": "चेकआउट से पहले कार्ट में एक वस्तु जोड़ें।",
      "checkout.placing": "ऑर्डर दिया जा रहा है...",
      "checkout.saving": "आपका ऑर्डर सहेजा जा रहा है...",
      "checkout.success": "ऑर्डर {id} सफलतापूर्वक दिया गया। कुल: ₹{total}.",
      "checkout.failed": "ऑर्डर नहीं दिया जा सका। कृपया फिर कोशिश करें।",
      "common.cancel": "रद्द करें"
    },
    kn: {
      "language.label": "ಭಾಷೆ",
      "language.select": "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
      "auth.accessibleLabel": "KalaSetu ಖಾತೆ ಪ್ರವೇಶ",
      "auth.visualAlt": "ಬಿಸಿಲು ತುಂಬಿದ ಕುಶಲಕರ್ಮಿಯ ಸ್ಟುಡಿಯೋದಲ್ಲಿನ ಕೈಯಿಂದ ಮಾಡಿದ ಮಣ್ಣಿನ ಪಾತ್ರೆಗಳು",
      "auth.homeLabel": "KalaSetu ಮುಖಪುಟ",
      "auth.tagline": "ಕೈಮಗ್ಗದ ಭಾರತದ ಜೀವಂತ ಮನೆ",
      "auth.madeSlowly": "ನಿಧಾನವಾಗಿ ರೂಪಿಸಿದವು.",
      "auth.meantToStay": "ಸದಾ ಉಳಿಯಲು.",
      "auth.visualCopy": "ಅರ್ಥಪೂರ್ಣ ವಸ್ತುಗಳ ಹಿಂದಿರುವ ಸೃಜನಶೀಲರನ್ನು ಭೇಟಿ ಮಾಡಿ; ಅವರ ಕಥೆ ನಿಮ್ಮ ದಿನನಿತ್ಯದ ಬದುಕಿಗೆ ಬರಲಿ.",
      "auth.note": "ಪ್ರತಿ ಕರಕುಶಲದಲ್ಲೂ ಒಂದು ಸ್ಥಳ, ಒಬ್ಬ ವ್ಯಕ್ತಿ ಮತ್ತು ವಿಶಿಷ್ಟ ದೃಷ್ಟಿಕೋನವಿದೆ.",
      "auth.imageCredit": "ಕೈಯಿಂದ ರೂಪಿಸಿದ್ದು · ಮನದಿಂದ ಹಂಚಿದ್ದು",
      "auth.welcome": "KALASETUಗೆ ಸ್ವಾಗತ",
      "auth.signinHeading": "ನಿಮ್ಮ ಖಾತೆಗೆ ಸೈನ್ ಇನ್ ಮಾಡಿ",
      "auth.signupHeading": "ನಿಮ್ಮ ಖಾತೆ ರಚಿಸಿ",
      "auth.intro": "ಸ್ವತಂತ್ರ ಭಾರತೀಯ ಕುಶಲಕರ್ಮಿಗಳೊಂದಿಗಿನ ನಿಮ್ಮ ಪಯಣವನ್ನು ಮುಂದುವರಿಸಿ.",
      "auth.modeLabel": "ಸೈನ್ ಇನ್ ಅಥವಾ ಖಾತೆ ರಚನೆ ಆಯ್ಕೆಮಾಡಿ",
      "auth.signin": "ಸೈನ್ ಇನ್",
      "auth.createAccount": "ಖಾತೆ ರಚಿಸಿ",
      "auth.joiningAs": "ನಾನು ಸೇರುತ್ತಿರುವ ಪಾತ್ರ",
      "auth.customer": "ಗ್ರಾಹಕ",
      "auth.customerHint": "ಹುಡುಕಿ, ಆಯ್ಕೆಮಾಡಿ",
      "auth.artisan": "ಕುಶಲಕರ್ಮಿ",
      "auth.artisanHint": "ನಿಮ್ಮ ಕಲೆ ಹಂಚಿಕೊಳ್ಳಿ",
      "auth.emailLabel": "ಇಮೇಲ್ ವಿಳಾಸ",
      "auth.emailPlaceholder": "you@example.com",
      "auth.passwordPlaceholder": "ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳು",
      "auth.footnote": "ನಿಮ್ಮ ಪಾತ್ರವನ್ನು KalaSetu ಖಾತೆಯಲ್ಲಿ ಉಳಿಸಲಾಗುತ್ತದೆ. ಬೇರೆ ಖಾತೆ ರಚಿಸಿ ಅಥವಾ ಸೈನ್ ಇನ್ ಮಾಡಿ ಪಾತ್ರ ಬದಲಾಯಿಸಬಹುದು.",
      "auth.panelFooter": "ಕಾಳಜಿಯಿಂದ ಮಾಡಿದ ವಸ್ತುಗಳಿಗಾಗಿ ಮನದಾಳದ ಮಾರುಕಟ್ಟೆ.",
      "auth.signout": "ಸೈನ್ ಔಟ್",
      "auth.customerAccount": "ಗ್ರಾಹಕ ಖಾತೆ",
      "auth.artisanAccount": "ಕುಶಲಕರ್ಮಿ ಖಾತೆ",
      "auth.accountRoleNote": "{role} ಖಾತೆ · ಪಾತ್ರವನ್ನು ಖಾತೆಯಲ್ಲೇ ಹೊಂದಿಸಲಾಗಿದೆ",
      "auth.unavailable": "ದೃಢೀಕರಣ ಲಭ್ಯವಿಲ್ಲ. Supabase ಸಂರಚನೆಯನ್ನು ಪರಿಶೀಲಿಸಿ.",
      "auth.accountCreated": "ಖಾತೆ ರಚಿಸಲಾಗಿದೆ. ಇಮೇಲ್ ದೃಢೀಕರಿಸಿ, ನಂತರ ಸೈನ್ ಇನ್ ಮಾಡಿ.",
      "auth.signinProgress": "ಸೈನ್ ಇನ್ ಆಗುತ್ತಿದೆ...",
      "auth.signupProgress": "ಖಾತೆ ರಚಿಸಲಾಗುತ್ತಿದೆ...",
      "auth.signedOut": "ನೀವು ಸೈನ್ ಔಟ್ ಆಗಿದ್ದೀರಿ.",
      "auth.restoreFailed": "ನಿಮ್ಮ ಸೆಷನ್ ಮರುಸ್ಥಾಪಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಸೈನ್ ಇನ್ ಮಾಡಿ.",
      "auth.failed": "ದೃಢೀಕರಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      "form.name": "ಹೆಸರು",
      "form.email": "ಇಮೇಲ್",
      "form.password": "ಪಾಸ್‌ವರ್ಡ್",
      "form.message": "ಸಂದೇಶ",
      "form.phone": "ದೂರವಾಣಿ",
      "form.city": "ನಗರ",
      "form.state": "ರಾಜ್ಯ",
      "form.pin": "ಪಿನ್ ಕೋಡ್",
      "form.optional": "(ಐಚ್ಛಿಕ)",
      "nav.sidebar": "KalaSetu ಪಕ್ಕದ ಮೆನು",
      "nav.primary": "ಮುಖ್ಯ ನ್ಯಾವಿಗೇಶನ್",
      "nav.home": "ಮುಖಪುಟ",
      "nav.shop": "ಎಲ್ಲಾ ಉತ್ಪನ್ನಗಳು",
      "nav.categories": "ವರ್ಗಗಳು",
      "nav.studio": "ಕುಶಲಕರ್ಮಿ ಸ್ಟುಡಿಯೋ",
      "nav.artisans": "ಕುಶಲಕರ್ಮಿಗಳು",
      "nav.about": "ನಮ್ಮ ಬಗ್ಗೆ",
      "nav.contact": "ಸಂಪರ್ಕ",
      "nav.search": "ಹುಡುಕಿ",
      "nav.cart": "ಕಾರ್ಟ್",
      "hero.tag": "ಕೈಗಳನ್ನು ಬೆಸೆಯಿರಿ, ಪರಂಪರೆಯನ್ನು ಉಳಿಸಿ",
      "hero.title": "ಕೈಯಿಂದ ರೂಪಿಸಿದ ಭಾರತದ ಸೌಂದರ್ಯವನ್ನು ಕಂಡುಕೊಳ್ಳಿ",
      "hero.copy": "ಸ್ಥಳೀಯ ಕುಶಲಕರ್ಮಿಗಳ ಆಸಕ್ತಿ, ಸೃಜನಶೀಲತೆ ಮತ್ತು ಸಾಂಪ್ರದಾಯಿಕ ಕೌಶಲ್ಯದಿಂದ ಮಾಡಿದ ವಿಶಿಷ್ಟ ಕರಕುಶಲಗಳನ್ನು ನೋಡಿ.",
      "hero.explore": "ಕರಕುಶಲಗಳನ್ನು ನೋಡಿ",
      "hero.meet": "ನಮ್ಮ ಕುಶಲಕರ್ಮಿಗಳನ್ನು ಭೇಟಿ ಮಾಡಿ",
      "hero.caption": "ಚಿಂತನಶೀಲವಾಗಿ ರೂಪಿಸಿದ ಕಾಲಾತೀತ ಕಲೆ",
      "hero.handFinished": "100% ಕೈಯಿಂದ ಪೂರ್ಣಗೊಳಿಸಿದ",
      "hero.directArtisan": "ನೇರ ಕುಶಲಕರ್ಮಿ ಕೈಚಳಕ",
      "hero.salesMeta": "1 ಆರ್ಡರ್ • 1 ಘಟಕ ಮಾರಾಟವಾಗಿದೆ",
      "categories.tag": "ಸಂಗ್ರಹವನ್ನು ನೋಡಿ",
      "categories.title": "ಆಯ್ದ ವಿಭಾಗಗಳು",
      "categories.copy": "ದೈನಂದಿನ ಬಳಕೆಯಿಂದ ಕಾಲಾತೀತ ಅಲಂಕಾರದವರೆಗೆ ಭಾರತೀಯ ಕರಕುಶಲದ ಅಮೂಲ್ಯ ರೂಪಗಳನ್ನು ಕಂಡುಕೊಳ್ಳಿ.",
      "categories.explore": "ಸಂಗ್ರಹವನ್ನು ನೋಡಿ",
      "category.pottery": "ಮಣ್ಣಿನ ಪಾತ್ರೆಗಳು ಮತ್ತು ಸೆರಾಮಿಕ್ಸ್",
      "category.textiles": "ಕೈಮಗ್ಗದ ಬಟ್ಟೆಗಳು",
      "category.woodwork": "ಮರದ ಕರಕುಶಲ",
      "products.tag": "ನಿಮಗಾಗಿ ಆಯ್ದದ್ದು",
      "products.title": "ಆಯ್ದ ಉತ್ಪನ್ನಗಳು",
      "products.copy": "ನಿಮ್ಮ ಮನೆಯಲ್ಲಿ ಪರಂಪರೆ ಮತ್ತು ಆತ್ಮೀಯತೆ ತುಂಬುವ ನೈಜ ಕೈಮಗ್ಗದ ವಸ್ತುಗಳು.",
      "products.searchLabel": "ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ",
      "products.searchPlaceholder": "ಮಣ್ಣಿನ ಪಾತ್ರೆ ಅಥವಾ ಬಟ್ಟೆ ಎಂದು ಹುಡುಕಿ",
      "products.filterLabel": "ಕರಕುಶಲವನ್ನು ವರ್ಗದಂತೆ ವಿಂಗಡಿಸಿ",
      "products.empty": "ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ಉತ್ಪನ್ನಗಳಿಲ್ಲ.",
      "filter.all": "ಎಲ್ಲಾ",
      "filter.pottery": "ಮಣ್ಣಿನ ಪಾತ್ರೆ",
      "filter.textiles": "ಬಟ್ಟೆಗಳು",
      "filter.woodwork": "ಮರದ ಕೆಲಸ",
      "filter.metalwork": "ಲೋಹದ ಕೆಲಸ",
      "product.add": "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಿ",
      "product.buy": "ಈಗಲೇ ಖರೀದಿಸಿ",
      "product.added": "ಸೇರಿಸಲಾಗಿದೆ!",
      "product.addedToCart": "ಕಾರ್ಟ್‌ಗೆ ಸೇರಿಸಲಾಗಿದೆ",
      "product.by": "{name} ಅವರಿಂದ",
      "product.close": "ಉತ್ಪನ್ನದ ವಿವರಗಳನ್ನು ಮುಚ್ಚಿ",
      "product.angleLabel": "ಉತ್ಪನ್ನದ ಫೋಟೋ ಕೋನ",
      "product.front": "ಮುಂಭಾಗ",
      "product.side": "ಪಕ್ಕದ ಭಾಗ",
      "product.back": "ಹಿಂಭಾಗ",
      "product.viewAlt": "{title} - {angle} ನೋಟ",
      "product.handFinished": "100% ಕೈಯಿಂದ ಪೂರ್ಣಗೊಳಿಸಿದ್ದು",
      "product.authenticityNote": "ಗ್ಲೇಜ್, ನೇಯ್ಗೆ ಅಥವಾ ಮರದ ನಾರಿನಲ್ಲಿ ಕಾಣುವ ಸಣ್ಣ ವ್ಯತ್ಯಾಸಗಳು ನೈಜ ಕೈಕೆಲಸದ ಗುರುತು; ದೋಷಗಳಲ್ಲ.",
      "artisan.title": "ಕುಶಲಕರ್ಮಿ ಸ್ಟುಡಿಯೋ — ನಿಮ್ಮ ಕೈಯಿಂದ ಮಾಡಿದ ಉತ್ಪನ್ನವನ್ನು ಪಟ್ಟಿ ಮಾಡಿ",
      "artisan.productPlaceholder": "ಉತ್ಪನ್ನದ ಹೆಸರು (ಉದಾ., ಕೈಯಿಂದ ಬಣ್ಣಿಸಿದ ಟೆರಾಕೋಟಾ ಕುಂಡ)",
      "artisan.namePlaceholder": "ನಿಮ್ಮ ಹೆಸರು ಮತ್ತು ಪ್ರದೇಶ (ಉದಾ., ಮೀರಾ ದೇವಿ, ಕಚ್)",
      "artisan.originPlaceholder": "ಉದಾ., ಖುರ್ಜಾದಲ್ಲಿ ನದಿ ಮಣ್ಣಿನಿಂದ ಕೈಯಿಂದ ತಯಾರಿಸಿದ್ದು",
      "artisan.categoryPlaceholder": "ವರ್ಗ (ಉದಾ., ಮಣ್ಣಿನ ಪಾತ್ರೆ, ಬಟ್ಟೆ)",
      "artisan.pricePlaceholder": "₹ ಬೆಲೆ (ಉದಾ., 1450)",
      "artisan.mainPhoto": "ಮುಖ್ಯ ಫೋಟೋ",
      "artisan.sidePhoto": "ಪಕ್ಕದ ಫೋಟೋ (ಐಚ್ಛಿಕ)",
      "artisan.backPhoto": "ಹಿಂಭಾಗದ ಫೋಟೋ (ಐಚ್ಛಿಕ)",
      "artisan.previewAlt": "ಆಯ್ದ ಕರಕುಶಲದ ಪೂರ್ವವೀಕ್ಷಣೆ",
      "artisan.publish": "ಕರಕುಶಲವನ್ನು ಪ್ರದರ್ಶನಕ್ಕೆ ಪ್ರಕಟಿಸಿ",
      "artisan.signinRequired": "ಉತ್ಪನ್ನ ಪ್ರಕಟಿಸಲು ಕುಶಲಕರ್ಮಿ ಖಾತೆಯಿಂದ ಸೈನ್ ಇನ್ ಮಾಡಿ.",
      "artisan.invalidPhoto": "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಚಿತ್ರ ಫೈಲ್ ಆಯ್ಕೆಮಾಡಿ.",
      "artisan.photoReady": "ಫೋಟೋ ಪ್ರಕಟಿಸಲು ಸಿದ್ಧವಾಗಿದೆ.",
      "artisan.anglePhotoReady": "{angle} ಫೋಟೋ ಸಿದ್ಧವಾಗಿದೆ.",
      "artisan.photoProcessingFailed": "ಆಯ್ದ ಫೋಟೋವನ್ನು ಸಿದ್ಧಪಡಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಬೇರೆ ಫೋಟೋ ಆಯ್ಕೆಮಾಡಿ.",
      "artisan.productNameRequired": "ದಯವಿಟ್ಟು ಉತ್ಪನ್ನದ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
      "artisan.nameRequired": "ದಯವಿಟ್ಟು ಕುಶಲಕರ್ಮಿಯ ಹೆಸರು ಮತ್ತು ಪ್ರದೇಶ ನಮೂದಿಸಿ.",
      "artisan.categoryRequired": "ದಯವಿಟ್ಟು ಉತ್ಪನ್ನದ ವರ್ಗ ನಮೂದಿಸಿ.",
      "artisan.priceRequired": "ದಯವಿಟ್ಟು ₹0 ಕ್ಕಿಂತ ಹೆಚ್ಚಿನ ಬೆಲೆ ನಮೂದಿಸಿ.",
      "artisan.waitingMainPhoto": "ಮುಖ್ಯ ಫೋಟೋ ಸಿದ್ಧವಾಗುವವರೆಗೆ ಕಾಯಿರಿ.",
      "artisan.waitingAnglePhotos": "ಆಯ್ದ ಕೋನದ ಫೋಟೋಗಳು ಸಿದ್ಧವಾಗುವವರೆಗೆ ಕಾಯಿರಿ.",
      "artisan.supabaseMissing": "Supabase ಸಂರಚಿಸಿಲ್ಲ. index.html ನಲ್ಲಿನ URL ಮತ್ತು publishable key ಪರಿಶೀಲಿಸಿ.",
      "artisan.publishing": "ಫೋಟೋಗಳನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ KalaSetu ನಲ್ಲಿ ಪ್ರಕಟಿಸಲಾಗುತ್ತಿದೆ...",
      "artisan.published": "{title} ಅನ್ನು ಪ್ರದರ್ಶನಕ್ಕೆ ಪ್ರಕಟಿಸಲಾಗಿದೆ.",
      "artisan.publishFailed": "ಉತ್ಪನ್ನವನ್ನು ಪ್ರಕಟಿಸಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      "artisans.tag": "ಕಲಾವಿದರನ್ನು ಭೇಟಿ ಮಾಡಿ",
      "artisans.title": "ನಮ್ಮ ಕುಶಲಕರ್ಮಿಗಳನ್ನು ಭೇಟಿ ಮಾಡಿ",
      "artisans.copy1": "ಪ್ರತಿ KalaSetu ಕಲಾಕೃತಿಯ ಹಿಂದೆ ತಲೆಮಾರುಗಳ ಜ್ಞಾನ, ಸೃಜನಶೀಲತೆ ಮತ್ತು ಸಾಂಸ್ಕೃತಿಕ ಗುರುತನ್ನು ಮುಂದುವರಿಸುವ ನಿಪುಣ ಕುಶಲಕರ್ಮಿ ಇದ್ದಾರೆ.",
      "artisans.copy2": "ಭಾರತದಾದ್ಯಂತದ ಕರಕುಶಲಕಾರರೊಂದಿಗೆ ನೇರವಾಗಿ ಕೆಲಸ ಮಾಡಿ ಅವರ ಕಲೆಯನ್ನು ಗೌರವಿಸುವ ಮತ್ತು ಜೀವನೋಪಾಯವನ್ನು ಬೆಂಬಲಿಸುವ ಪಾರದರ್ಶಕ ಮಾರುಕಟ್ಟೆ ನಿರ್ಮಿಸುತ್ತೇವೆ.",
      "artisans.button": "ಅವರ ಕಥೆಗಳನ್ನು ತಿಳಿಯಿರಿ",
      "about.tag": "ನಮ್ಮ ಉದ್ದೇಶ",
      "about.title": "KalaSetu ಬಗ್ಗೆ",
      "about.copy1": "KalaSetu ಕಲೆ ಮತ್ತು ಸಮುದಾಯದ ನಡುವಿನ ಸೇತುವೆ. ಸಾಂಪ್ರದಾಯಿಕ ಕೌಶಲ್ಯಗಳನ್ನು ಉಳಿಸುತ್ತಾ, ಸ್ವತಂತ್ರ ಭಾರತೀಯ ಕುಶಲಕರ್ಮಿಗಳನ್ನು ಗ್ರಾಹಕರೊಂದಿಗೆ ಸಂಪರ್ಕಿಸುತ್ತೇವೆ.",
      "about.copy2": "ಪ್ರತಿ ಖರೀದಿಯೂ ಮಾನವ ಸೃಜನಶೀಲತೆ, ಜವಾಬ್ದಾರಿಯುತ ತಯಾರಿಕೆ ಮತ್ತು ಭಾರತದ ಕರಕುಶಲ ಪರಂಪರೆಯನ್ನು ಗೌರವಿಸುತ್ತದೆ.",
      "contact.tag": "ಸಂಪರ್ಕಿಸಿ",
      "contact.title": "KalaSetu ಜೊತೆ ಸಂಪರ್ಕಿಸಿ",
      "contact.copy": "ಕರಕುಶಲ, ಕುಶಲಕರ್ಮಿ ಅಥವಾ ವಿಶೇಷ ಆರ್ಡರ್ ಕುರಿತು ಪ್ರಶ್ನೆಗಳಿವೆಯೇ? ನಮ್ಮ ತಂಡ ಸಹಾಯಕ್ಕೆ ಸಿದ್ಧವಿದೆ.",
      "contact.emailLabel": "ಇಮೇಲ್:",
      "contact.phoneLabel": "ದೂರವಾಣಿ:",
      "contact.locationLabel": "ಸ್ಥಳ:",
      "contact.location": "ಜೈಪುರ, ರಾಜಸ್ಥಾನ, ಭಾರತ",
      "contact.send": "ಸಂದೇಶ ಕಳುಹಿಸಿ",
      "contact.nameRequired": "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.",
      "contact.emailRequired": "ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.",
      "contact.emailInvalid": "ದಯವಿಟ್ಟು ಮಾನ್ಯವಾದ ಇಮೇಲ್ ವಿಳಾಸ ನಮೂದಿಸಿ.",
      "contact.messageRequired": "ದಯವಿಟ್ಟು ಸಂದೇಶ ನಮೂದಿಸಿ.",
      "contact.mailReady": "ಕಳುಹಿಸಲು ಸಿದ್ಧವಾದ ಸಂದೇಶದೊಂದಿಗೆ ನಿಮ್ಮ ಇಮೇಲ್ ಆಪ್ ತೆರೆಯುತ್ತದೆ. ತೆರೆಯದಿದ್ದರೆ hello@kalasetu.com ಗೆ ಇಮೇಲ್ ಮಾಡಿ.",
      "contact.mailFailed": "ಇಮೇಲ್ ಆಪ್ ತೆರೆಯಲಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು hello@kalasetu.com ಗೆ ನೇರವಾಗಿ ಇಮೇಲ್ ಮಾಡಿ.",
      "footer.tagline": "ಕೈಗಳನ್ನು ಬೆಸೆಯಿರಿ, ಪರಂಪರೆಯನ್ನು ಉಳಿಸಿ.",
      "footer.navigation": "ಅಡಿಪಾದದ ನ್ಯಾವಿಗೇಶನ್",
      "footer.explore": "ಅನ್ವೇಷಿಸಿ",
      "footer.products": "ಆಯ್ದ ಉತ್ಪನ್ನಗಳು",
      "footer.copyright": "© 2026 KalaSetu. ಎಲ್ಲಾ ಹಕ್ಕುಗಳನ್ನು ಕಾಯ್ದಿರಿಸಲಾಗಿದೆ.",
      "cart.heading": "ನಿಮ್ಮ ಕಾರ್ಟ್",
      "cart.close": "ಕಾರ್ಟ್ ಮುಚ್ಚಿ",
      "cart.total": "ಒಟ್ಟು",
      "cart.empty": "ನಿಮ್ಮ ಕಾರ್ಟ್ ಖಾಲಿಯಾಗಿದೆ.",
      "cart.each": "ಪ್ರತಿಯೊಂದಕ್ಕೆ ₹{price}",
      "cart.decrease": "{item} ಪ್ರಮಾಣ ಕಡಿಮೆಮಾಡಿ",
      "cart.increase": "{item} ಪ್ರಮಾಣ ಹೆಚ್ಚಿಸಿ",
      "cart.remove": "ತೆಗೆದುಹಾಕಿ",
      "cart.proceed": "ಚೆಕ್‌ಔಟ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ",
      "checkout.brand": "KalaSetu ಚೆಕ್‌ಔಟ್",
      "checkout.title": "ವಿತರಣೆಯ ವಿವರಗಳು",
      "checkout.close": "ಚೆಕ್‌ಔಟ್ ಮುಚ್ಚಿ",
      "checkout.customerName": "ಗ್ರಾಹಕರ ಹೆಸರು",
      "checkout.address": "ವಿತರಣೆಯ ವಿಳಾಸ",
      "checkout.paymentMethod": "ಪಾವತಿ ವಿಧಾನ",
      "checkout.cod": "ವಸ್ತು ಬಂದಾಗ ಪಾವತಿಸಿ",
      "checkout.online": "ಡೆಮೊ UPI / ಆನ್‌ಲೈನ್",
      "checkout.summary": "ಆರ್ಡರ್ ಸಾರಾಂಶ",
      "checkout.placeOrder": "ಆರ್ಡರ್ ಮಾಡಿ",
      "checkout.addBefore": "ಚೆಕ್‌ಔಟ್‌ಗೆ ಮೊದಲು ಕಾರ್ಟ್‌ಗೆ ಒಂದು ವಸ್ತು ಸೇರಿಸಿ.",
      "checkout.placing": "ಆರ್ಡರ್ ಮಾಡಲಾಗುತ್ತಿದೆ...",
      "checkout.saving": "ನಿಮ್ಮ ಆರ್ಡರ್ ಉಳಿಸಲಾಗುತ್ತಿದೆ...",
      "checkout.success": "ಆರ್ಡರ್ {id} ಯಶಸ್ವಿಯಾಗಿ ಮಾಡಲಾಗಿದೆ. ಒಟ್ಟು: ₹{total}.",
      "checkout.failed": "ಆರ್ಡರ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
      "common.cancel": "ರದ್ದುಮಾಡಿ"
    },
    ml: {
      "language.label": "ഭാഷ",
      "language.select": "ഭാഷ തിരഞ്ഞെടുക്കുക",
      "auth.accessibleLabel": "KalaSetu അക്കൗണ്ട് പ്രവേശനം",
      "auth.visualAlt": "സൂര്യപ്രകാശമുള്ള കരകൗശല സ്റ്റുഡിയോയിലെ കൈകൊണ്ട് നിർമ്മിച്ച മൺപാത്രങ്ങൾ",
      "auth.homeLabel": "KalaSetu ഹോം",
      "auth.tagline": "കൈകൊണ്ട് നിർമ്മിച്ച ഇന്ത്യയുടെ ജീവിക്കുന്ന ഇടം",
      "auth.madeSlowly": "സാവധാനം നിർമ്മിച്ചത്.",
      "auth.meantToStay": "നീണ്ടുനിൽക്കാൻ.",
      "auth.visualCopy": "അർത്ഥവത്തായ വസ്തുക്കൾ സൃഷ്ടിക്കുന്ന കരകൗശലക്കാരെ പരിചയപ്പെടൂ; അവരുടെ കഥകൾ ദൈനംദിന ജീവിതത്തിലേക്ക് കൊണ്ടുവരൂ.",
      "auth.note": "ഓരോ കരകൗശലത്തിനും ഒരു നാടും ഒരാളും ഒരു കാഴ്ചപ്പാടുമുണ്ട്.",
      "auth.imageCredit": "കൈകളാൽ തീർത്തത് · ഹൃദയത്തോടെ പങ്കിട്ടത്",
      "auth.welcome": "KALASETUവിലേക്ക് സ്വാഗതം",
      "auth.signinHeading": "നിങ്ങളുടെ അക്കൗണ്ടിൽ സൈൻ ഇൻ ചെയ്യുക",
      "auth.signupHeading": "നിങ്ങളുടെ അക്കൗണ്ട് സൃഷ്ടിക്കുക",
      "auth.intro": "സ്വതന്ത്ര ഇന്ത്യൻ കരകൗശലക്കാരുമായുള്ള നിങ്ങളുടെ യാത്ര തുടരൂ.",
      "auth.modeLabel": "സൈൻ ഇൻ അല്ലെങ്കിൽ അക്കൗണ്ട് സൃഷ്ടിക്കൽ തിരഞ്ഞെടുക്കുക",
      "auth.signin": "സൈൻ ഇൻ",
      "auth.createAccount": "അക്കൗണ്ട് സൃഷ്ടിക്കുക",
      "auth.joiningAs": "ഞാൻ ചേരുന്നത്",
      "auth.customer": "ഉപഭോക്താവ്",
      "auth.customerHint": "കണ്ടെത്തി തിരഞ്ഞെടുക്കൂ",
      "auth.artisan": "കരകൗശലക്കാരൻ",
      "auth.artisanHint": "നിങ്ങളുടെ കരകൗശലം പങ്കിടൂ",
      "auth.emailLabel": "ഇമെയിൽ വിലാസം",
      "auth.emailPlaceholder": "you@example.com",
      "auth.passwordPlaceholder": "കുറഞ്ഞത് 6 അക്ഷരങ്ങൾ",
      "auth.footnote": "നിങ്ങളുടെ പങ്ക് KalaSetu അക്കൗണ്ടിൽ സൂക്ഷിക്കുന്നു. മറ്റൊരു അക്കൗണ്ട് സൃഷ്ടിച്ചോ അതിൽ സൈൻ ഇൻ ചെയ്തോ പങ്ക് മാറ്റാം.",
      "auth.panelFooter": "ശ്രദ്ധയോടെ നിർമ്മിച്ച വസ്തുക്കളുടെ ഹൃദയസ്പർശിയായ വിപണി.",
      "auth.signout": "സൈൻ ഔട്ട്",
      "auth.customerAccount": "ഉപഭോക്തൃ അക്കൗണ്ട്",
      "auth.artisanAccount": "കരകൗശല അക്കൗണ്ട്",
      "auth.accountRoleNote": "{role} · അക്കൗണ്ടിലെ പങ്കാണ് ബാധകം",
      "auth.unavailable": "പ്രാമാണീകരണം ലഭ്യമല്ല. Supabase ക്രമീകരണം പരിശോധിക്കുക.",
      "auth.accountCreated": "അക്കൗണ്ട് സൃഷ്ടിച്ചു. ഇമെയിൽ സ്ഥിരീകരിച്ച ശേഷം സൈൻ ഇൻ ചെയ്യുക.",
      "auth.signinProgress": "സൈൻ ഇൻ ചെയ്യുന്നു...",
      "auth.signupProgress": "അക്കൗണ്ട് സൃഷ്ടിക്കുന്നു...",
      "auth.signedOut": "നിങ്ങൾ സൈൻ ഔട്ട് ചെയ്തു.",
      "auth.restoreFailed": "നിങ്ങളുടെ സെഷൻ പുനഃസ്ഥാപിക്കാനായില്ല. വീണ്ടും സൈൻ ഇൻ ചെയ്യുക.",
      "auth.failed": "പ്രാമാണീകരിക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.",
      "form.name": "പേര്",
      "form.email": "ഇമെയിൽ",
      "form.password": "പാസ്‌വേഡ്",
      "form.message": "സന്ദേശം",
      "form.phone": "ഫോൺ",
      "form.city": "നഗരം",
      "form.state": "സംസ്ഥാനം",
      "form.pin": "പിൻകോഡ്",
      "form.optional": "(ഐച്ഛികം)",
      "nav.sidebar": "KalaSetu സൈഡ്‌ബാർ",
      "nav.primary": "പ്രധാന നാവിഗേഷൻ",
      "nav.home": "ഹോം",
      "nav.shop": "എല്ലാ ഉൽപ്പന്നങ്ങളും",
      "nav.categories": "വിഭാഗങ്ങൾ",
      "nav.studio": "കരകൗശല സ്റ്റുഡിയോ",
      "nav.artisans": "കരകൗശലക്കാർ",
      "nav.about": "ഞങ്ങളെക്കുറിച്ച്",
      "nav.contact": "ബന്ധപ്പെടുക",
      "nav.search": "തിരയുക",
      "nav.cart": "കാർട്ട്",
      "hero.tag": "കൈകളെ ബന്ധിപ്പിച്ച് പൈതൃകം കാക്കൂ",
      "hero.title": "കൈകൊണ്ട് നിർമ്മിച്ച ഇന്ത്യയുടെ സൗന്ദര്യം കണ്ടെത്തൂ",
      "hero.copy": "പ്രാദേശിക കരകൗശലക്കാരുടെ ആവേശവും സൃഷ്ടിപരതയും പാരമ്പര്യ നൈപുണ്യവും ചേർന്ന അപൂർവ കരകൗശലങ്ങൾ കാണൂ.",
      "hero.explore": "കരകൗശലങ്ങൾ കാണൂ",
      "hero.meet": "കരകൗശലക്കാരെ പരിചയപ്പെടൂ",
      "hero.caption": "ശ്രദ്ധയോടെ നിർമ്മിച്ച കാലാതീത കരകൗശലം",
      "hero.handFinished": "100% കൈകൊണ്ട് പൂർത്തിയാക്കിയത്",
      "hero.directArtisan": "നേരിട്ടുള്ള കരകൗശല നിർമ്മിതി",
      "hero.salesMeta": "1 ഓർഡർ • 1 യൂണിറ്റ് വിറ്റു",
      "categories.tag": "ശേഖരം കാണൂ",
      "categories.title": "തിരഞ്ഞെടുത്ത വിഭാഗങ്ങൾ",
      "categories.copy": "ദൈനംദിന ആവശ്യങ്ങൾ മുതൽ കാലാതീത അലങ്കാരം വരെ ഇന്ത്യൻ കരകൗശലത്തിന്റെ അമൂല്യ രൂപങ്ങൾ കണ്ടെത്തൂ.",
      "categories.explore": "ശേഖരം കാണൂ",
      "category.pottery": "മൺപാത്രങ്ങളും സെറാമിക്സും",
      "category.textiles": "കൈത്തറി തുണിത്തരങ്ങൾ",
      "category.woodwork": "മരകരകൗശലം",
      "products.tag": "നിങ്ങൾക്കായി തിരഞ്ഞെടുത്തത്",
      "products.title": "തിരഞ്ഞെടുത്ത ഉൽപ്പന്നങ്ങൾ",
      "products.copy": "പൈതൃകവും ഊഷ്മളതയും വീട്ടിലെത്തിക്കുന്ന യഥാർത്ഥ കൈകൊണ്ട് നിർമ്മിച്ച വസ്തുക്കൾ.",
      "products.searchLabel": "ഉൽപ്പന്നങ്ങൾ തിരയുക",
      "products.searchPlaceholder": "മൺപാത്രം അല്ലെങ്കിൽ തുണിത്തരം എന്ന് തിരയൂ",
      "products.filterLabel": "കരകൗശലം വിഭാഗമനുസരിച്ച് ഫിൽട്ടർ ചെയ്യുക",
      "products.empty": "നിങ്ങളുടെ തിരയലിന് അനുയോജ്യമായ ഉൽപ്പന്നങ്ങളില്ല.",
      "filter.all": "എല്ലാം",
      "filter.pottery": "മൺപാത്രം",
      "filter.textiles": "തുണിത്തരങ്ങൾ",
      "filter.woodwork": "മരപ്പണി",
      "filter.metalwork": "ലോഹപ്പണി",
      "product.add": "കാർട്ടിൽ ചേർക്കുക",
      "product.buy": "ഇപ്പോൾ വാങ്ങുക",
      "product.added": "ചേർത്തു!",
      "product.addedToCart": "കാർട്ടിൽ ചേർത്തു",
      "product.by": "{name} നിർമ്മിച്ചത്",
      "product.close": "ഉൽപ്പന്ന വിശദാംശങ്ങൾ അടയ്ക്കുക",
      "product.angleLabel": "ഉൽപ്പന്ന ചിത്രത്തിന്റെ കോണം",
      "product.front": "മുൻവശം",
      "product.side": "വശം",
      "product.back": "പിൻവശം",
      "product.viewAlt": "{title} - {angle} കാഴ്ച",
      "product.handFinished": "100% കൈകൊണ്ട് പൂർത്തിയാക്കിയത്",
      "product.authenticityNote": "ഗ്ലേസിലോ നെയ്ത്തിലോ മരത്തിന്റെ നാരുകളിലോ ഉള്ള ചെറിയ വ്യത്യാസങ്ങൾ യഥാർത്ഥ കൈപ്പണിയുടെ അടയാളമാണ്; കുറവുകളല്ല.",
      "artisan.title": "കരകൗശല സ്റ്റുഡിയോ — കൈകൊണ്ട് നിർമ്മിച്ച ഉൽപ്പന്നം ചേർക്കുക",
      "artisan.productPlaceholder": "ഉൽപ്പന്നത്തിന്റെ പേര് (ഉദാ., കൈകൊണ്ട് വരച്ച ടെറാക്കോട്ട ചെടിച്ചട്ടി)",
      "artisan.namePlaceholder": "നിങ്ങളുടെ പേരും പ്രദേശവും (ഉദാ., മീരാ ദേവി, കച്ച്)",
      "artisan.originPlaceholder": "ഉദാ., ഖുർജയിൽ നദിമണ്ണ് ഉപയോഗിച്ച് കൈകൊണ്ട് നിർമ്മിച്ചത്",
      "artisan.categoryPlaceholder": "വിഭാഗം (ഉദാ., മൺപാത്രം, തുണിത്തരങ്ങൾ)",
      "artisan.pricePlaceholder": "₹ വില (ഉദാ., 1450)",
      "artisan.mainPhoto": "പ്രധാന ചിത്രം",
      "artisan.sidePhoto": "വശത്തെ ചിത്രം (ഐച്ഛികം)",
      "artisan.backPhoto": "പിൻവശത്തെ ചിത്രം (ഐച്ഛികം)",
      "artisan.previewAlt": "തിരഞ്ഞെടുത്ത കരകൗശലത്തിന്റെ പ്രിവ്യൂ",
      "artisan.publish": "കരകൗശലം പ്രദർശനത്തിൽ പ്രസിദ്ധീകരിക്കുക",
      "artisan.signinRequired": "ഉൽപ്പന്നങ്ങൾ പ്രസിദ്ധീകരിക്കാൻ കരകൗശല അക്കൗണ്ടിൽ സൈൻ ഇൻ ചെയ്യുക.",
      "artisan.invalidPhoto": "സാധുവായ ഇമേജ് ഫയൽ തിരഞ്ഞെടുക്കുക.",
      "artisan.photoReady": "ചിത്രം പ്രസിദ്ധീകരിക്കാൻ തയ്യാറാണ്.",
      "artisan.anglePhotoReady": "{angle} ചിത്രം തയ്യാറാണ്.",
      "artisan.photoProcessingFailed": "തിരഞ്ഞെടുത്ത ചിത്രം തയ്യാറാക്കാനായില്ല. മറ്റൊരു ചിത്രം തിരഞ്ഞെടുക്കുക.",
      "artisan.productNameRequired": "ഉൽപ്പന്നത്തിന്റെ പേര് നൽകുക.",
      "artisan.nameRequired": "കരകൗശലക്കാരന്റെ പേരും പ്രദേശവും നൽകുക.",
      "artisan.categoryRequired": "ഉൽപ്പന്ന വിഭാഗം നൽകുക.",
      "artisan.priceRequired": "₹0-ൽ കൂടുതലുള്ള വില നൽകുക.",
      "artisan.waitingMainPhoto": "പ്രധാന ചിത്രം തയ്യാറാകുന്നതുവരെ കാത്തിരിക്കുക.",
      "artisan.waitingAnglePhotos": "തിരഞ്ഞെടുത്ത കോണിലുള്ള ചിത്രങ്ങൾ തയ്യാറാകുന്നതുവരെ കാത്തിരിക്കുക.",
      "artisan.supabaseMissing": "Supabase ക്രമീകരിച്ചിട്ടില്ല. index.html-ലെ URLയും publishable keyയും പരിശോധിക്കുക.",
      "artisan.publishing": "ചിത്രങ്ങൾ അപ്‌ലോഡ് ചെയ്ത് KalaSetuയിൽ പ്രസിദ്ധീകരിക്കുന്നു...",
      "artisan.published": "{title} പ്രദർശനത്തിൽ പ്രസിദ്ധീകരിച്ചു.",
      "artisan.publishFailed": "ഉൽപ്പന്നം പ്രസിദ്ധീകരിക്കാനായില്ല. വീണ്ടും ശ്രമിക്കുക.",
      "artisans.tag": "സൃഷ്ടാക്കളെ പരിചയപ്പെടൂ",
      "artisans.title": "ഞങ്ങളുടെ കരകൗശലക്കാരെ പരിചയപ്പെടൂ",
      "artisans.copy1": "ഓരോ KalaSetu സൃഷ്ടിക്കും പിന്നിൽ തലമുറകളുടെ അറിവും സൃഷ്ടിപരതയും സാംസ്കാരിക സ്വത്വവും കൈമാറുന്ന കഴിവുറ്റ കരകൗശലക്കാരനുണ്ട്.",
      "artisans.copy2": "ഇന്ത്യയിലുടനീളമുള്ള കരകൗശലക്കാരുമായി നേരിട്ട് പ്രവർത്തിച്ച് അവരുടെ സൃഷ്ടികളെ ആദരിക്കുകയും ഉപജീവനത്തെ പിന്തുണയ്ക്കുകയും ചെയ്യുന്ന സുതാര്യ വിപണി സൃഷ്ടിക്കുന്നു.",
      "artisans.button": "അവരുടെ കഥകൾ അറിയൂ",
      "about.tag": "ഞങ്ങളുടെ ലക്ഷ്യം",
      "about.title": "KalaSetuയെക്കുറിച്ച്",
      "about.copy1": "KalaSetu കലയും സമൂഹവും തമ്മിലുള്ള പാലമാണ്. പാരമ്പര്യ നൈപുണ്യം സംരക്ഷിച്ചുകൊണ്ട് സ്വതന്ത്ര ഇന്ത്യൻ കരകൗശലക്കാരെ ഉപഭോക്താക്കളുമായി ബന്ധിപ്പിക്കുന്നു.",
      "about.copy2": "ഓരോ വാങ്ങലും മനുഷ്യസൃഷ്ടിപരതയെയും ഉത്തരവാദിത്തമുള്ള നിർമ്മാണത്തെയും ഇന്ത്യൻ കരകൗശല പൈതൃകത്തെയും ആദരിക്കുന്നു.",
      "contact.tag": "ബന്ധപ്പെടൂ",
      "contact.title": "KalaSetuയുമായി ബന്ധപ്പെടൂ",
      "contact.copy": "കരകൗശലം, കരകൗശലക്കാരൻ, അല്ലെങ്കിൽ പ്രത്യേക ഓർഡർ സംബന്ധിച്ച് ചോദ്യങ്ങളുണ്ടോ? ഞങ്ങളുടെ സംഘം സഹായിക്കും.",
      "contact.emailLabel": "ഇമെയിൽ:",
      "contact.phoneLabel": "ഫോൺ:",
      "contact.locationLabel": "സ്ഥലം:",
      "contact.location": "ജയ്പൂർ, രാജസ്ഥാൻ, ഇന്ത്യ",
      "contact.send": "സന്ദേശം അയയ്ക്കുക",
      "contact.nameRequired": "നിങ്ങളുടെ പേര് നൽകുക.",
      "contact.emailRequired": "നിങ്ങളുടെ ഇമെയിൽ വിലാസം നൽകുക.",
      "contact.emailInvalid": "സാധുവായ ഇമെയിൽ വിലാസം നൽകുക.",
      "contact.messageRequired": "സന്ദേശം നൽകുക.",
      "contact.mailReady": "അയയ്ക്കാൻ തയ്യാറായ സന്ദേശത്തോടെ നിങ്ങളുടെ ഇമെയിൽ ആപ്പ് തുറക്കും. തുറന്നില്ലെങ്കിൽ hello@kalasetu.com-ലേക്ക് ഇമെയിൽ ചെയ്യുക.",
      "contact.mailFailed": "ഇമെയിൽ ആപ്പ് തുറക്കാനായില്ല. hello@kalasetu.com-ലേക്ക് നേരിട്ട് ഇമെയിൽ ചെയ്യുക.",
      "footer.tagline": "കൈകളെ ബന്ധിപ്പിച്ച് പൈതൃകം കാക്കൂ.",
      "footer.navigation": "അടിക്കുറിപ്പ് നാവിഗേഷൻ",
      "footer.explore": "പര്യവേക്ഷണം",
      "footer.products": "തിരഞ്ഞെടുത്ത ഉൽപ്പന്നങ്ങൾ",
      "footer.copyright": "© 2026 KalaSetu. എല്ലാ അവകാശങ്ങളും സംരക്ഷിതം.",
      "cart.heading": "നിങ്ങളുടെ കാർട്ട്",
      "cart.close": "കാർട്ട് അടയ്ക്കുക",
      "cart.total": "ആകെ",
      "cart.empty": "നിങ്ങളുടെ കാർട്ട് ശൂന്യമാണ്.",
      "cart.each": "ഒന്നിന് ₹{price}",
      "cart.decrease": "{item} അളവ് കുറയ്ക്കുക",
      "cart.increase": "{item} അളവ് കൂട്ടുക",
      "cart.remove": "നീക്കംചെയ്യുക",
      "cart.proceed": "ചെക്ക്ഔട്ടിലേക്ക് പോകുക",
      "checkout.brand": "KalaSetu ചെക്ക്ഔട്ട്",
      "checkout.title": "വിതരണ വിവരങ്ങൾ",
      "checkout.close": "ചെക്ക്ഔട്ട് അടയ്ക്കുക",
      "checkout.customerName": "ഉപഭോക്താവിന്റെ പേര്",
      "checkout.address": "വിതരണ വിലാസം",
      "checkout.paymentMethod": "പണമടയ്ക്കുന്ന രീതി",
      "checkout.cod": "ലഭിക്കുമ്പോൾ പണമടയ്ക്കുക",
      "checkout.online": "ഡെമോ UPI / ഓൺലൈൻ",
      "checkout.summary": "ഓർഡർ സംഗ്രഹം",
      "checkout.placeOrder": "ഓർഡർ നൽകുക",
      "checkout.addBefore": "ചെക്ക്ഔട്ടിന് മുമ്പ് കാർട്ടിൽ ഒരു ഇനം ചേർക്കുക.",
      "checkout.placing": "ഓർഡർ നൽകുന്നു...",
      "checkout.saving": "നിങ്ങളുടെ ഓർഡർ സേവ് ചെയ്യുന്നു...",
      "checkout.success": "ഓർഡർ {id} വിജയകരമായി നൽകി. ആകെ: ₹{total}.",
      "checkout.failed": "ഓർഡർ നൽകാനായില്ല. വീണ്ടും ശ്രമിക്കുക.",
      "common.cancel": "റദ്ദാക്കുക"
    },
    mr: {
      "language.label": "भाषा",
      "language.select": "भाषा निवडा",
      "auth.accessibleLabel": "KalaSetu खात्यात प्रवेश",
      "auth.visualAlt": "उन्हाने उजळलेल्या कारागिराच्या स्टुडिओतील हाताने बनवलेली मातीची भांडी",
      "auth.homeLabel": "KalaSetu मुखपृष्ठ",
      "auth.tagline": "हातांनी घडवलेल्या भारताचे जिवंत घर",
      "auth.madeSlowly": "हळुवारपणे घडवलेले.",
      "auth.meantToStay": "दीर्घकाळ टिकण्यासाठी.",
      "auth.visualCopy": "अर्थपूर्ण वस्तू घडवणाऱ्या कारागिरांना भेटा आणि त्यांच्या कथा रोजच्या आयुष्यात आणा.",
      "auth.note": "प्रत्येक कलाकृतीत एक ठिकाण, एक व्यक्ती आणि एक वेगळी दृष्टी असते.",
      "auth.imageCredit": "हातांनी घडवलेले · मनापासून वाटलेले",
      "auth.welcome": "KALASETU मध्ये स्वागत",
      "auth.signinHeading": "तुमच्या खात्यात साइन इन करा",
      "auth.signupHeading": "तुमचे खाते तयार करा",
      "auth.intro": "स्वतंत्र भारतीय कारागिरांसोबतचा तुमचा प्रवास पुढे सुरू ठेवा.",
      "auth.modeLabel": "साइन इन किंवा खाते तयार करणे निवडा",
      "auth.signin": "साइन इन",
      "auth.createAccount": "खाते तयार करा",
      "auth.joiningAs": "मी या भूमिकेत सहभागी होत आहे",
      "auth.customer": "ग्राहक",
      "auth.customerHint": "शोधा आणि निवडा",
      "auth.artisan": "कारागीर",
      "auth.artisanHint": "तुमची कला वाटा",
      "auth.emailLabel": "ईमेल पत्ता",
      "auth.emailPlaceholder": "you@example.com",
      "auth.passwordPlaceholder": "किमान 6 अक्षरे",
      "auth.footnote": "तुमची भूमिका KalaSetu खात्यात जतन केली जाते. दुसरे खाते तयार करून किंवा त्यात साइन इन करून भूमिका बदलता येते.",
      "auth.panelFooter": "काळजीपूर्वक घडवलेल्या वस्तूंची मनापासून जपणूक करणारी बाजारपेठ.",
      "auth.signout": "साइन आउट",
      "auth.customerAccount": "ग्राहक खाते",
      "auth.artisanAccount": "कारागीर खाते",
      "auth.accountRoleNote": "{role} खाते · भूमिका खात्यात ठरवलेली आहे",
      "auth.unavailable": "प्रमाणीकरण उपलब्ध नाही. Supabase संरचना तपासा.",
      "auth.accountCreated": "खाते तयार झाले. ईमेलची पुष्टी करा, नंतर साइन इन करा.",
      "auth.signinProgress": "साइन इन सुरू आहे...",
      "auth.signupProgress": "खाते तयार होत आहे...",
      "auth.signedOut": "तुम्ही साइन आउट केले आहे.",
      "auth.restoreFailed": "तुमचे सत्र पुनर्संचयित करता आले नाही. कृपया पुन्हा साइन इन करा.",
      "auth.failed": "प्रमाणीकरण करता आले नाही. कृपया पुन्हा प्रयत्न करा.",
      "form.name": "नाव",
      "form.email": "ईमेल",
      "form.password": "पासवर्ड",
      "form.message": "संदेश",
      "form.phone": "फोन",
      "form.city": "शहर",
      "form.state": "राज्य",
      "form.pin": "पिन कोड",
      "form.optional": "(ऐच्छिक)",
      "nav.sidebar": "KalaSetu साइडबार",
      "nav.primary": "मुख्य नेव्हिगेशन",
      "nav.home": "मुखपृष्ठ",
      "nav.shop": "सर्व उत्पादने",
      "nav.categories": "विभाग",
      "nav.studio": "कारागीर स्टुडिओ",
      "nav.artisans": "कारागीर",
      "nav.about": "आमच्याविषयी",
      "nav.contact": "संपर्क",
      "nav.search": "शोधा",
      "nav.cart": "कार्ट",
      "hero.tag": "हातांना जोडूया, वारसा जपूया",
      "hero.title": "हातांनी घडवलेल्या भारताचे सौंदर्य शोधा",
      "hero.copy": "स्थानिक कारागिरांच्या आवडीने, कल्पकतेने आणि पारंपरिक कौशल्याने बनवलेल्या खास हस्तकला पाहा.",
      "hero.explore": "हस्तकला पाहा",
      "hero.meet": "आमच्या कारागिरांना भेटा",
      "hero.caption": "विचारपूर्वक घडवलेली कालातीत कला",
      "hero.handFinished": "100% हाताने पूर्ण केलेले",
      "hero.directArtisan": "थेट कारागिरांकडून",
      "hero.salesMeta": "१ ऑर्डर • १ युनिट विकले",
      "categories.tag": "संग्रह पाहा",
      "categories.title": "निवडक विभाग",
      "categories.copy": "दैनंदिन गरजांपासून कालातीत सजावटीपर्यंत भारतीय हस्तकलेचे अनमोल प्रकार शोधा.",
      "categories.explore": "संग्रह पाहा",
      "category.pottery": "मातीची भांडी आणि सिरॅमिक",
      "category.textiles": "हातमागाचे वस्त्र",
      "category.woodwork": "लाकडी हस्तकला",
      "products.tag": "तुमच्यासाठी निवडलेले",
      "products.title": "निवडक उत्पादने",
      "products.copy": "तुमच्या घरात वारसा आणि ऊब आणणाऱ्या अस्सल, हाताने बनवलेल्या वस्तू.",
      "products.searchLabel": "उत्पादने शोधा",
      "products.searchPlaceholder": "मातीची भांडी किंवा वस्त्र शोधा",
      "products.filterLabel": "हस्तकला विभागानुसार गाळा",
      "products.empty": "तुमच्या शोधाशी जुळणारे उत्पादन नाही.",
      "filter.all": "सर्व",
      "filter.pottery": "मातीची भांडी",
      "filter.textiles": "वस्त्र",
      "filter.woodwork": "लाकूडकाम",
      "filter.metalwork": "धातुकाम",
      "product.add": "कार्टमध्ये जोडा",
      "product.buy": "आता खरेदी करा",
      "product.added": "जोडले!",
      "product.addedToCart": "कार्टमध्ये जोडले",
      "product.by": "{name} यांनी बनवले",
      "product.close": "उत्पादनाचा तपशील बंद करा",
      "product.angleLabel": "उत्पादनाच्या छायाचित्राचा कोन",
      "product.front": "समोर",
      "product.side": "बाजू",
      "product.back": "मागे",
      "product.viewAlt": "{title} - {angle} दृश्य",
      "product.handFinished": "100% हाताने पूर्ण केलेले",
      "product.authenticityNote": "ग्लेझ, विणकाम किंवा लाकडाच्या धाग्यातील छोटे फरक हे अस्सल हातकामाचे लक्षण आहे; दोष नाही.",
      "artisan.title": "कारागीर स्टुडिओ — तुमचे हाताने बनवलेले उत्पादन नोंदवा",
      "artisan.productPlaceholder": "उत्पादनाचे नाव (उदा., हाताने रंगवलेले टेराकोटाचे कुंड)",
      "artisan.namePlaceholder": "तुमचे नाव आणि प्रदेश (उदा., मीरा देवी, कच्छ)",
      "artisan.originPlaceholder": "उदा., खुरजा येथे नदीच्या मातीपासून हाताने बनवलेले",
      "artisan.categoryPlaceholder": "विभाग (उदा., मातीची भांडी, वस्त्र)",
      "artisan.pricePlaceholder": "₹ मधील किंमत (उदा., 1450)",
      "artisan.mainPhoto": "मुख्य छायाचित्र",
      "artisan.sidePhoto": "बाजूचे छायाचित्र (ऐच्छिक)",
      "artisan.backPhoto": "मागील छायाचित्र (ऐच्छिक)",
      "artisan.previewAlt": "निवडलेल्या हस्तकलेचे पूर्वावलोकन",
      "artisan.publish": "हस्तकला प्रदर्शनात प्रकाशित करा",
      "artisan.signinRequired": "उत्पादने प्रकाशित करण्यासाठी कारागीर खात्यातून साइन इन करा.",
      "artisan.invalidPhoto": "कृपया योग्य प्रतिमा फाइल निवडा.",
      "artisan.photoReady": "छायाचित्र प्रकाशित करण्यासाठी तयार आहे.",
      "artisan.anglePhotoReady": "{angle} छायाचित्र तयार आहे.",
      "artisan.photoProcessingFailed": "निवडलेले छायाचित्र तयार करता आले नाही. कृपया दुसरे छायाचित्र निवडा.",
      "artisan.productNameRequired": "कृपया उत्पादनाचे नाव लिहा.",
      "artisan.nameRequired": "कृपया कारागिराचे नाव आणि प्रदेश लिहा.",
      "artisan.categoryRequired": "कृपया उत्पादनाचा विभाग लिहा.",
      "artisan.priceRequired": "कृपया ₹0 पेक्षा जास्त किंमत लिहा.",
      "artisan.waitingMainPhoto": "मुख्य छायाचित्र तयार होईपर्यंत थांबा.",
      "artisan.waitingAnglePhotos": "निवडलेली कोनातील छायाचित्रे तयार होईपर्यंत थांबा.",
      "artisan.supabaseMissing": "Supabase संरचित नाही. index.html मधील URL आणि publishable key तपासा.",
      "artisan.publishing": "छायाचित्रे अपलोड करून KalaSetu वर प्रकाशित करत आहोत...",
      "artisan.published": "{title} प्रदर्शनात प्रकाशित झाले.",
      "artisan.publishFailed": "उत्पादन प्रकाशित करता आले नाही. कृपया पुन्हा प्रयत्न करा.",
      "artisans.tag": "निर्मात्यांना भेटा",
      "artisans.title": "आमच्या कारागिरांना भेटा",
      "artisans.copy1": "प्रत्येक KalaSetu कलाकृतीमागे पिढ्यान्‌पिढ्यांचे ज्ञान, कल्पकता आणि सांस्कृतिक ओळख जपणारा कुशल कारागीर असतो.",
      "artisans.copy2": "आम्ही भारतभरातील कारागिरांसोबत थेट काम करतो आणि त्यांच्या कलेचा गौरव व उपजीविकेला आधार देणारी पारदर्शक बाजारपेठ उभी करतो.",
      "artisans.button": "त्यांच्या कथा जाणून घ्या",
      "about.tag": "आमचा उद्देश",
      "about.title": "KalaSetu विषयी",
      "about.copy1": "KalaSetu म्हणजे कला आणि समुदाय यांना जोडणारा पूल. पारंपरिक कौशल्ये जपत आम्ही ग्राहकांना स्वतंत्र भारतीय कारागिरांशी जोडतो.",
      "about.copy2": "प्रत्येक खरेदी मानवी कल्पकता, जबाबदार निर्मिती आणि भारतीय हस्तकलेच्या समृद्ध वारशाचा सन्मान करते.",
      "contact.tag": "संपर्क साधा",
      "contact.title": "KalaSetu शी जोडा",
      "contact.copy": "हस्तकला, कारागीर किंवा खास ऑर्डरविषयी प्रश्न आहेत? आमची टीम मदतीसाठी तयार आहे.",
      "contact.emailLabel": "ईमेल:",
      "contact.phoneLabel": "फोन:",
      "contact.locationLabel": "ठिकाण:",
      "contact.location": "जयपूर, राजस्थान, भारत",
      "contact.send": "संदेश पाठवा",
      "contact.nameRequired": "कृपया तुमचे नाव लिहा.",
      "contact.emailRequired": "कृपया तुमचा ईमेल पत्ता लिहा.",
      "contact.emailInvalid": "कृपया योग्य ईमेल पत्ता लिहा.",
      "contact.messageRequired": "कृपया संदेश लिहा.",
      "contact.mailReady": "पाठवण्यासाठी तयार संदेशासह तुमचे ईमेल अॅप उघडेल. न उघडल्यास hello@kalasetu.com वर ईमेल करा.",
      "contact.mailFailed": "ईमेल अॅप उघडता आले नाही. कृपया hello@kalasetu.com वर थेट ईमेल करा.",
      "footer.tagline": "हातांना जोडूया, वारसा जपूया.",
      "footer.navigation": "तळटीप नेव्हिगेशन",
      "footer.explore": "अन्वेषण",
      "footer.products": "निवडक उत्पादने",
      "footer.copyright": "© 2026 KalaSetu. सर्व हक्क राखीव.",
      "cart.heading": "तुमचा कार्ट",
      "cart.close": "कार्ट बंद करा",
      "cart.total": "एकूण",
      "cart.empty": "तुमचा कार्ट रिकामा आहे.",
      "cart.each": "प्रत्येकी ₹{price}",
      "cart.decrease": "{item} ची संख्या कमी करा",
      "cart.increase": "{item} ची संख्या वाढवा",
      "cart.remove": "काढून टाका",
      "cart.proceed": "चेकआउटला पुढे जा",
      "checkout.brand": "KalaSetu चेकआउट",
      "checkout.title": "वितरणाचा तपशील",
      "checkout.close": "चेकआउट बंद करा",
      "checkout.customerName": "ग्राहकाचे नाव",
      "checkout.address": "वितरणाचा पत्ता",
      "checkout.paymentMethod": "पेमेंट पद्धत",
      "checkout.cod": "वस्तू मिळाल्यावर पैसे द्या",
      "checkout.online": "डेमो UPI / ऑनलाइन",
      "checkout.summary": "ऑर्डरचा तपशील",
      "checkout.placeOrder": "ऑर्डर द्या",
      "checkout.addBefore": "चेकआउटपूर्वी कार्टमध्ये एक वस्तू जोडा.",
      "checkout.placing": "ऑर्डर दिली जात आहे...",
      "checkout.saving": "तुमची ऑर्डर जतन होत आहे...",
      "checkout.success": "ऑर्डर {id} यशस्वी झाली. एकूण: ₹{total}.",
      "checkout.failed": "ऑर्डर देता आली नाही. कृपया पुन्हा प्रयत्न करा.",
      "common.cancel": "रद्द करा"
    }
  };
  const supportedLanguages = ["en", "hi", "kn", "ml", "mr"];
  let currentLanguage = "en";
  try {
    const savedLanguage = localStorage.getItem("ks_language");
    if (supportedLanguages.includes(savedLanguage)) {
      currentLanguage = savedLanguage;
    }
  } catch (error) {
    console.error("Could not read the saved KalaSetu language.", error);
  }
  document.documentElement.lang = currentLanguage;
  const localizedParameters = new WeakMap();

  function t(key, values = {}) {
    const template = translations[currentLanguage][key] || translations.en[key] || key;
    return template.replace(/\{([a-zA-Z]+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match
    );
  }

  function setLocalizedText(element, key, values = {}) {
    if (!element) {
      return;
    }
    element.dataset.i18n = key;
    localizedParameters.set(element, values);
    element.textContent = t(key, values);
  }

  function setPlainText(element, text) {
    if (!element) {
      return;
    }
    delete element.dataset.i18n;
    localizedParameters.delete(element);
    element.textContent = text;
  }

  function applyTranslations() {
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = t(element.dataset.i18n, localizedParameters.get(element) || {});
    });
    document.querySelectorAll("[data-i18n-placeholder]").forEach((element) => {
      element.setAttribute("placeholder", t(element.dataset.i18nPlaceholder));
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((element) => {
      element.setAttribute("aria-label", t(element.dataset.i18nAriaLabel));
    });
    document.querySelectorAll("[data-i18n-alt]").forEach((element) => {
      element.setAttribute("alt", t(element.dataset.i18nAlt));
    });
  }

  let languageInitialized = false;
  const languageSelectors = document.querySelectorAll("[data-language-select]");
  function applyLanguage(language) {
    if (!supportedLanguages.includes(language)) {
      return;
    }
    currentLanguage = language;
    document.documentElement.lang = language;
    languageSelectors.forEach((select) => {
      select.value = language;
    });
    applyTranslations();
    if (authSubmit?.disabled) {
      setLocalizedText(authSubmit, authMode === "signup" ? "auth.signupProgress" : "auth.signinProgress");
    } else {
      setAuthMode(authMode);
    }
    if (currentAuthUser && authSessionStatus) {
      setLocalizedText(
        authSessionStatus,
        currentAuthRole === "artisan" ? "auth.artisanAccount" : "auth.customerAccount"
      );
    }
    if (languageInitialized) {
      updateCartUI();
      applyProductSearch(searchInput?.value || "");
    }
    try {
      localStorage.setItem("ks_language", language);
    } catch (error) {
      console.error("Could not save the selected KalaSetu language.", error);
    }
  }

  languageSelectors.forEach((select) => {
    select.addEventListener("change", () => applyLanguage(select.value));
  });

  const supabaseClient = window.supabaseClient || null;
  const PRODUCTS_TABLE = "products";
  const REVIEWS_TABLE = "product_reviews";
  const IMAGES_BUCKET = "craft-images";
  const productReviewStats = new Map();
  const productReviewsByProduct = new Map();
  let reviewStatsLoaded = false;
  let reviewStatsUnavailable = false;
  const authScreen = document.querySelector("#auth-screen");
  const authForm = document.querySelector("#auth-form");
  const authEmail = document.querySelector("#auth-email");
  const authPassword = document.querySelector("#auth-password");
  const authSubmit = document.querySelector("#auth-submit");
  const authStatus = document.querySelector("#auth-status");
  const authHeading = document.querySelector("#auth-heading");
  const authSessionStatus = document.querySelector("#auth-session-status");
  const authSignOut = document.querySelector("#auth-signout");
  const greetingBanner = document.querySelector("#greeting-banner");
  const greetingMessage = document.querySelector("#greeting-message");
  const artisanUploadSection = document.querySelector("#artisan-upload");
  const artisanStudioLink = document.querySelector("#artisan-studio-link");
  const authModeButtons = document.querySelectorAll(".auth-mode-button");
  const primaryNavLinks = document.querySelectorAll(".nav-links a");
  let authMode = "signin";
  let currentAuthRole = "customer";
  let currentAuthUser = null;
  let refreshArtisanDashboard = () => {};
  let clearArtisanDashboard = () => {};
  let refreshCurrentProductReviewEligibility = () => {};
  applyLanguage(currentLanguage);

  function getAuthRole(user) {
    return user?.user_metadata?.role === "artisan" ? "artisan" : "customer";
  }

  function getUserDisplayName(user) {
    const metadata = user?.user_metadata;
    const metadataName = [
      metadata?.full_name,
      metadata?.name,
      metadata?.display_name,
    ].find((name) => typeof name === "string" && name.trim());
    if (metadataName) {
      return metadataName.trim();
    }

    const username = typeof user?.email === "string" ? user.email.split("@")[0] : "";
    const formattedUsername = username
      .replace(/[._]/g, " ")
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
      .join(" ");
    return formattedUsername || "there";
  }

  function applyAuthSession(session) {
    currentAuthUser = session?.user || null;
    currentAuthRole = getAuthRole(currentAuthUser);
    const signedIn = Boolean(currentAuthUser);

    if (greetingBanner) {
      greetingBanner.hidden = !signedIn;
    }
    if (greetingMessage) {
      setPlainText(
        greetingMessage,
        signedIn ? `Good morning - ${getUserDisplayName(currentAuthUser)}` : ""
      );
    }

    document.body.classList.toggle("auth-required", !signedIn);
    if (authScreen) {
      authScreen.hidden = signedIn;
    }
    if (artisanUploadSection) {
      artisanUploadSection.hidden = !signedIn || currentAuthRole !== "artisan";
    }
    if (artisanStudioLink) {
      artisanStudioLink.hidden = !signedIn || currentAuthRole !== "artisan";
    }
    if (authSignOut) {
      authSignOut.hidden = !signedIn;
    }
    if (authSessionStatus) {
      if (signedIn) {
        setLocalizedText(
          authSessionStatus,
          currentAuthRole === "artisan" ? "auth.artisanAccount" : "auth.customerAccount"
        );
      } else {
        setPlainText(authSessionStatus, "");
      }
    }
    if (signedIn && currentAuthRole === "artisan") {
      refreshArtisanDashboard();
    } else {
      clearArtisanDashboard();
    }
    refreshCurrentProductReviewEligibility();
  }

  function setAuthMode(mode) {
    authMode = mode === "signup" ? "signup" : "signin";
    const creatingAccount = authMode === "signup";
    setLocalizedText(authHeading, creatingAccount ? "auth.signupHeading" : "auth.signinHeading");
    if (authPassword) {
      authPassword.autocomplete = creatingAccount ? "new-password" : "current-password";
    }
    if (authSubmit) {
      setLocalizedText(authSubmit, creatingAccount ? "auth.createAccount" : "auth.signin");
    }
    authModeButtons.forEach((button) => {
      const active = button.dataset.authMode === authMode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  authModeButtons.forEach((button) => {
    button.addEventListener("click", () => {
      setAuthMode(button.dataset.authMode);
      setPlainText(authStatus, "");
    });
  });

  primaryNavLinks.forEach((link) => {
    link.addEventListener("click", () => {
      primaryNavLinks.forEach((navLink) => {
        navLink.classList.toggle("active", navLink === link);
      });
    });
  });

  authForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    const email = authEmail?.value.trim() || "";
    const password = authPassword?.value || "";
    const selectedRole = authForm.querySelector('input[name="auth-role"]:checked')?.value === "artisan"
      ? "artisan"
      : "customer";

    if (!supabaseClient) {
      setLocalizedText(authStatus, "auth.unavailable");
      return;
    }

    if (authSubmit) {
      authSubmit.disabled = true;
      setLocalizedText(authSubmit, authMode === "signup" ? "auth.signupProgress" : "auth.signinProgress");
    }
    setPlainText(authStatus, "");

    try {
      if (authMode === "signup") {
        const { data, error } = await supabaseClient.auth.signUp({
          email,
          password,
          options: {
            data: { role: selectedRole },
          },
        });
        if (error) {
          throw error;
        }

        if (data.session) {
          applyAuthSession(data.session);
        } else if (authStatus) {
          setLocalizedText(authStatus, "auth.accountCreated");
          setAuthMode("signin");
        }
      } else {
        const { data, error } = await supabaseClient.auth.signInWithPassword({
          email,
          password,
        });
        if (error) {
          throw error;
        }

        if (data.session) {
          const accountRole = getAuthRole(data.user || data.session.user);
          applyAuthSession(data.session);
          if (accountRole !== selectedRole && authSessionStatus) {
            setLocalizedText(authSessionStatus, "auth.accountRoleNote", {
              role: t(accountRole === "artisan" ? "auth.artisanAccount" : "auth.customerAccount"),
            });
          }
        }
      }
    } catch (error) {
      console.error("Supabase authentication failed.", error);
      if (authStatus) {
        setPlainText(authStatus, error?.message || t("auth.failed"));
      }
    } finally {
      if (authSubmit) {
        authSubmit.disabled = false;
        setLocalizedText(authSubmit, authMode === "signup" ? "auth.createAccount" : "auth.signin");
      }
    }
  });

  authSignOut?.addEventListener("click", async () => {
    if (!supabaseClient) {
      return;
    }
    authSignOut.disabled = true;
    try {
      const { error } = await supabaseClient.auth.signOut();
      if (error) {
        throw error;
      }
      applyAuthSession(null);
      setLocalizedText(authStatus, "auth.signedOut");
    } catch (error) {
      console.error("Supabase sign-out failed.", error);
      if (authSessionStatus) {
        setPlainText(authSessionStatus, error?.message || t("auth.failed"));
      }
    } finally {
      authSignOut.disabled = false;
    }
  });

  if (supabaseClient?.auth) {
    supabaseClient.auth.onAuthStateChange((_event, session) => {
      applyAuthSession(session);
    });

    supabaseClient.auth.getSession()
      .then(({ data, error }) => {
        if (error) {
          throw error;
        }
        applyAuthSession(data.session);
      })
      .catch((error) => {
        console.error("Could not restore the Supabase session.", error);
        applyAuthSession(null);
        if (error?.message) {
          setPlainText(authStatus, error.message);
        } else {
          setLocalizedText(authStatus, "auth.restoreFailed");
        }
      });
  } else {
    applyAuthSession(null);
    setLocalizedText(authStatus, "auth.unavailable");
  }

  let cart = [];
  try {
    const savedCart = JSON.parse(localStorage.getItem("kalasetu_cart") || "[]");
    if (Array.isArray(savedCart)) {
      cart = savedCart
        .filter((item) =>
          item &&
          typeof item.title === "string" &&
          Number.isFinite(item.price) &&
          item.price >= 0 &&
          Number.isInteger(item.qty) &&
          item.qty > 0
        )
        .map((item) => ({
          title: item.title,
          price: item.price,
          qty: item.qty,
          product_id: typeof item.product_id === "string" ? item.product_id : null,
          artisan_name: typeof item.artisan_name === "string" ? item.artisan_name : "",
        }));
    }
  } catch (error) {
    console.error("Could not load the saved KalaSetu cart.", error);
  }

  const cartLink = document.querySelector(".cart-link");
  const reducedMotionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");

  function animateCartBadge() {
    if (!cartLink || reducedMotionPreference.matches) {
      return;
    }

    cartLink.classList.remove("cart-bounce");
    void cartLink.offsetWidth;
    cartLink.classList.add("cart-bounce");
  }

  const cartOverlay = document.createElement("button");
  cartOverlay.type = "button";
  cartOverlay.className = "cart-overlay";
  cartOverlay.setAttribute("aria-label", t("cart.close"));

  const cartDrawer = document.createElement("aside");
  cartDrawer.className = "cart-drawer";
  cartDrawer.setAttribute("role", "dialog");
  cartDrawer.setAttribute("aria-modal", "true");
  cartDrawer.setAttribute("aria-label", t("cart.heading"));
  cartDrawer.innerHTML = `
    <div class="cart-drawer-header">
      <h2 data-i18n="cart.heading">Your Cart</h2>
      <button type="button" class="cart-close" aria-label="Close cart" data-i18n-aria-label="cart.close">&times;</button>
    </div>
    <div class="cart-items"></div>
    <div class="cart-drawer-footer">
      <div class="cart-total-row">
        <span data-i18n="cart.total">Total</span>
        <span class="cart-total">₹0</span>
      </div>
      <button type="button" class="btn btn-primary cart-checkout-button" data-i18n="cart.proceed">Proceed to Checkout</button>
    </div>
  `;
  document.body.append(cartOverlay, cartDrawer);
  applyTranslations();

  const cartItems = cartDrawer.querySelector(".cart-items");
  const cartTotal = cartDrawer.querySelector(".cart-total");
  const cartClose = cartDrawer.querySelector(".cart-close");
  const checkoutModal = document.querySelector("#checkout-modal");
  const checkoutForm = document.querySelector("#checkout-form");
  const checkoutItems = document.querySelector("#checkout-items");
  const checkoutTotal = document.querySelector("#checkout-total");
  const checkoutStatus = document.querySelector("#checkout-status");
  const checkoutSubmitButton = checkoutForm?.querySelector('button[type="submit"]');
  const checkoutOpenButton = cartDrawer.querySelector(".cart-checkout-button");
  const checkoutCloseButtons = document.querySelectorAll(".checkout-close, .checkout-cancel");
  let checkoutItemsToOrder = [];
  let checkoutIsBuyNow = false;

  function normalizeQuantity(value) {
    const parsed = Number(value);
    return Number.isFinite(parsed) ? Math.max(1, Math.floor(parsed)) : 1;
  }

  function bindQuantityControl(control, onChange, updateWhileTyping = false) {
    const input = control?.querySelector(".quantity-value");
    if (!input) {
      return;
    }

    control.setAttribute("aria-label", t("quantity.label"));
    input.min = "1";
    input.step = "1";
    input.dataset.i18nAriaLabel = "quantity.label";
    input.setAttribute("aria-label", t("quantity.label"));
    control.querySelector("[data-quantity-decrease]")?.addEventListener("click", () => {
      commitQuantity(Number(input.value) - 1);
    });
    control.querySelector("[data-quantity-increase]")?.addEventListener("click", () => {
      commitQuantity(Number(input.value) + 1);
    });

    function commitQuantity(value) {
      const quantity = normalizeQuantity(value);
      input.value = String(quantity);
      onChange?.(quantity);
    }

    const decreaseButton = control.querySelector("[data-quantity-decrease]");
    const increaseButton = control.querySelector("[data-quantity-increase]");
    if (decreaseButton) {
      decreaseButton.dataset.i18nAriaLabel = "quantity.decrease";
      decreaseButton.setAttribute("aria-label", t("quantity.decrease"));
    }
    if (increaseButton) {
      increaseButton.dataset.i18nAriaLabel = "quantity.increase";
      increaseButton.setAttribute("aria-label", t("quantity.increase"));
    }

    if (updateWhileTyping) {
      input.addEventListener("input", () => {
        if (input.value === "") {
          return;
        }
        const quantity = Number(input.value);
        if (Number.isSafeInteger(quantity) && quantity >= 1) {
          onChange?.(quantity);
        }
      });
    }
    input.addEventListener("change", () => commitQuantity(input.value));
  }

  function createQuantityControl(className, quantity, onChange, updateWhileTyping = false) {
    const control = document.createElement("div");
    control.className = `quantity-control ${className}`;
    control.setAttribute("role", "group");

    const decreaseButton = document.createElement("button");
    decreaseButton.type = "button";
    decreaseButton.className = "quantity-stepper-button";
    decreaseButton.dataset.quantityDecrease = "";
    decreaseButton.textContent = "−";

    const input = document.createElement("input");
    input.className = "quantity-value";
    input.type = "number";
    input.min = "1";
    input.step = "1";
    input.value = String(normalizeQuantity(quantity));

    const increaseButton = document.createElement("button");
    increaseButton.type = "button";
    increaseButton.className = "quantity-stepper-button";
    increaseButton.dataset.quantityIncrease = "";
    increaseButton.textContent = "+";

    control.append(decreaseButton, input, increaseButton);
    bindQuantityControl(control, onChange, updateWhileTyping);
    return control;
  }

  function syncCartTotals() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
    if (cartLink) {
      cartLink.textContent = `${t("nav.cart")} (${totalItems})`;
    }
    if (cartTotal) {
      cartTotal.textContent = `₹${totalAmount.toLocaleString("en-IN")}`;
    }

    cartItems?.querySelectorAll(".cart-item").forEach((row) => {
      const item = cart[Number(row.dataset.cartIndex)];
      if (!item) {
        return;
      }
      const input = row.querySelector(".quantity-value");
      if (input && input !== document.activeElement) {
        input.value = String(item.qty);
      }
      const subtotal = row.querySelector(".cart-line-subtotal");
      if (subtotal) {
        subtotal.textContent = `₹${(item.price * item.qty).toLocaleString("en-IN")}`;
      }
    });

    try {
      localStorage.setItem("kalasetu_cart", JSON.stringify(cart));
    } catch (error) {
      console.error("Could not save the KalaSetu cart.", error);
    }
  }

  function renderCheckoutSummary(items = cart) {
    if (!checkoutItems || !checkoutTotal) {
      return;
    }

    checkoutItems.replaceChildren();
    items.forEach((item) => {
      const row = document.createElement("li");
      row.className = "checkout-summary-item";

      const details = document.createElement("div");
      details.className = "checkout-summary-details";
      const title = document.createElement("span");
      title.className = "checkout-summary-title";
      title.textContent = item.title;

      const quantityControl = createQuantityControl(
        "checkout-quantity-control",
        item.qty,
        (quantity) => {
          item.qty = quantity;
          if (!checkoutIsBuyNow) {
            const cartItem = cart.find((entry) =>
              entry.title === item.title &&
              (entry.product_id || null) === (item.product_id || null)
            );
            if (cartItem) {
              cartItem.qty = quantity;
              syncCartTotals();
            }
          }
          amount.textContent = `₹${(item.price * item.qty).toLocaleString("en-IN")}`;
          const total = items.reduce((sum, entry) => sum + entry.price * entry.qty, 0);
          checkoutTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
        },
        true
      );

      details.append(title, quantityControl);
      const amount = document.createElement("strong");
      amount.className = "checkout-line-subtotal";
      amount.textContent = `₹${(item.price * item.qty).toLocaleString("en-IN")}`;
      row.append(details, amount);
      checkoutItems.append(row);
    });

    if (items.length === 0) {
      const empty = document.createElement("li");
      empty.className = "checkout-empty";
      empty.textContent = t("cart.empty");
      checkoutItems.append(empty);
    }

    const total = items.reduce((sum, item) => sum + item.price * item.qty, 0);
    checkoutTotal.textContent = `₹${total.toLocaleString("en-IN")}`;
    if (checkoutOpenButton) {
      checkoutOpenButton.disabled = cart.length === 0;
    }
  }

  function closeCart() {
    cartDrawer.classList.remove("is-open");
    cartOverlay.classList.remove("is-open");
    document.body.classList.remove("cart-open");
  }

  function openCart() {
    cartDrawer.classList.add("is-open");
    cartOverlay.classList.add("is-open");
    document.body.classList.add("cart-open");
    cartClose.focus();
  }

  function renderCart() {
    cartItems.replaceChildren();

    if (cart.length === 0) {
      const empty = document.createElement("p");
      empty.className = "cart-empty";
      empty.textContent = t("cart.empty");
      cartItems.append(empty);
    } else {
      cart.forEach((item, index) => {
        const row = document.createElement("div");
        row.className = "cart-item";
        row.dataset.cartIndex = String(index);

        const details = document.createElement("div");
        const title = document.createElement("h3");
        title.textContent = item.title;
        const price = document.createElement("p");
        price.textContent = t("cart.each", { price: item.price.toLocaleString("en-IN") });
        const subtotal = document.createElement("p");
        subtotal.className = "cart-line-subtotal";
        subtotal.textContent = `₹${(item.price * item.qty).toLocaleString("en-IN")}`;
        details.append(title, price, subtotal);

        const actions = document.createElement("div");
        actions.className = "cart-item-controls";

        const quantityControl = createQuantityControl(
          "cart-quantity-control",
          item.qty,
          (quantity) => {
            item.qty = quantity;
            syncCartTotals();
          },
          true
        );

        const remove = document.createElement("button");
        remove.type = "button";
        remove.className = "cart-remove";
        remove.textContent = t("cart.remove");
        remove.addEventListener("click", () => {
          cart.splice(index, 1);
          updateCartUI();
        });

        actions.append(quantityControl, remove);
        row.append(details, actions);
        cartItems.append(row);
      });
    }

    syncCartTotals();
    renderCheckoutSummary(checkoutModal?.open ? checkoutItemsToOrder : cart);
  }

  function updateCartUI() {
    cartOverlay.setAttribute("aria-label", t("cart.close"));
    cartDrawer.setAttribute("aria-label", t("cart.heading"));
    renderCart();
  }

  function addToCart(title, price, productId = null, artisanName = "", quantity = 1) {
    const selectedQuantity = normalizeQuantity(quantity);
    const existing = cart.find((item) =>
      item.title === title && (item.product_id || null) === (productId || null)
    );
    if (existing) {
      existing.qty += selectedQuantity;
    } else {
      cart.push({
        title,
        price,
        qty: selectedQuantity,
        product_id: productId || null,
        artisan_name: artisanName,
      });
    }
    updateCartUI();
    animateCartBadge();
  }

  function openCheckout(items, isBuyNow) {
    if (!checkoutModal || !Array.isArray(items) || items.length === 0) {
      setLocalizedText(checkoutStatus, "checkout.addBefore");
      return;
    }

    checkoutItemsToOrder = items.map((item) => ({ ...item }));
    checkoutIsBuyNow = isBuyNow;
    setPlainText(checkoutStatus, "");
    renderCheckoutSummary(checkoutItemsToOrder);
    closeCart();
    if (detailModal?.open) {
      detailModal.close();
    }
    checkoutModal.showModal();
    document.body.classList.add("checkout-open");
  }

  async function placeOrder(checkoutData, itemsToOrder) {
    if (!supabaseClient) {
      throw new Error("Supabase is not configured. Please try again later.");
    }
    if (!currentAuthUser) {
      throw new Error("Sign in before placing an order.");
    }
    if (!Array.isArray(itemsToOrder) || itemsToOrder.length === 0) {
      throw new Error("There are no items to order.");
    }

    const totalAmount = itemsToOrder.reduce((total, item) => {
      if (!Number.isFinite(item.price) || item.price < 0 ||
          !Number.isInteger(item.qty) || item.qty < 1) {
        throw new Error("An item in this order has invalid price or quantity.");
      }
      return total + item.price * item.qty;
    }, 0);

    const orderId = window.crypto?.randomUUID?.() ||
      "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (character) => {
        const random = Math.random() * 16 | 0;
        const value = character === "x" ? random : (random & 0x3) | 0x8;
        return value.toString(16);
      });

    const { error: orderError } = await supabaseClient
      .from("orders")
      .insert({
        id: orderId,
        customer_id: currentAuthUser.id,
        order_status: "pending",
        customer_name: checkoutData.customerName,
        customer_phone: checkoutData.customerPhone,
        customer_email: checkoutData.customerEmail || null,
        shipping_address: checkoutData.shippingAddress,
        city: checkoutData.city,
        state: checkoutData.state,
        pincode: checkoutData.pincode,
        payment_method: checkoutData.paymentMethod,
        payment_status: "pending",
        total_amount: totalAmount,
      });

    if (orderError) {
      throw orderError;
    }

    const orderItems = itemsToOrder.map((item) => ({
      order_id: orderId,
      product_id: item.product_id || null,
      product_title: item.title,
      artisan_name: item.artisan_name || null,
      unit_price: item.price,
      quantity: item.qty,
      line_total: item.price * item.qty,
    }));

    const { error: itemsError } = await supabaseClient
      .from("order_items")
      .insert(orderItems);

    if (itemsError) {
      throw new Error(`Order ${orderId} was created, but its items could not be saved: ${itemsError.message}`);
    }

    return { id: orderId, totalAmount };
  }

  if (cartLink) {
    cartLink.addEventListener("click", (event) => {
      event.preventDefault();
      openCart();
    });
  }
  cartClose.addEventListener("click", closeCart);
  cartOverlay.addEventListener("click", closeCart);
  checkoutOpenButton.addEventListener("click", () => {
    openCheckout(cart, false);
  });

  checkoutCloseButtons.forEach((button) => {
    button.addEventListener("click", () => checkoutModal?.close());
  });
  checkoutModal?.addEventListener("click", (event) => {
    if (event.target === checkoutModal) {
      checkoutModal.close();
    }
  });
  checkoutModal?.addEventListener("close", () => {
    document.body.classList.remove("checkout-open");
  });
  checkoutForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!checkoutForm.reportValidity()) {
      return;
    }

    const formData = new FormData(checkoutForm);
    const checkoutData = {
      customerName: String(formData.get("name") || "").trim(),
      customerPhone: String(formData.get("phone") || "").trim(),
      customerEmail: String(formData.get("email") || "").trim(),
      shippingAddress: String(formData.get("address") || "").trim(),
      city: String(formData.get("city") || "").trim(),
      state: String(formData.get("state") || "").trim(),
      pincode: String(formData.get("postalCode") || "").trim(),
      paymentMethod: String(formData.get("paymentMethod") || "cod"),
    };

    if (checkoutSubmitButton) {
      checkoutSubmitButton.disabled = true;
      setLocalizedText(checkoutSubmitButton, "checkout.placing");
    }
    setLocalizedText(checkoutStatus, "checkout.saving");

    try {
      const order = await placeOrder(checkoutData, checkoutItemsToOrder);
      if (!checkoutIsBuyNow) {
        cart = [];
        updateCartUI();
      }
      setLocalizedText(checkoutStatus, "checkout.success", {
        id: order.id,
        total: order.totalAmount.toLocaleString("en-IN"),
      });
      checkoutForm.reset();
    } catch (error) {
      console.error("Could not place KalaSetu order.", error);
      if (checkoutStatus) {
        setPlainText(checkoutStatus, error?.message || t("checkout.failed"));
      }
    } finally {
      if (checkoutSubmitButton) {
        checkoutSubmitButton.disabled = false;
        setLocalizedText(checkoutSubmitButton, "checkout.placeOrder");
      }
    }
  });

  function bindAddToCartButton(btn, getProductData) {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const product = getProductData();
      const selectedQuantity = normalizeQuantity(
        btn.closest(".product-card")?.querySelector(".product-quantity-control .quantity-value")?.value
      );
      addToCart(product.title, product.price, product.id, product.artisan, selectedQuantity);
      setLocalizedText(btn, "product.added");
      setTimeout(() => setLocalizedText(btn, "product.add"), 1000);
    });
  }

  document.querySelectorAll(".product-card .product-quantity-control").forEach((control) => {
    bindQuantityControl(control);
  });

  const addButtons = document.querySelectorAll(".product-card .add-to-cart");
  addButtons.forEach((btn, index) => {
    bindAddToCartButton(btn, () => {
      const card = btn.closest(".product-card");
      if (card) {
        return productFromCard(card);
      }
      return { title: `Handicraft #${index + 1}`, price: 0 };
    });
  });

  const detailModal = document.querySelector("#product-detail-modal");
  const detailImage = document.querySelector("#product-detail-image");
  const detailTitle = document.querySelector("#product-detail-title");
  const detailCategory = document.querySelector("#product-detail-category");
  const detailArtisan = document.querySelector("#product-detail-artisan");
  const detailOrigin = document.querySelector("#product-detail-origin");
  const detailPrice = document.querySelector("#product-detail-price");
  const detailQuantityControl = document.querySelector("#product-detail-quantity");
  const detailAddButton = document.querySelector("#product-detail-add");
  const detailBuyNowButton = document.querySelector("#product-detail-buy-now");
  const detailCloseButton = document.querySelector(".product-detail-close");
  const detailRatingSummary = document.querySelector("#product-detail-rating-summary");
  const detailReviewList = document.querySelector("#product-review-list");
  const detailRateButton = document.querySelector("#product-rate-button");
  const detailReviewForm = document.querySelector("#product-review-form");
  const detailReviewStatus = document.querySelector("#product-review-status");
  const detailReviewComment = document.querySelector("#product-review-comment");
  const angleButtons = document.querySelectorAll(".angle-btn");
  let selectedProduct = null;
  let reviewEligibilityRequest = 0;
  let productReviewsRequest = 0;
  let detailReturnFocus = null;
  const dynamicProductDetails = new WeakMap();

  function renderProductRatingSummary(element, productId) {
    if (!element) {
      return;
    }
    if (productId === undefined || productId === null || productId === "") {
      setLocalizedText(element, "product.ratingUnavailable");
      return;
    }
    const stats = productReviewStats.get(String(productId));
    if (reviewStatsUnavailable) {
      setLocalizedText(element, "product.ratingUnavailable");
    } else if (!reviewStatsLoaded) {
      setLocalizedText(element, "product.ratingLoading");
    } else if (!stats || stats.count === 0) {
      setLocalizedText(element, "product.ratingNone");
    } else {
      setLocalizedText(
        element,
        stats.count === 1 ? "product.ratingOneReview" : "product.ratingSummary",
        { average: stats.average.toFixed(1), count: stats.count }
      );
    }
  }

  function refreshProductRatingSummaries() {
    document.querySelectorAll(".product-rating-summary").forEach((element) => {
      renderProductRatingSummary(element, element.dataset.productId);
    });
    if (selectedProduct) {
      renderProductRatingSummary(detailRatingSummary, selectedProduct.id);
    }
  }

  function renderProductComments(reviews) {
    if (!detailReviewList) {
      return;
    }

    detailReviewList.replaceChildren();
    const commentedReviews = reviews.filter((review) =>
      typeof review.comment === "string" && review.comment.trim()
    );
    if (commentedReviews.length === 0) {
      const empty = document.createElement("li");
      empty.className = "product-review-empty";
      empty.textContent = t("product.reviewCommentsEmpty");
      detailReviewList.append(empty);
      return;
    }

    commentedReviews.forEach((review) => {
      const item = document.createElement("li");
      item.className = "product-review-item";
      const rating = document.createElement("strong");
      rating.className = "product-review-item-rating";
      rating.textContent = `★ ${review.rating} / 5`;
      const comment = document.createElement("p");
      comment.textContent = review.comment.trim();
      item.append(rating, comment);
      detailReviewList.append(item);
    });
  }

  function summarizeProductReviews(reviews) {
    const validReviews = reviews.filter((review) => {
      const rating = Number(review.rating);
      return Number.isInteger(rating) && rating >= 1 && rating <= 5;
    });
    const total = validReviews.reduce((sum, review) => sum + Number(review.rating), 0);
    return {
      average: validReviews.length ? total / validReviews.length : 0,
      count: validReviews.length,
    };
  }

  async function fetchProductReviewRows(productId) {
    const reviews = [];
    const pageSize = 1000;
    let offset = 0;
    while (true) {
      let query = supabaseClient
        .from(REVIEWS_TABLE)
        .select(productId === undefined ? "product_id, rating, comment, created_at" : "rating, comment, created_at");
      if (productId !== undefined) {
        query = query.eq("product_id", productId);
      }

      const { data, error } = await query
        .order("created_at", { ascending: false })
        .range(offset, offset + pageSize - 1);
      if (error) {
        throw error;
      }

      if (Array.isArray(data)) {
        reviews.push(...data);
      }
      if (!Array.isArray(data) || data.length < pageSize) {
        return reviews;
      }
      offset += pageSize;
    }
  }

  async function loadProductReviewStats() {
    if (!supabaseClient) {
      reviewStatsUnavailable = true;
      refreshProductRatingSummaries();
      return;
    }

    try {
      productReviewStats.clear();
      productReviewsByProduct.clear();
      const reviews = await fetchProductReviewRows();
      reviews.forEach((review) => {
        const key = String(review.product_id);
        const productReviews = productReviewsByProduct.get(key) || [];
        productReviews.push(review);
        productReviewsByProduct.set(key, productReviews);
      });

      productReviewsByProduct.forEach((reviews, productId) => {
        productReviewStats.set(productId, summarizeProductReviews(reviews));
      });
      reviewStatsLoaded = true;
      reviewStatsUnavailable = false;
      refreshProductRatingSummaries();
      if (selectedProduct) {
        renderProductComments(productReviewsByProduct.get(String(selectedProduct.id)) || []);
      }
    } catch (error) {
      if (!reviewStatsLoaded) {
        reviewStatsUnavailable = true;
      }
      console.error("Could not load KalaSetu product ratings.", error);
      refreshProductRatingSummaries();
    }
  }

  async function loadProductReviews(productId) {
    if (!supabaseClient || productId === undefined || productId === null) {
      return;
    }

    const requestId = ++productReviewsRequest;
    try {
      const reviews = await fetchProductReviewRows(productId);
      productReviewsByProduct.set(String(productId), reviews);
      productReviewStats.set(String(productId), summarizeProductReviews(reviews));
      reviewStatsLoaded = true;
      reviewStatsUnavailable = false;
      if (requestId === productReviewsRequest && String(selectedProduct?.id) === String(productId)) {
        renderProductRatingSummary(detailRatingSummary, productId);
        renderProductComments(reviews);
      }
      refreshProductRatingSummaries();
    } catch (error) {
      if (requestId !== productReviewsRequest) {
        return;
      }
      reviewStatsUnavailable = true;
      console.error("Could not load product reviews.", error);
      renderProductRatingSummary(detailRatingSummary, productId);
      if (detailReviewList) {
        detailReviewList.replaceChildren();
      }
      refreshProductRatingSummaries();
    }
  }

  async function updateProductReviewEligibility(product) {
    const requestId = ++reviewEligibilityRequest;
    if (detailReviewForm) {
      detailReviewForm.hidden = true;
      detailReviewForm.reset();
    }
    if (detailRateButton) {
      detailRateButton.hidden = true;
    }
    if (!product?.id) {
      setLocalizedText(detailReviewStatus, "product.ratingUnavailable");
      return;
    }
    if (!currentAuthUser) {
      setLocalizedText(detailReviewStatus, "product.reviewSignIn");
      return;
    }
    if (!supabaseClient) {
      setLocalizedText(detailReviewStatus, "product.ratingUnavailable");
      return;
    }

    setLocalizedText(detailReviewStatus, "product.reviewChecking");
    try {
      const { data, error } = await supabaseClient.rpc("has_completed_purchase", {
        p_product_id: String(product.id),
      });
      if (error) {
        throw error;
      }
      if (requestId !== reviewEligibilityRequest || selectedProduct?.id !== product.id) {
        return;
      }
      if (data !== true) {
        setLocalizedText(detailReviewStatus, "product.reviewVerifiedOnly");
        return;
      }

      const { data: existingReviewRows, error: existingReviewError } = await supabaseClient
        .rpc("get_my_product_review", { p_product_id: String(product.id) });
      if (existingReviewError) {
        throw existingReviewError;
      }
      if (requestId !== reviewEligibilityRequest || selectedProduct?.id !== product.id) {
        return;
      }
      const existingReview = Array.isArray(existingReviewRows) ? existingReviewRows[0] : null;
      const existingRating = detailReviewForm?.querySelector(`input[name="product-review-rating"][value="${existingReview?.rating || ""}"]`);
      if (existingRating) {
        existingRating.checked = true;
      }
      if (detailReviewComment) {
        detailReviewComment.value = existingReview?.comment || "";
      }
      if (detailReviewForm) {
        detailReviewForm.hidden = true;
      }
      if (detailRateButton) {
        detailRateButton.hidden = false;
      }
      setPlainText(detailReviewStatus, "");
    } catch (error) {
      if (requestId !== reviewEligibilityRequest) {
        return;
      }
      console.error("Could not verify the customer's completed purchase.", error);
      setPlainText(detailReviewStatus, error?.message || t("product.reviewFailed"));
    }
  }
  refreshCurrentProductReviewEligibility = () => {
    if (detailModal?.open && selectedProduct) {
      updateProductReviewEligibility(selectedProduct);
    }
  };

  function showProductAngle(angle) {
    if (!selectedProduct || !detailImage) {
      return;
    }

    const images = selectedProduct.images || {};
    detailImage.src = images[angle] || selectedProduct.image;
    detailImage.alt = t("product.viewAlt", {
      title: selectedProduct.title,
      angle: t(`product.${angle}`),
    });
    angleButtons.forEach((button) => {
      const active = button.dataset.angle === angle;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
  }

  function openProductDetails(product, trigger) {
    if (!detailModal) {
      return;
    }
    selectedProduct = product;
    detailReturnFocus = trigger;
    detailTitle.textContent = product.title;
    detailCategory.textContent = product.category;
    if (product.artisan) {
      setLocalizedText(detailArtisan, "product.by", { name: product.artisan });
    } else {
      setPlainText(detailArtisan, "");
    }
    detailArtisan.hidden = !product.artisan;
    detailOrigin.textContent = product.origin || "";
    detailOrigin.hidden = !product.origin;
    detailPrice.textContent = `₹${Number(product.price || 0).toLocaleString("en-IN")}`;
    renderProductRatingSummary(detailRatingSummary, product.id);
    renderProductComments(productReviewsByProduct.get(String(product.id)) || []);
    loadProductReviews(product.id);
    setLocalizedText(detailReviewStatus, "product.reviewChecking");
    updateProductReviewEligibility(product);
    if (detailQuantityControl) {
      const quantityInput = detailQuantityControl.querySelector(".quantity-value");
      if (quantityInput) quantityInput.value = "1";
    }
    showProductAngle("front");
    detailModal.showModal();
    document.body.classList.add("product-detail-open");
  }

  function productFromCard(card) {
    const savedProduct = dynamicProductDetails.get(card);
    if (savedProduct) {
      return savedProduct;
    }

    const image = card.querySelector("img");
    const imageUrl = image?.currentSrc || image?.src || "";
    const priceText = card.querySelector(".product-price")?.textContent || "0";
    const parsedPrice = Number(priceText.replace(/[^\d.]/g, ""));

    return {
      id: null,
      title: card.querySelector("h3")?.textContent.trim() || "Handcrafted product",
      category: card.querySelector(".product-category")?.textContent.trim() || "",
      artisan: card.querySelector(".product-artisan")?.textContent.replace(/^By\s*/, "").trim() || "",
      origin: card.querySelector(".product-origin")?.textContent.trim() || "",
      price: Number.isFinite(parsedPrice) ? parsedPrice : 0,
      image: imageUrl,
      images: { front: imageUrl, side: imageUrl, back: imageUrl },
    };
  }

  angleButtons.forEach((button) => {
    button.addEventListener("click", () => {
      showProductAngle(button.dataset.angle || "front");
    });
  });

  detailCloseButton?.addEventListener("click", () => detailModal.close());
  detailRateButton?.addEventListener("click", () => {
    if (!selectedProduct || !currentAuthUser || detailReviewForm?.hidden !== true) {
      return;
    }
    detailRateButton.hidden = true;
    detailReviewForm.hidden = false;
    detailReviewForm.querySelector('input[name="product-review-rating"]')?.focus();
  });
  detailReviewForm?.addEventListener("submit", async (event) => {
    event.preventDefault();
    if (!selectedProduct?.id || !currentAuthUser || !supabaseClient) {
      setLocalizedText(detailReviewStatus, "product.reviewSignIn");
      return;
    }
    if (!detailReviewForm.reportValidity()) {
      return;
    }

    const ratingInput = detailReviewForm.querySelector('input[name="product-review-rating"]:checked');
    const rating = Number(ratingInput?.value);
    if (!Number.isInteger(rating) || rating < 1 || rating > 5) {
      setLocalizedText(detailReviewStatus, "product.reviewSelectRating");
      return;
    }

    const product = selectedProduct;
    const user = currentAuthUser;
    const submitButton = detailReviewForm.querySelector('button[type="submit"]');
    if (submitButton) {
      submitButton.disabled = true;
      setLocalizedText(submitButton, "product.reviewSaving");
    }
    setLocalizedText(detailReviewStatus, "product.reviewSaving");
    try {
      const { error } = await supabaseClient.rpc("save_product_review", {
        p_product_id: String(product.id),
        p_rating: rating,
        p_comment: detailReviewComment?.value.trim() || null,
      });
      if (error) {
        throw error;
      }
      if (selectedProduct?.id === product.id && currentAuthUser?.id === user.id) {
        setLocalizedText(detailReviewStatus, "product.reviewSaved");
      }
      await loadProductReviews(product.id);
    } catch (error) {
      console.error("Could not save the customer's product rating.", error);
      if (selectedProduct?.id === product.id) {
        setPlainText(detailReviewStatus, error?.message || t("product.reviewFailed"));
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false;
        setLocalizedText(submitButton, "product.reviewSubmit");
      }
    }
  });
  bindQuantityControl(detailQuantityControl);
  detailModal?.addEventListener("click", (event) => {
    if (event.target === detailModal) {
      detailModal.close();
    }
  });
  detailModal?.addEventListener("close", () => {
    document.body.classList.remove("product-detail-open");
    if (detailReturnFocus?.isConnected) {
      detailReturnFocus.focus();
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key !== "Escape") {
      return;
    }
    if (detailModal?.open) {
      event.preventDefault();
      detailModal.close();
      return;
    }
    closeCart();
  });

  detailAddButton?.addEventListener("click", () => {
    if (!selectedProduct) {
      return;
    }
    addToCart(
      selectedProduct.title,
      selectedProduct.price,
      selectedProduct.id,
      selectedProduct.artisan,
      normalizeQuantity(detailQuantityControl?.querySelector(".quantity-value")?.value)
    );
    setLocalizedText(detailAddButton, "product.addedToCart");
    window.setTimeout(() => {
      setLocalizedText(detailAddButton, "product.add");
    }, 1000);
  });

  detailBuyNowButton?.addEventListener("click", () => {
    if (!selectedProduct) {
      return;
    }
    openCheckout([{
      title: selectedProduct.title,
      price: selectedProduct.price,
      qty: normalizeQuantity(detailQuantityControl?.querySelector(".quantity-value")?.value),
      product_id: selectedProduct.id || null,
      artisan_name: selectedProduct.artisan || "",
    }], true);
  });

  const revealTargetSelector = [
    ".hero-content",
    ".hero-visual",
    "#categories .section-heading",
    ".category-card",
    "#featured-products .section-heading",
    ".product-card",
    ".artisan-grid > *",
    ".about-card",
    ".contact-grid > *",
    ".artisan-upload-section",
  ].join(", ");
  const tiltCardSelector = ".hero-visual, .product-card";
  const initializedTiltCards = new WeakSet();
  let revealObserver = null;

  function registerRevealTargets(root = document) {
    if (!revealObserver) {
      return;
    }

    const targets = [];
    if (root instanceof Element && root.matches(revealTargetSelector)) {
      targets.push(root);
    }
    targets.push(...root.querySelectorAll(revealTargetSelector));

    targets.forEach((target) => {
      if (target.classList.contains("motion-reveal")) {
        return;
      }

      const siblings = Array.from(target.parentElement?.children || [])
        .filter((sibling) => sibling.matches(revealTargetSelector));
      const revealIndex = Math.max(0, siblings.indexOf(target));
      target.style.setProperty("--reveal-delay", `${Math.min(revealIndex, 4) * 80}ms`);
      target.classList.add("motion-reveal");
      revealObserver.observe(target);
    });
  }

  function initializeTiltCard(card) {
    const tiltAvailable = !reducedMotionPreference.matches &&
      window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    if (!tiltAvailable || initializedTiltCards.has(card)) {
      return;
    }

    initializedTiltCards.add(card);
    let frame = 0;
    let pointerX = 0;
    let pointerY = 0;

    card.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") {
        return;
      }
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame) {
        return;
      }

      frame = window.requestAnimationFrame(() => {
        frame = 0;
        const bounds = card.getBoundingClientRect();
        if (!bounds.width || !bounds.height) {
          return;
        }

        const x = Math.max(0, Math.min(1, (pointerX - bounds.left) / bounds.width));
        const y = Math.max(0, Math.min(1, (pointerY - bounds.top) / bounds.height));
        card.classList.add("is-tilting");
        card.style.setProperty("--tilt-x", `${(0.5 - y) * 16}deg`);
        card.style.setProperty("--tilt-y", `${(x - 0.5) * 16}deg`);
        card.style.setProperty("--light-x", `${x * 100}%`);
        card.style.setProperty("--light-y", `${y * 100}%`);
      });
    });

    const resetTilt = () => {
      if (frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
      card.classList.remove("is-tilting");
    };
    card.addEventListener("pointerleave", resetTilt);
    card.addEventListener("pointercancel", resetTilt);
  }

  function initializeTiltCards(root = document) {
    const cards = [];
    if (root instanceof Element && root.matches(tiltCardSelector)) {
      cards.push(root);
    }
    cards.push(...root.querySelectorAll(tiltCardSelector));
    cards.forEach(initializeTiltCard);
  }

  if (!reducedMotionPreference.matches && "IntersectionObserver" in window) {
    revealObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) {
          return;
        }
        const target = entry.target;
        const delay = Number.parseInt(target.style.getPropertyValue("--reveal-delay"), 10) || 0;
        target.classList.add("motion-revealed");
        observer.unobserve(target);
        window.setTimeout(() => target.style.removeProperty("--reveal-delay"), 750 + delay);
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });
    registerRevealTargets();
    document.documentElement.classList.add("motion-effects-ready");
  }
  initializeTiltCards();

  const productGridForDetails = document.querySelector(".product-grid");
  if (productGridForDetails) {
    productGridForDetails.addEventListener("click", (event) => {
      const target = event.target;
      if (!(target instanceof Element)) {
        return;
      }

      const buyNowButton = target.closest(".buy-now");
      if (buyNowButton) {
        const card = buyNowButton.closest(".product-card");
        if (card) {
          const product = productFromCard(card);
          openCheckout([{
            title: product.title,
            price: product.price,
            qty: normalizeQuantity(card.querySelector(".product-quantity-control .quantity-value")?.value),
            product_id: product.id || null,
            artisan_name: product.artisan || "",
          }], true);
        }
        return;
      }

      if (target.closest(".add-to-cart, .artisan-authenticity, a, input, button")) {
        return;
      }

      const card = target.closest(".product-card");
      if (card) {
        openProductDetails(productFromCard(card), card);
      }
    });

    productGridForDetails.addEventListener("keydown", (event) => {
      const card = event.target instanceof Element
        ? event.target.closest(".product-card")
        : null;
      if ((event.key !== "Enter" && event.key !== " ") || !card || event.target !== card) {
        return;
      }
      event.preventDefault();
      openProductDetails(productFromCard(card), card);
    });
  }

  const searchInput = document.querySelector("#product-search");
  let productCards = document.querySelectorAll(".product-card");
  const emptySearchMessage = document.querySelector("#search-empty");
  let activeCategory = "all";

  function applyProductSearch(query) {
    const normalizedQuery = query.trim().toLowerCase();
    let visibleProducts = 0;
    productCards = document.querySelectorAll(".product-card");

    productCards.forEach((card) => {
      const categoryElement = card.querySelector(".product-category");
      const categoryLabel = categoryElement?.textContent.trim().toLowerCase();
      const categoryKey = categoryElement?.dataset.filterCategory;
      const categoryMatches =
        activeCategory === "all" ||
        (categoryKey ? categoryKey === activeCategory : categoryLabel && categoryLabel.includes(activeCategory));
      const matches =
        categoryMatches &&
        card.textContent.toLowerCase().includes(normalizedQuery);
      card.hidden = !matches;
      if (matches) {
        visibleProducts += 1;
      }
    });

    if (emptySearchMessage) {
      emptySearchMessage.hidden = visibleProducts > 0;
    }
  }

  if (searchInput) {
    searchInput.addEventListener("input", () => {
      applyProductSearch(searchInput.value);
    });
  }

  function setActiveCategoryFilter(category) {
    document.querySelectorAll(".filter-btn").forEach((button) => {
      const isActive = button.dataset.category === category;
      button.classList.toggle("active", isActive);
      button.setAttribute("aria-pressed", String(isActive));
    });
  }

  document.querySelectorAll(".filter-btn").forEach((filterButton) => {
    filterButton.addEventListener("click", () => {
      activeCategory = filterButton.dataset.category || "all";
      setActiveCategoryFilter(activeCategory);
      applyProductSearch(searchInput?.value || "");
    });
  });

  document.querySelectorAll(".category-card").forEach((categoryCard) => {
    categoryCard.addEventListener("click", (event) => {
      event.preventDefault();
      const heading = categoryCard.querySelector("h3");
      const categoryName = heading?.textContent.trim() || "";
      if (searchInput) {
        const filterCategory = categoryCard.dataset.category ||
          (categoryName.includes("Textiles")
            ? "textiles"
            : categoryName.includes("Wooden")
              ? "woodwork"
              : "pottery");
        activeCategory = filterCategory;
        setActiveCategoryFilter(filterCategory);
        searchInput.value = "";
        applyProductSearch("");
        document.querySelector("#featured-products")?.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  const searchLink = document.querySelector(".search-link");
  if (searchLink && searchInput) {
    searchLink.addEventListener("click", () => searchInput.focus());
  }

  const artisanForm = document.querySelector("#artisan-product-form");
  const photoInput = document.querySelector("#artisan-photo");
  const sidePhotoInput = document.querySelector("#artisan-side-photo");
  const backPhotoInput = document.querySelector("#artisan-back-photo");
  const photoPreview = document.querySelector("#artisan-photo-preview");
  const uploadStatus = document.querySelector("#artisan-upload-status");
  const renderedSupabaseIds = new Set();
  const deletedSupabaseIds = new Set();
  const artisanProductsList = document.querySelector("#artisan-products-list");
  const artisanProductsStatus = document.querySelector("#artisan-products-status");
  const artisanTotalProducts = document.querySelector("#artisan-total-products");
  const artisanTotalOrders = document.querySelector("#artisan-total-orders");
  const artisanTotalQuantity = document.querySelector("#artisan-total-quantity");
  let artisanDashboardRequest = 0;
  let preparedImages = { front: "", side: "", back: "" };
  const imageLoadVersions = { front: 0, side: 0, back: 0 };

  clearArtisanDashboard = () => {
    artisanDashboardRequest += 1;
    artisanProductsList?.replaceChildren();
    if (artisanProductsStatus) setPlainText(artisanProductsStatus, "");
    if (artisanTotalProducts) artisanTotalProducts.textContent = "0";
    if (artisanTotalOrders) artisanTotalOrders.textContent = "0";
    if (artisanTotalQuantity) artisanTotalQuantity.textContent = "0";
  };

  function renderArtisanProducts(products, salesByProduct, salesAvailable) {
    if (!artisanProductsList) {
      return;
    }

    artisanProductsList.replaceChildren();
    if (artisanTotalProducts) artisanTotalProducts.textContent = String(products.length);

    if (products.length === 0) {
      const empty = document.createElement("p");
      empty.className = "artisan-products-empty";
      empty.dataset.i18n = "artisan.emptyProducts";
      empty.textContent = t("artisan.emptyProducts");
      artisanProductsList.append(empty);
      if (artisanTotalOrders) artisanTotalOrders.textContent = "0";
      if (artisanTotalQuantity) artisanTotalQuantity.textContent = "0";
      return;
    }

    const allOrderIds = new Set();
    let totalQuantity = 0;
    products.forEach((product) => {
      const sales = salesByProduct.get(String(product.id)) || { orders: 0, quantity: 0, orderIds: new Set() };
      sales.orderIds.forEach((id) => allOrderIds.add(id));
      totalQuantity += sales.quantity;

      const card = document.createElement("article");
      card.className = "artisan-owned-product";
      const title = document.createElement("h4");
      title.textContent = product.title;
      const salesDetails = document.createElement("p");
      salesDetails.className = "artisan-owned-product-sales";
      if (salesAvailable) {
        setLocalizedText(salesDetails, "artisan.productSales", {
          orders: sales.orders,
          quantity: sales.quantity,
        });
      } else {
        setPlainText(salesDetails, t("artisan.salesUnavailable"));
      }

      const deleteButton = document.createElement("button");
      deleteButton.type = "button";
      deleteButton.className = "btn artisan-delete-button";
      deleteButton.dataset.i18n = "artisan.delete";
      deleteButton.textContent = t("artisan.delete");
      deleteButton.addEventListener("click", () => deleteArtisanProduct(product, deleteButton));

      card.append(title, salesDetails, deleteButton);
      artisanProductsList.append(card);
    });

    if (artisanTotalOrders) artisanTotalOrders.textContent = salesAvailable ? String(allOrderIds.size) : "—";
    if (artisanTotalQuantity) artisanTotalQuantity.textContent = salesAvailable ? String(totalQuantity) : "—";
  }

  async function deleteArtisanProduct(product, button) {
    if (!currentAuthUser || currentAuthRole !== "artisan" ||
        String(product.artisan_id) !== String(currentAuthUser.id)) {
      setPlainText(artisanProductsStatus, t("artisan.deleteDenied"));
      return;
    }
    if (!window.confirm(t("artisan.confirmDelete", { title: product.title }))) {
      return;
    }

    button.disabled = true;
    try {
      const { data, error } = await supabaseClient
        .from(PRODUCTS_TABLE)
        .delete()
        .eq("id", product.id)
        .eq("artisan_id", currentAuthUser.id)
        .select("id");

      if (error) {
        throw error;
      }
      if (!Array.isArray(data) || data.length === 0) {
        throw new Error(t("artisan.deleteDenied"));
      }

      removePublishedProduct(product.id);
      await refreshArtisanDashboard();
      if (!artisanProductsStatus?.textContent) {
        setLocalizedText(artisanProductsStatus, "artisan.productDeleted", { title: product.title });
      }
    } catch (error) {
      console.error("Could not delete the artisan's product.", error);
      if (String(error?.code || "") === "23503") {
        setLocalizedText(artisanProductsStatus, "artisan.deleteHasOrders");
      } else if (String(error?.code || "") === "42501") {
        setLocalizedText(artisanProductsStatus, "artisan.deletePermissionDenied");
      } else if (error?.message) {
        setLocalizedText(artisanProductsStatus, "artisan.deleteFailedWithReason", {
          reason: error.message,
        });
      } else {
        setLocalizedText(artisanProductsStatus, "artisan.deleteFailed");
      }
      button.disabled = false;
    }
  }

  refreshArtisanDashboard = async () => {
    const userId = currentAuthUser?.id;
    if (!userId || currentAuthRole !== "artisan" || !supabaseClient) {
      clearArtisanDashboard();
      return;
    }

    const requestId = ++artisanDashboardRequest;
    setPlainText(artisanProductsStatus, "");
    if (artisanProductsList) artisanProductsList.replaceChildren();
    if (artisanTotalProducts) artisanTotalProducts.textContent = "0";
    if (artisanTotalOrders) artisanTotalOrders.textContent = "0";
    if (artisanTotalQuantity) artisanTotalQuantity.textContent = "0";

    try {
      const ownedRows = [];
      const pageSize = 1000;
      let offset = 0;
      let totalRows = null;
      while (totalRows === null || offset < totalRows) {
        const { data, error, count } = await supabaseClient
          .from(PRODUCTS_TABLE)
          .select("*", { count: "exact" })
          .eq("artisan_id", userId)
          .order("created_at", { ascending: false })
          .range(offset, offset + pageSize - 1);

        if (error) {
          throw error;
        }
        if (!Array.isArray(data) || data.length === 0) {
          if (totalRows !== null && offset < totalRows) {
            throw new Error("Supabase returned fewer artisan products than its exact row count.");
          }
          break;
        }

        ownedRows.push(...data);
        totalRows = Number.isInteger(count) ? count : null;
        offset += data.length;
        if (totalRows === null && data.length < pageSize) {
          break;
        }
      }
      if (requestId !== artisanDashboardRequest || currentAuthUser?.id !== userId) {
        return;
      }

      const ownedProducts = ownedRows
        .filter((row) => String(row.artisan_id) === String(userId))
        .map(mapSupabaseProduct);
      const productIds = ownedProducts
        .map((product) => product.id)
        .filter((id) => id !== undefined && id !== null);
      const salesByProduct = new Map();
      let salesAvailable = true;

      if (productIds.length > 0) {
        try {
          const { data: orderItems, error: salesError } = await supabaseClient
            .from("order_items")
            .select("product_id, quantity, order_id")
            .in("product_id", productIds);

          if (salesError) {
            throw salesError;
          }

          const ordersByProduct = new Map();
          (Array.isArray(orderItems) ? orderItems : []).forEach((item) => {
            const key = String(item.product_id);
            const sales = salesByProduct.get(key) || { orders: 0, quantity: 0, orderIds: new Set() };
            const orderIds = ordersByProduct.get(key) || new Set();
            const quantity = Number(item.quantity);
            if (item.order_id !== null && item.order_id !== undefined) {
              orderIds.add(String(item.order_id));
              sales.orderIds.add(String(item.order_id));
            }
            sales.quantity += Number.isFinite(quantity) && quantity > 0 ? quantity : 0;
            sales.orders = orderIds.size;
            ordersByProduct.set(key, orderIds);
            salesByProduct.set(key, sales);
          });
        } catch (salesError) {
          salesAvailable = false;
          console.error("Could not load sales for the artisan's products.", salesError);
          setPlainText(artisanProductsStatus, salesError?.message || t("artisan.salesUnavailable"));
        }
      }

      if (requestId !== artisanDashboardRequest || currentAuthUser?.id !== userId) {
        return;
      }
      renderArtisanProducts(ownedProducts, salesByProduct, salesAvailable);
    } catch (error) {
      if (requestId !== artisanDashboardRequest) {
        return;
      }
      console.error("Could not load the artisan's products and sales.", error);
      if (artisanProductsStatus) {
        setPlainText(artisanProductsStatus, error?.message || t("artisan.salesUnavailable"));
      }
      if (artisanTotalOrders) artisanTotalOrders.textContent = "—";
      if (artisanTotalQuantity) artisanTotalQuantity.textContent = "—";
      if (artisanTotalProducts) artisanTotalProducts.textContent = "—";
    }
  };
  clearArtisanDashboard();
  if (currentAuthUser && currentAuthRole === "artisan") {
    refreshArtisanDashboard();
  }

  function mapSupabaseProduct(row) {
    const frontUrl = row.front_image_url || row.image_url || row.image || "";
    const sideUrl = row.side_image_url || frontUrl;
    const backUrl = row.back_image_url || frontUrl;
    const parsedPrice = Number(row.price);

    return {
      id: row.id,
      artisan_id: row.artisan_id,
      title: row.title || "Handcrafted product",
      artisan: row.artisan_name || row.artisan || "",
      origin: row.origin_story || row.origin || "",
      category: row.category || "",
      price: Number.isFinite(parsedPrice) && parsedPrice >= 0 ? parsedPrice : 0,
      image: frontUrl,
      images: {
        front: frontUrl,
        side: sideUrl,
        back: backUrl,
      },
    };
  }

  function resizePhoto(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.addEventListener("error", () => reject(new Error("Could not read the selected photo.")), { once: true });
      reader.addEventListener("load", () => {
        const image = new Image();
        image.addEventListener("error", () => reject(new Error("Could not decode the selected photo.")), { once: true });
        image.addEventListener("load", () => {
          if (!image.width || !image.height) {
            reject(new Error("The selected photo has invalid dimensions."));
            return;
          }
          const maxDimension = 1200;
          const scale = Math.min(1, maxDimension / Math.max(image.width, image.height));
          const canvas = document.createElement("canvas");
          canvas.width = Math.max(1, Math.round(image.width * scale));
          canvas.height = Math.max(1, Math.round(image.height * scale));
          const context = canvas.getContext("2d");
          if (!context) {
            reject(new Error("Your browser could not process this image."));
            return;
          }

          context.fillStyle = "#FFFFFF";
          context.fillRect(0, 0, canvas.width, canvas.height);
          context.drawImage(image, 0, 0, canvas.width, canvas.height);
          try {
            resolve(canvas.toDataURL("image/jpeg", 0.85));
          } catch (error) {
            reject(error);
          }
        }, { once: true });
        image.src = reader.result;
      }, { once: true });
      reader.readAsDataURL(file);
    });
  }

  function dataUrlToBlob(dataUrl) {
    const [header, base64] = dataUrl.split(",");
    const mimeMatch = header?.match(/data:(.*?);base64/);
    const mimeType = mimeMatch?.[1] || "image/jpeg";
    const binary = atob(base64 || "");
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mimeType });
  }

  async function uploadImageToBucket(dataUrl, angle) {
    if (!dataUrl) {
      return "";
    }
    if (!supabaseClient) {
      throw new Error("Supabase client is not initialized.");
    }

    const blob = dataUrlToBlob(dataUrl);
    const safeSlug = String(angle || "photo").replace(/[^a-z0-9_-]/gi, "_");
    const filePath = `${Date.now()}-${safeSlug}-${Math.random().toString(36).slice(2, 8)}.jpg`;

    const { error: uploadError } = await supabaseClient.storage
      .from(IMAGES_BUCKET)
      .upload(filePath, blob, {
        contentType: blob.type || "image/jpeg",
        upsert: false,
      });

    if (uploadError) {
      throw uploadError;
    }

    const { data: urlData } = supabaseClient.storage
      .from(IMAGES_BUCKET)
      .getPublicUrl(filePath);

    if (!urlData?.publicUrl) {
      throw new Error(`Could not resolve public URL for ${angle} image.`);
    }

    return urlData.publicUrl;
  }

  function addPublishedProduct(product) {
    if (product.id !== undefined && product.id !== null) {
      if (deletedSupabaseIds.has(String(product.id))) {
        return;
      }
      if (renderedSupabaseIds.has(product.id)) {
        return;
      }
      renderedSupabaseIds.add(product.id);
    }

    const productGrid = document.querySelector(".product-grid");
    if (!productGrid) {
      return;
    }

    const card = document.createElement("article");
    card.className = "product-card artisan-submitted-card";
    card.tabIndex = 0;
    if (product.id !== undefined && product.id !== null) {
      card.dataset.productId = String(product.id);
    }
    card.setAttribute("aria-label", `View product details: ${product.title}`);
    dynamicProductDetails.set(card, product);

    const image = document.createElement("img");
    image.src = product.images?.front || product.image;
    image.alt = product.title;

    const content = document.createElement("div");
    content.className = "product-card-content";

    const category = document.createElement("span");
    category.className = "product-category";
    category.textContent = product.category;

    const title = document.createElement("h3");
    title.textContent = product.title;

    const ratingSummary = document.createElement("p");
    ratingSummary.className = "product-rating-summary";
    ratingSummary.dataset.productId = String(product.id ?? "");
    renderProductRatingSummary(ratingSummary, product.id);

    const artisan = document.createElement("p");
    artisan.className = "product-artisan";
    if (product.artisan) {
      setLocalizedText(artisan, "product.by", { name: product.artisan });
    }

    if (product.origin) {
      const origin = document.createElement("p");
      origin.className = "product-origin";
      origin.textContent = product.origin;
      content.append(category, title, ratingSummary, artisan, origin);
    } else {
      content.append(category, title, ratingSummary, artisan);
    }

    const authenticity = document.createElement("details");
    authenticity.className = "artisan-authenticity";

    const authenticityBadge = document.createElement("summary");
    authenticityBadge.dataset.i18n = "product.handFinished";
    authenticityBadge.textContent = `✦ ${t("product.handFinished")}`;

    const authenticityNote = document.createElement("p");
    authenticityNote.dataset.i18n = "product.authenticityNote";
    authenticityNote.textContent = t("product.authenticityNote");

    authenticity.append(authenticityBadge, authenticityNote);
    content.append(authenticity);

    const price = document.createElement("p");
    price.className = "product-price";
    price.textContent = `₹${Number(product.price || 0).toLocaleString("en-IN")}`;

    const quantityControl = createQuantityControl("product-quantity-control", 1);
    const button = document.createElement("button");
    button.type = "button";
    button.className = "btn btn-secondary add-to-cart";
    button.dataset.i18n = "product.add";
    button.textContent = t("product.add");
    bindAddToCartButton(button, () => ({
      title: product.title,
      price: product.price,
      id: product.id,
      artisan: product.artisan,
    }));

    const buyNowButton = document.createElement("button");
    buyNowButton.type = "button";
    buyNowButton.className = "btn btn-primary buy-now";
    buyNowButton.dataset.i18n = "product.buy";
    buyNowButton.textContent = t("product.buy");

    content.append(price, quantityControl, button, buyNowButton);
    card.append(image, content);
    productGrid.append(card);
    initializeTiltCards(card);
    registerRevealTargets(card);
  }

  function removePublishedProduct(productId) {
    const id = String(productId);
    deletedSupabaseIds.add(id);
    document.querySelectorAll(".artisan-submitted-card").forEach((card) => {
      if (card.dataset.productId === id) {
        card.remove();
      }
    });
    renderedSupabaseIds.delete(productId);
    applyProductSearch(searchInput?.value || "");
  }

  async function loadProductsFromSupabase() {
    if (!supabaseClient) {
      console.warn("Supabase client is not available; skipping remote product load.");
      return;
    }

    try {
      const { data, error } = await supabaseClient
        .from(PRODUCTS_TABLE)
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        throw error;
      }

      if (Array.isArray(data)) {
        data.map(mapSupabaseProduct).forEach(addPublishedProduct);
        applyProductSearch(searchInput?.value || "");
      }
    } catch (error) {
      console.error("Could not load KalaSetu products from Supabase.", error);
    }
  }

  const angleFileInputs = {
    front: photoInput,
    side: sidePhotoInput,
    back: backPhotoInput,
  };

  Object.entries(angleFileInputs).forEach(([angle, input]) => {
    if (!input) {
      return;
    }

    input.addEventListener("change", async () => {
      const version = ++imageLoadVersions[angle];
      const file = input.files?.[0];
      preparedImages[angle] = "";

      if (angle === "front" && photoPreview) {
        photoPreview.removeAttribute("src");
        photoPreview.style.display = "none";
      }

      if (!file) {
        return;
      }
      if (!file.type.startsWith("image/")) {
        input.value = "";
        setLocalizedText(uploadStatus, "artisan.invalidPhoto");
        return;
      }

      try {
        const resizedImage = await resizePhoto(file);
        if (version !== imageLoadVersions[angle]) {
          return;
        }
        preparedImages[angle] = resizedImage;
        if (angle === "front" && photoPreview) {
          photoPreview.src = resizedImage;
          photoPreview.style.display = "block";
        }
        if (angle === "front") {
          setLocalizedText(uploadStatus, "artisan.photoReady");
        } else {
          setLocalizedText(uploadStatus, "artisan.anglePhotoReady", {
            angle: t(`product.${angle}`),
          });
        }
      } catch (error) {
        if (version !== imageLoadVersions[angle]) {
          return;
        }
        console.error(`Could not process the ${angle} product photo.`, error);
        input.value = "";
        setLocalizedText(uploadStatus, "artisan.photoProcessingFailed");
      }
    });
  });

  loadProductsFromSupabase();
  loadProductReviewStats();

  if (artisanForm) {
    const submitButton = artisanForm.querySelector('button[type="submit"]');

    ["#artisan-title", "#artisan-name", "#artisan-origin", "#artisan-category"].forEach((selector) => {
      const input = artisanForm.querySelector(selector);
      input?.addEventListener("blur", () => {
        input.value = input.value.trim();
      });
    });

    artisanForm.addEventListener("reset", () => {
      preparedImages = { front: "", side: "", back: "" };
      Object.keys(imageLoadVersions).forEach((angle) => {
        imageLoadVersions[angle] += 1;
      });
      if (photoPreview) {
        photoPreview.removeAttribute("src");
        photoPreview.style.display = "none";
      }
    });

    artisanForm.addEventListener("submit", async (event) => {
      event.preventDefault();

      if (!currentAuthUser || currentAuthRole !== "artisan") {
        setLocalizedText(uploadStatus, "artisan.signinRequired");
        return;
      }

      const titleInput = document.querySelector("#artisan-title");
      const nameInput = document.querySelector("#artisan-name");
      const originInput = document.querySelector("#artisan-origin");
      const categoryInput = document.querySelector("#artisan-category");
      const priceInput = document.querySelector("#artisan-price");
      const photoFile = photoInput?.files?.[0];
      const title = titleInput?.value.trim() || "";
      const artisanName = nameInput?.value.trim() || "";
      const origin = originInput?.value.trim() || "";
      const category = categoryInput?.value.trim() || "";
      const productPrice = Number(priceInput?.value);

      if (titleInput) titleInput.value = title;
      if (nameInput) nameInput.value = artisanName;
      if (originInput) originInput.value = origin;
      if (categoryInput) categoryInput.value = category;

      if (!title) {
        setLocalizedText(uploadStatus, "artisan.productNameRequired");
        titleInput?.focus();
        return;
      }
      if (!artisanName) {
        setLocalizedText(uploadStatus, "artisan.nameRequired");
        nameInput?.focus();
        return;
      }
      if (!category) {
        setLocalizedText(uploadStatus, "artisan.categoryRequired");
        categoryInput?.focus();
        return;
      }
      if (!Number.isFinite(productPrice) || productPrice <= 0) {
        setLocalizedText(uploadStatus, "artisan.priceRequired");
        priceInput?.focus();
        return;
      }
      if (!photoFile) {
        setLocalizedText(uploadStatus, "artisan.invalidPhoto");
        photoInput?.focus();
        return;
      }

      if (!photoFile.type.startsWith("image/")) {
        setLocalizedText(uploadStatus, "artisan.invalidPhoto");
        return;
      }

      if (!preparedImages.front) {
        setLocalizedText(uploadStatus, "artisan.waitingMainPhoto");
        return;
      }

      if ((sidePhotoInput?.files?.length && !preparedImages.side) ||
          (backPhotoInput?.files?.length && !preparedImages.back)) {
        setLocalizedText(uploadStatus, "artisan.waitingAnglePhotos");
        return;
      }

      if (!supabaseClient) {
        setLocalizedText(uploadStatus, "artisan.supabaseMissing");
        return;
      }

      if (submitButton) submitButton.disabled = true;
      setLocalizedText(uploadStatus, "artisan.publishing");

      try {
        const frontUrl = await uploadImageToBucket(preparedImages.front, "front");
        const sideUrl = preparedImages.side
          ? await uploadImageToBucket(preparedImages.side, "side")
          : frontUrl;
        const backUrl = preparedImages.back
          ? await uploadImageToBucket(preparedImages.back, "back")
          : frontUrl;

        const { data: insertedRows, error: insertError } = await supabaseClient
          .from(PRODUCTS_TABLE)
          .insert([
            {
              title,
              category,
              price: productPrice,
              artisan_name: artisanName,
              artisan_id: currentAuthUser.id,
              origin_story: origin,
              front_image_url: frontUrl,
              side_image_url: sideUrl,
              back_image_url: backUrl,
            },
          ])
          .select();

        if (insertError) {
          throw insertError;
        }

        const insertedRow = Array.isArray(insertedRows) && insertedRows[0]
          ? insertedRows[0]
          : {
              title,
              category,
              price: productPrice,
              artisan_name: artisanName,
              artisan_id: currentAuthUser.id,
              origin_story: origin,
              front_image_url: frontUrl,
              side_image_url: sideUrl,
              back_image_url: backUrl,
            };

        const product = mapSupabaseProduct(insertedRow);
        addPublishedProduct(product);
        await refreshArtisanDashboard();
        if (searchInput?.value) {
          applyProductSearch(searchInput.value);
        }

        setLocalizedText(uploadStatus, "artisan.published", { title });
        artisanForm.reset();
        if (photoPreview) {
          photoPreview.removeAttribute("src");
          photoPreview.style.display = "none";
        }
      } catch (error) {
        console.error("Could not publish product to Supabase.", error);
        if (uploadStatus) {
          setPlainText(uploadStatus, error?.message || t("artisan.publishFailed"));
        }
      } finally {
        if (submitButton) submitButton.disabled = false;
      }
    });
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const formData = new FormData(contactForm);
      const name = String(formData.get("name") || "").trim();
      const email = String(formData.get("email") || "").trim();
      const message = String(formData.get("message") || "").trim();
      const status = document.querySelector("#contact-status");
      const nameInput = contactForm.querySelector("#name");
      const emailInput = contactForm.querySelector("#email");
      const messageInput = contactForm.querySelector("#message");

      if (nameInput) nameInput.value = name;
      if (emailInput) emailInput.value = email;
      if (messageInput) messageInput.value = message;

      if (!name) {
        setLocalizedText(status, "contact.nameRequired");
        nameInput?.focus();
        return;
      }
      if (!email) {
        setLocalizedText(status, "contact.emailRequired");
        emailInput?.focus();
        return;
      }
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        setLocalizedText(status, "contact.emailInvalid");
        emailInput?.focus();
        return;
      }
      if (!message) {
        setLocalizedText(status, "contact.messageRequired");
        messageInput?.focus();
        return;
      }

      const subject = encodeURIComponent(`KalaSetu enquiry from ${name}`);
      const body = encodeURIComponent(
        `Name: ${name}\nEmail: ${email}\n\n${message}`
      );
      setLocalizedText(status, "contact.mailReady");
      try {
        window.location.href = `mailto:hello@kalasetu.com?subject=${subject}&body=${body}`;
      } catch (error) {
        console.error("Could not open the email application.", error);
        if (status) {
          setPlainText(status, t("contact.mailFailed"));
        }
      }
    });
  }

  languageInitialized = true;
  updateCartUI();
});