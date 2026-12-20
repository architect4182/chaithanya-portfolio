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
  routeFile: string;
  headline: string;
  description: string;
  interactions: string[];
  components: string[];
  placeholderCaption: string;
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

export interface MobileAppProject {
  slug: "kyro" | "crave";
  index: string;
  name: string;
  tagline: string;
  category: string;
  filterCategories: string[];
  summary: string;
  problemStatement: string;
  uxSolution: string;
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
    problemStatement:
      "Traditional banking apps bury essential card controls—freezing cards, checking CVVs, and monitoring category burn—deep inside cluttered settings menus.",
    uxSolution:
      "KYRO surfaces an interactive card deck and quick-action command bar on the home canvas, backed by glassmorphic modals, tactile PIN workflows, and dual Dark Obsidian / Light Slate themes.",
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
      },
      {
        id: "cards",
        number: "02",
        name: "Cards Vault",
        routeFile: "src/screens/CardsScreen.tsx",
        headline: "Multi-Network Virtual & Physical Card Deck",
        description:
          "Displays all issued Amex, Mastercard, and Visa cards with live freeze indicators, monthly utilization progress, and one-tap virtual card provisioning.",
        interactions: [
          "Instant 'New Card' modal with network & limit selection",
          "Live Snowflake frozen state badges surfaced in header",
          "Native ios_from_right stack transition into card inspector",
        ],
        components: ["VirtualCardFace", "NewCardModal", "ScreenShell"],
        placeholderCaption: "Cards Vault — Amex, Mastercard & Visa Portfolio",
      },
      {
        id: "card-details",
        number: "03",
        name: "Card Details & Controls",
        routeFile: "src/screens/CardDetailsScreen.tsx",
        headline: "Granular Channel Permissions & Credential Security",
        description:
          "Dedicated control room for copying masked credentials, toggling CVV reveal, updating card PINs, and managing International, NFC, Online, and ATM permissions.",
        interactions: [
          "One-tap clipboard copy with transient check feedback",
          "Pin-gated security flow via CardPinModal",
          "Real-time channel switches synced to Zustand wallet store",
        ],
        components: ["VirtualCardFace", "ToggleSwitch", "CardPinModal", "BlurView"],
        placeholderCaption: "Card Inspector — Freeze, PIN & Channel Toggles",
      },
      {
        id: "activity",
        number: "04",
        name: "Activity Ledger",
        routeFile: "src/screens/ActivityScreen.tsx",
        headline: "Chronological Transaction Stream & Digital Receipts",
        description:
          "Filterable activity feed segmented by date groups with instant category pills (All, Expense, Income, Card) and itemized receipt inspection.",
        interactions: [
          "Zero-latency segmented filter chips",
          "Grouped merchant rows with method & pending status badges",
          "Tap any transaction to open TransactionReceiptModal",
        ],
        components: ["TransactionRow", "TransactionReceiptModal"],
        placeholderCaption: "Activity Feed — Segmented Filters & Digital Receipts",
      },
      {
        id: "profile",
        number: "05",
        name: "Profile & Preferences",
        routeFile: "src/screens/ProfileScreen.tsx",
        headline: "Identity, Linked Bank & Theme Controls",
        description:
          "Manages user handle, UPI ID, linked primary bank account, biometric lock toggles, travel currency alerts, and global Dark/Light theme switching.",
        interactions: [
          "Live Light/Dark palette switcher across all navigators",
          "Toggle Biometrics, Spend Alerts, and Travel Currency flags",
        ],
        components: ["ScreenShell", "ToggleSwitch", "KyroLogo"],
        placeholderCaption: "Profile Settings — Biometrics & Dual Theme Switcher",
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
    problemStatement:
      "Food ordering flows frequently overwhelm diners with dense menus, opaque delivery fees, and clunky customization sheets that stall checkout conversion.",
    uxSolution:
      "Crave structures discovery around calm botanical surfaces, dietary color cues, live unit-price customization, transparent bill breakdowns, and an encouraging 4-stage courier timeline.",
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
        id: "discover",
        number: "01",
        name: "Home & Explore",
        routeFile: "src/app/(tabs)/index.tsx & explore.tsx",
        headline: "Curated Restaurants, Cuisine Chips & Multi-Facet Sorting",
        description:
          "Features custom SearchBar, Cuisine CategoryChips (Pizza, Burgers, Indian, Healthy, Desserts), DiscoveryFilters (Pure Veg, Fast Delivery, Offers), and animated restaurant cards.",
        interactions: [
          "Instant search + category & dietary filter composition",
          "Pull-to-refresh HomeRefreshLoader & RestaurantSkeletonList",
          "Sort by popularity, rating, ETA, or cost for two",
        ],
        components: ["SearchBar", "CategoryChips", "RestaurantCard", "CartButton"],
        placeholderCaption: "Crave Home — Cuisine Chips, Search & Curated Restaurants",
      },
      {
        id: "restaurant-food",
        number: "02",
        name: "Menu & Dish Customizer",
        routeFile: "src/app/restaurant/[id].tsx & food/[id].tsx",
        headline: "Rich Restaurant Storefront & Configurable Food Items",
        description:
          "Displays cuisine metadata, menu categories, veg/non-veg markers, ingredient lists, mandatory CustomizationGroups, and optional AddonOptions with dynamic unit price.",
        interactions: [
          "One-tap dish & restaurant favorite bookmarking",
          "Dynamic price updates across portion & add-on selections",
          "Direct quantity steppers synchronized with global cart",
        ],
        components: ["FoodCard", "ScreenHeader", "PrimaryButton"],
        placeholderCaption: "Menu & Dish View — Customizations, Add-ons & Quantity",
      },
      {
        id: "cart-checkout",
        number: "03",
        name: "Cart & Smart Checkout",
        routeFile: "src/app/cart.tsx & checkout.tsx",
        headline: "Coupon Engine, Saved Addresses & Itemized Bill Summary",
        description:
          "Validates percent, flat, and free-delivery promo codes against minimum subtotal rules while letting users pick saved addresses and 4 payment methods.",
        interactions: [
          "Apply/remove promo codes with instant discount recalculation",
          "Switch saved delivery addresses & courier instructions",
          "Select Apple Pay, Saved Card, Instant UPI, or Cash on Delivery",
        ],
        components: ["PriceSummary", "PrimaryButton", "EmptyState"],
        placeholderCaption: "Cart & Checkout — Promo Codes, Address & Payment Picker",
      },
      {
        id: "tracking",
        number: "04",
        name: "Live Order Tracking",
        routeFile: "src/app/order-tracking/[id].tsx & orders.tsx",
        headline: "4-Stage Fulfillment Progress & Courier Telemetry",
        description:
          "Guides users seamlessly from confirmation to doorstep delivery across Confirmed, Preparing, Picked Up, and Delivered states with active courier details.",
        interactions: [
          "Visual 4-step milestone progress bar with live ETA minutes",
          "Past & active order cards with instant reorder navigation",
          "Dark inverse surface summary card for active courier updates",
        ],
        components: ["TabScreenTransition", "CartButton"],
        placeholderCaption: "Order Tracking — 4-Stage Live Milestone Timeline",
      },
      {
        id: "profile",
        number: "05",
        name: "Bento Profile & Favorites",
        routeFile: "src/app/(tabs)/profile.tsx & favourites.tsx",
        headline: "Saved Spots, Coupon Wallet & Notification Toggles",
        description:
          "Organizes user account details, available voucher wallet, saved delivery addresses, favorite restaurants/dishes, and granular notification switches.",
        interactions: [
          "Manage saved delivery addresses in modal sheet",
          "Toggle Order Updates, Promos, and New Restaurant alerts",
        ],
        components: ["CraveLogo", "PrimaryButton"],
        placeholderCaption: "Profile Bento — Saved Addresses, Coupons & Preferences",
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
