export interface ColorToken {
  name: string;
  hex: string;
  usage: string;
}

export interface TypographySpec {
  role: string;
  family: string;
  weight: string;
  usage: string;
}

export interface AppScreenSpec {
  id: string;
  number: string;
  name: string;
  section?: string;
  routeFile: string;
  headline: string;
  description: string;
  interactions: string[];
  components: string[];
  placeholderCaption: string;
  screenshotSrc?: string;
}

export interface UserFlowStep {
  step: string;
  title: string;
  detail: string;
}

export interface AppReview {
  author: string;
  role: string;
  quote: string;
  focus: string;
}

export interface CompetitorSwotSpec {
  name: string;
  iconKind: "bank" | "tracker" | "marketplace" | "storefront";
  strengths: string[];
  opportunities: string[];
  weaknesses: string[];
  threats: string[];
  summary: string;
}

export interface MobileAppProject {
  slug: "kyro" | "crave";
  index: string;
  name: string;
  tagline: string;
  category: string;
  filterCategories: string[];
  summary: string;
  backgroundParagraphs: string[];
  problemContext: string;
  hmwQuestion: string;
  problemStatement: string;
  uxSolution: string;
  competitors: CompetitorSwotSpec[];
  repoUrl: string;
  liveUrl: string;
  accentHex: string;
  accentSecondaryHex: string;
  accentGlowRgba: string;
  logoSrc: string;
  platforms: string[];
  techStack: string[];
  /**
   * Drop your home screen image into `public/mobile/<slug>-home.png`
   * and set `homeScreenshotSrc: "/mobile/<slug>-home.png"` when ready.
   */
  homeScreenshotSrc?: string;
  placeholderHint: string;
  highlights: { label: string; value: string; note: string }[];
  bentoPillars: { eyebrow: string; title: string; detail: string }[];
  colors: ColorToken[];
  typography: TypographySpec[];
  screens: AppScreenSpec[];
  userFlow: UserFlowStep[];
  reviews: AppReview[];
}

export const mobileApps: MobileAppProject[] = [
  {
    slug: "kyro",
    index: "01",
    name: "KYRO",
    tagline: "Cards & Payments Mobile Wallet",
    category: "FinTech Mobile UI/UX • iOS, Android & Web",
    filterCategories: ["FinTech", "iOS & Android", "Expo"],
    summary:
      "A high-contrast FinTech wallet and virtual card platform engineered with Expo, NativeWind, and Zustand—combining instant virtual card issuance, granular security controls, and segmented spending telemetry.",
    backgroundParagraphs: [
      "Most everyday spenders now hold multiple physical cards, virtual single-use cards, and UPI handles across separate banking portals—yet checking a CVV, freezing a misplaced card, or auditing category limits still means tapping through five layers of nested menus.",
      "KYRO began as a UX architecture exploration into how high-frequency card management could feel as immediate as unlocking a phone. Instead of burying security switches behind account sub-pages, every card action and spending telemetry bar lives directly within thumb reach of the active card deck.",
      "Engineered end-to-end with Expo, NativeWind, and Zustand, the experience pairs OLED-black financial clarity with ISO ID-1 card proportions, deterministic optimistic updates, and seamless parity across iOS, Android, and Web.",
    ],
    problemContext:
      "Cardholders need a unified, distraction-free wallet to issue virtual cards, reveal sensitive credentials safely, enforce per-channel spend rules, and audit cashflow without navigating bloated banking menus.",
    hmwQuestion:
      "How might we design a tactile, zero-clutter card wallet that surfaces real-time security toggles, limit telemetry, and instant card actions right at the point of spend?",
    problemStatement:
      "Traditional banking apps bury essential card controls—freezing cards, checking CVVs, and monitoring category burn—deep inside cluttered settings menus.",
    uxSolution:
      "KYRO surfaces an interactive card deck and quick-action command bar on the home canvas, backed by glassmorphic modals, tactile PIN workflows, and dual Dark Obsidian / Light Slate themes.",
    competitors: [
      {
        name: "Legacy Banking Apps",
        iconKind: "bank",
        strengths: [
          "Regulated custody and direct checking or settlement accounts.",
          "Deep multi-year statement archives for compliance and tax verification.",
        ],
        opportunities: [
          "Surface instant freeze and virtual card actions on the home deck.",
          "Replace dense statement PDFs with visual category burn telemetry.",
        ],
        weaknesses: [
          "Card freeze, PIN, and channel controls buried inside nested menus.",
          "Repeated re-authentication friction just to copy virtual card digits.",
        ],
        threats: [
          "Focused neobank wallets capturing everyday tap-to-pay mindshare.",
          "Users routing daily spend through agile virtual card wrappers.",
        ],
        summary:
          "Incumbent banking apps prioritize institutional depth over everyday speed. While trusted for core deposits, friction around quick card locks, channel toggles, and visual card differentiation pushes users toward dedicated wallets for daily transactions.",
      },
      {
        name: "Standalone Spend Trackers",
        iconKind: "tracker",
        strengths: [
          "Clear monthly category charts and budget threshold notifications.",
          "Lightweight onboarding focused strictly on cashflow awareness.",
        ],
        opportunities: [
          "Pair real-time spend analytics with direct card-level enforcement.",
          "Unify Money In / Money Out metrics alongside card PIN and freeze controls.",
        ],
        weaknesses: [
          "Read-only visibility with no ability to freeze or provision virtual cards.",
          "Relies on delayed SMS parsing or fragile bank aggregator syncs.",
        ],
        threats: [
          "Native wallet telemetry making passive budget apps redundant.",
          "Strict open-banking token expiries interrupting transaction updates.",
        ],
        summary:
          "Expense trackers solve passive visibility well, clarifying where money went at month end. Separating insights from execution, however, forces users to switch apps whenever they need to lock a channel, reveal a CVV, or adjust limits.",
      },
    ],
    repoUrl: "https://github.com/architect4182/KYRO",
    liveUrl: "https://kyro-liard.vercel.app",
    accentHex: "#C4B5FD",
    accentSecondaryHex: "#625595",
    accentGlowRgba: "rgba(196, 181, 253, 0.24)",
    logoSrc: "/mobile/kyro-icon.png",
    platforms: ["iOS", "Android", "Expo Web"],
    techStack: [
      "Expo ~58.1",
      "React Native 0.88",
      "TypeScript",
      "NativeWind v5",
      "Zustand v5",
      "Reanimated v4",
      "React Navigation 7",
      "expo-glass-effect",
    ],
    homeScreenshotSrc:
      "https://res.cloudinary.com/difofj393/image/upload/v1797752588/kyro-shot-1_j1bzdy.png",
    placeholderHint: "Cloudinary Home Capture",
    highlights: [
      { label: "Core Screens", value: "5", note: "Tab + Native Stack views" },
      { label: "Card Ratio", value: "1.586", note: "ISO/IEC 7810 ID-1 spec" },
      { label: "Networks", value: "3", note: "Amex, Mastercard, Visa" },
      { label: "State Engine", value: "Zustand", note: "Instant optimistic updates" },
    ],
    bentoPillars: [
      {
        eyebrow: "Tactile Card Geometry",
        title: "Physical & Virtual Parity",
        detail:
          "Every card face adheres to the 1.586 ISO ID-1 aspect ratio with network-specific artwork, masked digits, tap-to-reveal CVV, and animated freeze overlays.",
      },
      {
        eyebrow: "Adaptive Surface System",
        title: "Obsidian Dark & Porcelain Light",
        detail:
          "Semantic palette tokens transition smoothly between true #000000 OLED surfaces with Soft Lavender accents and #F6F7FB surfaces with Midnight Navy contrast.",
      },
      {
        eyebrow: "Zero-Friction Actions",
        title: "Floating Glass Dock & Modals",
        detail:
          "Translucent FloatingTabBar powered by expo-blur pairs with bottom-sheet modals for Send, Add Money, Notifications, and virtual card issuance.",
      },
      {
        eyebrow: "Security Ergonomics",
        title: "Per-Channel Card Controls",
        detail:
          "Single-tap switches for International spend, NFC contactless, Online checkout, and ATM withdrawals alongside dedicated PIN verification modals.",
      },
    ],
    colors: [
      { name: "Soft Lavender", hex: "#C4B5FD", usage: "Dark mode primary CTA & active accents" },
      { name: "Midnight Navy", hex: "#0B1120", usage: "Light mode primary & brand foundation" },
      { name: "Violet Accent", hex: "#625595", usage: "Secondary highlights & spending bars" },
      { name: "Obsidian OLED", hex: "#000000", usage: "Primary dark canvas for high contrast" },
      { name: "Emerald Success", hex: "#059669", usage: "Incoming credits & verified badges" },
      { name: "Slate Mist", hex: "#F6F7FB", usage: "Daylight surface & container hierarchy" },
    ],
    typography: [
      {
        role: "Display & Headlines",
        family: "Mulish",
        weight: "600 / 700",
        usage: "Tight tracking (-0.2) for balances, screen headers, and card section titles",
      },
      {
        role: "Interface & Body",
        family: "Instrument Sans",
        weight: "400 / 500 / 600",
        usage: "Clean neutral legibility across transaction rows, toggles, and modal forms",
      },
      {
        role: "Financial Numerals",
        family: "Source Code Pro",
        weight: "500 Medium",
        usage: "Monospace alignment for masked card digits, CVVs, expiry dates, and UPI IDs",
      },
    ],
    screens: [
      {
        id: "home",
        number: "01",
        name: "Home Dashboard",
        section: "Wallet",
        routeFile: "src/screens/HomeScreen.tsx",
        headline: "Unified Balance, Card Deck & Live Spending Pulse",
        description:
          "Combines an eye-toggle BalanceCard, 5-action quick bar, interactive stacked VirtualCardDeck, monthly SpendingOverview bar chart, and recent ledger preview.",
        interactions: [
          "Toggle balance visibility cleanly without layout shift",
          "Cycle stacked virtual cards or freeze directly from the deck",
          "Launch Send, Receive, Add Money, and Notification modals inline",
        ],
        components: ["BalanceCard", "QuickActions", "VirtualCardDeck", "SpendingOverview", "TransactionList"],
        placeholderCaption: "KYRO Home Screen — Balance, Virtual Card Deck & Quick Actions",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1797752588/kyro-shot-1_j1bzdy.png",
      },
      {
        id: "cards",
        number: "02",
        name: "Cards Vault",
        section: "Cards",
        routeFile: "src/screens/CardsScreen.tsx",
        headline: "Multi-Network Reserve, World Elite & Infinite Card Portfolio",
        description:
          "Showcases brushed-titanium American Express Reserve, textured Mastercard World Elite (•• 7821), and Visa Infinite cards beneath a lavender + New Card provisioning trigger.",
        interactions: [
          "Instant + New Card provisioning flow from vault header",
          "Inspect masked digits, expiry metadata, and contactless status",
          "Native ios_from_right stack transition into per-card controls",
        ],
        components: ["VirtualCardFace", "NewCardModal", "ScreenShell", "FloatingTabBar"],
        placeholderCaption: "Cards Vault — Amex Reserve, Mastercard World Elite & Visa Infinite",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798452095/kyro-shot-1_1_sdyrmi.png",
      },
      {
        id: "card-details",
        number: "03",
        name: "Card Details & Controls",
        section: "Cards",
        routeFile: "src/screens/CardDetailsScreen.tsx",
        headline: "Monthly Limit Telemetry, 2.4% Back Rewards & Channel Toggles",
        description:
          "Dedicated control room with 4 quick actions (Details, Freeze, Copy No., Card PIN), Monthly Limit utilization bar (₹38,400 / ₹1.5L), cycle rewards (₹1,840), and per-channel switches.",
        interactions: [
          "One-tap Details reveal, Snowflake Freeze, Copy No., and Card PIN",
          "Track live ₹38,400 / ₹1.5L cycle spend and 2.4% Back rewards",
          "Toggle International payments, Tap to Pay, Online & ATM channels",
        ],
        components: ["VirtualCardFace", "ToggleSwitch", "CardPinModal", "BlurView"],
        placeholderCaption: "Card Inspector — Actions, Limit Bar & Channel Controls",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798452094/kyro-shot-2_ja6ch8.png",
      },
      {
        id: "activity",
        number: "04",
        name: "Activity Ledger",
        section: "Ledger",
        routeFile: "src/screens/ActivityScreen.tsx",
        headline: "Cashflow Summary, Merchant Search & Chronological Stream",
        description:
          "Pairs Money In (₹45,000, +12.8% vs Nov) and Money Out (₹28,450) telemetry cards with instant merchant search, category pills (All, Expenses, Income, Cards), and grouped transactions.",
        interactions: [
          "Filter seamlessly across All, Expenses, Income, and Cards",
          "Search merchants or categories above TODAY / YESTERDAY groups",
          "Inspect card suffix & payment rails per ledger entry",
        ],
        components: ["CashflowCards", "SearchInput", "TransactionRow", "TransactionReceiptModal"],
        placeholderCaption: "Activity Ledger — Money In/Out & Grouped Transactions",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798452093/kyro-shot-3_vtwmxg.png",
      },
      {
        id: "profile",
        number: "05",
        name: "Profile & Preferences",
        section: "Account",
        routeFile: "src/screens/ProfileScreen.tsx",
        headline: "Verified Identity, HDFC Bank & UPI, Budget & Security Toggles",
        description:
          "Surfaces verified KYRO Reserve member identity with copyable chay@kyro handle and ID: KY-8492, linked HDFC Bank primary account, ₹45,000 budget rule, and Dark Mode / Biometric switches.",
        interactions: [
          "One-tap copy chay@kyro UPI handle & view KYRO Reserve ID",
          "Manage Linked Bank (HDFC ••4412) and ₹45,000 monthly alert limit",
          "Toggle Dark Mode, Biometric Sign-In, Spend Alerts & Travel Currency",
        ],
        components: ["VerifiedAvatar", "SettingsRow", "ToggleSwitch", "KyroLogo"],
        placeholderCaption: "Profile Settings — UPI Handle, Linked Bank & Preferences",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798452094/kyro-shot-4_eow6or.png",
      },
    ],
    userFlow: [
      {
        step: "01",
        title: "Scan Wallet State",
        detail: "Open Home to inspect live INR balance, monthly growth %, and top-of-deck card.",
      },
      {
        step: "02",
        title: "Issue or Inspect Card",
        detail: "Tap any card for ios_from_right drilldown or spawn a virtual card via NewCardModal.",
      },
      {
        step: "03",
        title: "Enforce Channel Rules",
        detail: "Toggle NFC, Online, International, or freeze card state in real time via Zustand.",
      },
      {
        step: "04",
        title: "Audit Every Receipt",
        detail: "Filter card-only spend in Activity and inspect full payment metadata in one tap.",
      },
    ],
    reviews: [
      {
        author: "Siddharth V.",
        role: "Product Designer",
        focus: "Card Stack & Controls",
        quote:
          "Honestly didn't expect a wallet UI to feel this calm. The dark card deck with those soft lavender highlights just works, and freezing a card right from the home screen beats digging through five settings menus.",
      },
      {
        author: "Sneha Reddy",
        role: "Beta Tester",
        focus: "Typography & Readability",
        quote:
          "Checking my balance and tapping Show Details for the CVV is effortless. Switching to monospace for the card digits was such a smart call—it looks crisp and nothing feels squished.",
      },
      {
        author: "Kiran Patel",
        role: "Backend Engineer",
        focus: "Dark Theme & Tab Bar",
        quote:
          "Finally a dark-mode finance app that sticks to real OLED black without harsh neon clutter everywhere. Even the floating bottom bar feels light and stays out of your way.",
      },
    ],
  },
  {
    slug: "crave",
    index: "02",
    name: "Crave",
    tagline: "Modern Food Delivery & Live Tracking",
    category: "Consumer Mobile Commerce • Expo Router",
    filterCategories: ["Consumer", "iOS & Android", "Expo"],
    summary:
      "A crisp botanical-emerald food delivery experience built with Expo Router and React Native Reanimated—featuring visual discovery filters, deep dish customization, coupon checkout, and 4-stage live order tracking.",
    backgroundParagraphs: [
      "Ordering dinner after a long day shouldn't feel like navigating a flashing ad board. Across mainstream delivery apps, stacked promo popups, autoplay banners, and late-stage fee reveals turn a five-minute meal choice into decision fatigue.",
      "Crave was crafted around botanical calm and checkout honesty. High-resolution photography leads the canvas over serene mint-tinted surfaces, while dietary filters, portion sizing, and stacked add-ons compute unit pricing live before the basket opens.",
      "Built on Expo Router's typed navigation graph and React Native Reanimated, Crave extends that composure through fulfillment—turning anxious waiting into a clear four-stage delivery timeline with live courier ETAs anchored right on the home screen.",
    ],
    problemContext:
      "Hungry diners need a serene, predictable ordering platform to filter kitchens by dietary preference, customize portions without hidden markups, validate coupons inline, and follow live courier milestones.",
    hmwQuestion:
      "How might we design an unhurried mobile delivery experience that balances rich culinary discovery with transparent bill calculation and reassuring real-time tracking?",
    problemStatement:
      "Food ordering flows frequently overwhelm diners with dense menus, opaque delivery fees, and clunky customization sheets that stall checkout conversion.",
    uxSolution:
      "Crave structures discovery around calm botanical surfaces, dietary color cues, live unit-price customization, transparent bill breakdowns, and an encouraging 4-stage courier timeline.",
    competitors: [
      {
        name: "Mega Delivery Marketplaces",
        iconKind: "marketplace",
        strengths: [
          "Broad local kitchen inventory and dense courier dispatch fleets.",
          "Familiar saved checkout rails and live street-map ETA views.",
        ],
        opportunities: [
          "Calm discovery surfaces around pure veg, fast, and top-rated pills.",
          "Display net coupon savings and taxes transparently inside the basket.",
        ],
        weaknesses: [
          "Heavy promotional clutter and urgency badges fatigue repeat users.",
          "Unexpected packaging and platform fees revealed only on final pay.",
        ],
        threats: [
          "Checkout drop-offs triggered by late-stage fee surprises.",
          "Notification fatigue pushing diners toward simpler ordering flows.",
        ],
        summary:
          "Large aggregators lead on logistics scale, yet crowd every screen with competing promos and upsell drawers. Simplifying kitchen cards, dietary pills, and itemized basket clarity noticeably reduces hesitation at checkout.",
      },
      {
        name: "Direct Kitchen Web Portals",
        iconKind: "storefront",
        strengths: [
          "No third-party menu markups and direct neighborhood loyalty.",
          "Strong single-restaurant branding and curated tasting notes.",
        ],
        opportunities: [
          "Bring native bottom-sheet customization and quick add-to-cart polish.",
          "Provide a visual 4-step milestone timeline instead of basic SMS links.",
        ],
        weaknesses: [
          "Browser checkout forms feel rigid and repetitive across mobile screens.",
          "Limited visibility once food leaves the pass for delivery.",
        ],
        threats: [
          "Diners defaulting back to aggregated wallets for saved addresses.",
          "Lack of unified reorder history reducing repeat order velocity.",
        ],
        summary:
          "Direct kitchen portals preserve authentic storytelling and fair pricing, yet suffer from mobile web friction and sparse post-order feedback. Crave unites that editorial warmth with native gesture speed, saved address switching, and instant basket reorder.",
      },
    ],
    repoUrl: "https://github.com/architect4182/Crave",
    liveUrl: "https://crave-chay19.vercel.app",
    accentHex: "#218C5A",
    accentSecondaryHex: "#7ED9A2",
    accentGlowRgba: "rgba(33, 140, 90, 0.28)",
    logoSrc: "/mobile/crave-icon.png",
    platforms: ["iOS", "Android", "Expo Router Web"],
    techStack: [
      "Expo ~58.1",
      "Expo Router v58",
      "React Native 0.88",
      "TypeScript",
      "Reanimated v4",
      "expo-image",
      "expo-symbols",
      "React Compiler",
    ],
    homeScreenshotSrc:
      "https://res.cloudinary.com/difofj393/image/upload/v1797752509/crave-iphone16pro-home_xldpo4.png",
    placeholderHint: "Cloudinary Home Capture",
    highlights: [
      { label: "App Routes", value: "10+", note: "Typed Expo Router screens" },
      { label: "Tracking Stages", value: "4", note: "Confirmed to Delivered" },
      { label: "Menu Filters", value: "5", note: "Top Rated, Veg, Offers & more" },
      { label: "Payment Modes", value: "4", note: "Apple Pay, Card, UPI, COD" },
    ],
    bentoPillars: [
      {
        eyebrow: "Botanical Clarity",
        title: "Fresh Emerald Visual Language",
        detail:
          "Soft mint-tinted canvases (#F8FAF8) paired with high-contrast forest ink (#17251C) keep high-resolution food photography vibrant without visual fatigue.",
      },
      {
        eyebrow: "Typed File Routing",
        title: "Deep-Linked Expo Router Graph",
        detail:
          "Dedicated routes for tabs, restaurant storefronts, individual dish customizers, favorites, cart, checkout, confirmation, and live tracking.",
      },
      {
        eyebrow: "Modular Cart Engine",
        title: "Option + Add-on Deduplication",
        detail:
          "Unique cartKey hashing keeps identical dishes with different spice levels, sizes, or add-ons cleanly separated with instant coupon validation.",
      },
      {
        eyebrow: "Kinetic Polish",
        title: "Skeletons & Reanimated Transitions",
        detail:
          "Custom pull-to-refresh loader, restaurant shimmer skeletons, FadeInDown list choreography, and native SF Symbols / Material icon parity.",
      },
    ],
    colors: [
      { name: "Crave Emerald", hex: "#218C5A", usage: "Primary CTAs, active tabs & badges" },
      { name: "Mint Soft", hex: "#C1FFD4", usage: "Selected filter pills & status highlights" },
      { name: "Forest Ink", hex: "#17251C", usage: "Primary headlines & pricing contrast" },
      { name: "Botanical Canvas", hex: "#F8FAF8", usage: "Clean daylight background surface" },
      { name: "Amber Spice", hex: "#D49527", usage: "Star ratings, promos & prep warnings" },
      { name: "Dark Canopy", hex: "#111A14", usage: "Dark mode surface container base" },
    ],
    typography: [
      {
        role: "Platform Display",
        family: "SF Pro Display / System UI",
        weight: "700 Bold",
        usage: "Editorial restaurant names, hero banners, and order confirmation headers",
      },
      {
        role: "Rounded Highlights",
        family: "UI Rounded / Var Font Rounded",
        weight: "600 SemiBold",
        usage: "Friendly category chips, ETA badges, and dietary tags",
      },
      {
        role: "Menu & Pricing",
        family: "UI Monospace / System",
        weight: "500 Medium",
        usage: "Coupon codes, itemized checkout totals, and live ETA countdowns",
      },
    ],
    screens: [
      {
        id: "home",
        number: "01",
        name: "Home",
        section: "Discovery",
        routeFile: "src/app/(tabs)/index.tsx",
        headline: "Editorial Craft Feed, Live Order Ticker & Cuisine Filters",
        description:
          "Opens cleanly to Brooklyn's curated kitchens with quick cuisine chips, featured photography, and an unobtrusive live delivery banner anchored above the floating tab bar.",
        interactions: [
          "One-tap cuisine chips and top search entry",
          "Glanceable live ETA widget for active courier orders",
          "Pull-to-refresh HomeRefreshLoader and shimmer skeletons",
        ],
        components: ["SearchBar", "CategoryChips", "RestaurantCard", "FloatingTabBar"],
        placeholderCaption: "Crave Home — Curated Brooklyn Kitchens & Live ETA",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1797752509/crave-iphone16pro-home_xldpo4.png",
      },
      {
        id: "explore",
        number: "02",
        name: "Explore",
        section: "Discovery",
        routeFile: "src/app/(tabs)/explore.tsx",
        headline: "Multi-Facet Discovery, Live Sort & Featured Kitchen Cards",
        description:
          "Combines search with All, Top Rated, Fast, Pure Veg, and Offers filter pills, Popularity sorting across 10 local kitchens, and dark editorial restaurant cards with promo badges.",
        interactions: [
          "Combine dietary pills (Pure Veg, Offers) with Popularity/ETA sort",
          "Bookmark kitchens directly from card heart overlays",
          "Persistent cart badge counter in top-right header",
        ],
        components: ["DiscoveryFilters", "SortSelector", "RestaurantCard", "CartButton"],
        placeholderCaption: "Explore — Multi-Facet Filters & Featured Kitchens",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798451154/crave-iphone16pro-explore_nmhens.png",
      },
      {
        id: "restaurant",
        number: "03",
        name: "Restaurant Menu",
        section: "Discovery",
        routeFile: "src/app/restaurant/[id].tsx",
        headline: "Kitchen Storefront, Popular Dishes & Veg-Only Toggle",
        description:
          "Pairs full-bleed wood-fired dish photography with an elevated kitchen info sheet, rating & distance telemetry, promo tags, 2-column Popular dishes, and menu category pills.",
        interactions: [
          "Instant Veg-only switch and category pills (All, Popular, Mains, Sides)",
          "Direct + ADD action and wishlist toggle on Popular dish cards",
          "Tap any dish to open size, crust, and add-on customization",
        ],
        components: ["StorefrontHero", "DishCard", "VegSwitch", "ScreenHeader"],
        placeholderCaption: "Marlow & Sons — Storefront, Popular Dishes & Menu",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798451153/crave-iphone16pro-restaurant-marlow-pizza_jeebru.png",
      },
      {
        id: "cart",
        number: "04",
        name: "Your Cart",
        section: "Ordering",
        routeFile: "src/app/cart.tsx",
        headline: "Multi-Kitchen Cart, Tappable Coupon Chips & Bill Summary",
        description:
          "Displays the active delivery address banner, itemized dish rows with thumbnail & inline quantity steppers, selectable coupon tiles (CRAVE30, GREEN5, FREEDEL), and sticky checkout bar.",
        interactions: [
          "Increment, decrement, remove items, or clear entire cart",
          "Tap pre-configured coupon cards or enter manual promo codes",
          "Live total calculation directly inside Proceed to Checkout CTA",
        ],
        components: ["CartItemRow", "CouponWallet", "PriceSummary", "PrimaryButton"],
        placeholderCaption: "Your Cart — Quantity Steppers & Coupon Discounts",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798451153/crave-iphone16pro-cart_u2gfoy.png",
      },
      {
        id: "checkout",
        number: "05",
        name: "Checkout",
        section: "Ordering",
        routeFile: "src/app/checkout.tsx",
        headline: "Saved Addresses, Courier Instructions & Payment Selection",
        description:
          "Clean single-scroll confirmation flow featuring radio-selectable Home/Work/Partner addresses, doorstep concierge instructions, editable contact row, and Crave Express Wallet checkout.",
        interactions: [
          "Switch saved addresses or open modal via + Add new",
          "Edit delivery instructions and recipient phone inline",
          "Switch payment method and confirm Place Order with ETA badge",
        ],
        components: ["AddressRadioCard", "PaymentSelector", "OrderSummary", "PrimaryButton"],
        placeholderCaption: "Checkout — Saved Addresses & Payment Selection",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798451153/crave-iphone16pro-checkout_zctuft.png",
      },
      {
        id: "confirmation",
        number: "06",
        name: "Order Confirmed",
        section: "Fulfillment",
        routeFile: "src/app/order-confirmation/[id].tsx",
        headline: "Receipt Verification #CRV-9576 & Live Prep Window",
        description:
          "Celebrates completed checkout with emerald confirmation iconography, order reference (#CRV-9576), 20–26 min prep window, delivery metadata, item list, and transparent fee breakdown.",
        interactions: [
          "Immediate transition into live order tracking from confirmation",
          "Clear Free Delivery highlight and itemized tax summary",
        ],
        components: ["ConfirmationBadge", "DeliveryDetailsCard", "BillBreakdown"],
        placeholderCaption: "Order Confirmation — Receipt & Estimated Delivery",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798451152/crave-iphone16pro-order-confirmation-CRV-9576_swiurg.png",
      },
      {
        id: "tracking",
        number: "07",
        name: "Live Tracking",
        section: "Fulfillment",
        routeFile: "src/app/order-tracking/[id].tsx",
        headline: "4-Stage Vertical Milestone Timeline & Eco-Courier Card",
        description:
          "Anchored by a high-contrast dark fulfillment panel tracking Confirmed, Preparing, Picked up, and Delivered milestones alongside direct restaurant link and courier ping action.",
        interactions: [
          "Real-time 4-step milestone status progression",
          "One-tap Ping action for contactless Crave Eco Courier",
          "Quick Help support button and saved payment confirmation",
        ],
        components: ["MilestoneTimeline", "CourierContactRow", "ScreenHeader"],
        placeholderCaption: "Live Tracking — 4-Stage Timeline & Eco Courier",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798451153/crave-iphone16pro-order-tracking-CRV-4769_lveyzl.png",
      },
      {
        id: "orders",
        number: "08",
        name: "My Orders",
        section: "Fulfillment",
        routeFile: "src/app/(tabs)/orders.tsx",
        headline: "Segmented All / Active / Past Hub & One-Tap Reorder",
        description:
          "Separates active courier deliveries (#CRV-4821 Herb & Hearth with 3-segment live prep bar and Track Order CTA) from historical orders with instant Details and Reorder controls.",
        interactions: [
          "Switch seamlessly between All (3), Active (1), and Past (2)",
          "Jump straight to live tracking or duplicate any past basket via Reorder",
        ],
        components: ["SegmentedFilter", "ActiveOrderCard", "PastOrderRow", "FloatingTabBar"],
        placeholderCaption: "My Orders — Active Prep Card & Past Order Reorder",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798451155/crave-iphone16pro-orders_vssly6.png",
      },
      {
        id: "profile",
        number: "09",
        name: "Profile & Green Club",
        section: "Account",
        routeFile: "src/app/(tabs)/profile.tsx",
        headline: "Gold Tier Card, Live Order Pin, Loyalty Ring & CO₂ Impact",
        description:
          "Bento account dashboard uniting an emerald Gold member card with taste tags, pinned #CRV-4821 live tracker, 75% Green Club progress ring (600/800 pts), 3 Vouchers, 4 Saved spots, and bike courier CO₂ savings.",
        interactions: [
          "Inspect live order progress or tap Track directly from Profile",
          "Redeem 3 ready vouchers or jump to Saved restaurants & past orders",
          "Track sustainability metrics (4.2 kg CO₂ saved across 12 kitchens)",
        ],
        components: ["MemberHeroCard", "LiveOrderWidget", "GreenClubRing", "FloatingTabBar"],
        placeholderCaption: "Profile — Gold Tier, Green Club Ring & CO₂ Impact",
        screenshotSrc:
          "https://res.cloudinary.com/difofj393/image/upload/v1798451154/crave-iphone16pro-profile_kfuz57.png",
      },
    ],
    userFlow: [
      {
        step: "01",
        title: "Filter & Discover",
        detail: "Narrow nearby kitchens by Pure Veg, Fast Delivery, cuisine chips, or live offers.",
      },
      {
        step: "02",
        title: "Customize Meal",
        detail: "Configure portion variants and stack add-ons on dedicated food/[id] sheets.",
      },
      {
        step: "03",
        title: "Apply Coupon & Pay",
        detail: "Auto-validate minimum subtotal discounts and check out via Apple Pay, UPI, or Card.",
      },
      {
        step: "04",
        title: "Track Doorstep ETA",
        detail: "Follow live order milestones and courier assignment until delivery completes.",
      },
    ],
    reviews: [
      {
        author: "Divya K.",
        role: "Early Tester",
        focus: "Visual Calm & Food Cards",
        quote:
          "Most delivery apps scream at you with ten popups the second they open. Crave feels super relaxed—the soft mint background actually lets the food photography stand out.",
      },
      {
        author: "Nikhil Verma",
        role: "UI Engineer",
        focus: "Customization & Checkout",
        quote:
          "The checkout flow makes total sense. Watching the coupon discount and final total update as I add toppings or swap portions means there are zero surprises at payment.",
      },
      {
        author: "Pooja Sharma",
        role: "UX Designer",
        focus: "Live Home Widget",
        quote:
          "Having the live order card sitting right on the home screen saying '14 min away' is my favorite detail. You get your delivery status in one quick glance instead of jumping between screens.",
      },
    ],
  },
];

export function getMobileAppBySlug(slug: string): MobileAppProject | undefined {
  return mobileApps.find((app) => app.slug === slug);
}
