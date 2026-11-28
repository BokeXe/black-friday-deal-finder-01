// Deal data checked Sat 28 Nov 2026. Full pass 16:15 WIB read every price
// at the store page or in a current deals source naming the store (see
// "src"). Evening pass 23:15 WIB re-verified headline prices (rows marked
// "at"), corrected the Best Buy MacBook Air price, and removed Best Buy
// doorbusters that ended Nov 28 so nothing stale reaches the Nov 29 final.
// Every store link opens the product page itself. Prices can change after
// the check time; every card shows the source and check time.
const CHECKED = "28 Nov 2026, 16:15 WIB";
const LATEST = "28 Nov 2026, 23:15 WIB";
const DEALS = [
  { p: "Apple MacBook Air 13 M5 (16GB, 512GB)", s: "Amazon", c: "Laptops", sale: 999, usual: 1299, url: "https://www.amazon.com/dp/B0GR1JTFP8", src: "Mac Observer + 9to5Toys, Nov 28", at: "28 Nov 2026, 23:15 WIB" },
  { p: "Apple MacBook Air 13 M5 (16GB, 512GB)", s: "Best Buy", c: "Laptops", sale: 999, usual: 1299, url: "https://www.bestbuy.com/product/apple-macbook-air-13-inch-laptop-m5-chip-with-10-core-cpu-and-8-core-gpu-16gb-memory-512gb-ssd-starlight/JJGCQLKCJZ/sku/6559890", src: "The Verge report, Nov 28", at: "28 Nov 2026, 23:15 WIB" },
  { p: "Dell XPS 13 (Core 5, 8GB, 256GB)", s: "Dell", c: "Laptops", sale: 549.99, usual: 749.99, url: "https://www.dell.com/en-us/shop/laptop-computers/spd/xps13dx13260", src: "DealNews + 9to5Toys", note: "Free shipping · deal ends Nov 30" },
  { p: "Apple MacBook Neo 256GB", s: "Amazon", c: "Laptops", sale: 599, usual: 699, url: "https://www.amazon.com/dp/B0GR6FHGXX", src: "9to5Toys, Nov 28", at: "28 Nov 2026, 23:15 WIB" },
  { p: "Apple MacBook Neo 256GB", s: "Best Buy", c: "Laptops", sale: 649, usual: 699, url: "https://www.bestbuy.com/product/sku/6615878", src: "Best Buy store page" },
  { p: "Microsoft Surface Laptop 7 (256GB, 16GB)", s: "Amazon", c: "Laptops", sale: 899, usual: 1370, url: "https://www.amazon.com/dp/B0F569KLP8", src: "TechSpot" },
  { p: "Dell 15.6\" FHD Touch Laptop (i5, 8GB, 512GB)", s: "Walmart", c: "Laptops", sale: 429, usual: 849.99, url: "https://www.walmart.com/ip/Dell-DC15250-15-6-inch-FHD-Touchscreen-Laptop-Intel-Core-i5-1334U-8GB-RAM-512GB-SSD-Carbon-Black/6387515296", src: "CashbackIndex Nov 23–29 roundup" },
  { p: "Apple AirPods Pro 3", s: "Amazon", c: "Audio", sale: 149, usual: 249, url: "https://www.amazon.com/dp/B0FQFB8FMG", src: "MacRumors leftover deals, Nov 28", low: true, at: "28 Nov 2026, 23:15 WIB" },
  { p: "Apple AirPods Pro 3", s: "Best Buy", c: "Audio", sale: 149.99, usual: 249.99, url: "https://www.bestbuy.com/product/apple-airpods-pro-3-wireless-active-noise-cancelling-earbuds-with-heart-rate-sensing-feature-white/JJGCQLYK5F/sku/6376563", src: "Best Buy store page" },
  { p: "Sony WH-1000XM6 Headphones", s: "Amazon", c: "Audio", sale: 348, usual: 460, url: "https://www.amazon.com/dp/B0G6J3SV7P", src: "TechSpot + Android Authority", low: true },
  { p: "Beats Studio Pro Headphones", s: "Amazon", c: "Audio", sale: 149, usual: 299.99, url: "https://www.amazon.com/dp/B0C8PR4W22", src: "Popular Science" },
  { p: "Beats Solo4 Headphones (Matte Black)", s: "Walmart", c: "Audio", sale: 99.95, usual: 199.99, url: "https://www.walmart.com/ip/Beats-Solo4-Wireless-Headphones-On-Ear-Wireless-Headphones-Matte-Black/5326288985", src: "Walmart store page" },
  { p: "JBL Flip 6 Speaker", s: "Walmart", c: "Audio", sale: 79.95, usual: 129.95, url: "https://www.walmart.com/ip/JBL-Flip-6-Portable-Waterproof-Speaker-Camo/465821837", src: "Yocharley Walmart roundup" },
  { p: "Sonos Arc Ultra Soundbar", s: "Amazon", c: "Audio", sale: 849, usual: 1100, url: "https://www.amazon.com/dp/B0DFK28LBB", src: "TechSpot" },
  { p: "Nintendo Switch 2", s: "Woot", c: "Gaming", sale: 469, usual: 499, url: "https://electronics.woot.com/offers/new-nintendo-switch-2-system", src: "DealNews + Woot", note: "New · limit 1 · Prime shipping free · ends Nov 30" },
  { p: "Nintendo Switch 2 + Mario Kart World Bundle", s: "Best Buy", c: "Gaming", sale: 499.99, usual: 549.99, url: "https://www.bestbuy.com/product/switch-2-mario-kart-world-bundle/J7GSL57WWG/sku/6689812", src: "Best Buy store page" },
  { p: "Logitech G515 Lightspeed TKL Keyboard", s: "Amazon", c: "Gaming", sale: 89, usual: 160, url: "https://www.amazon.com/dp/B0D1FMK1NH", src: "TechSpot" },
  { p: "Logitech G502 Lightspeed Mouse", s: "Amazon", c: "Gaming", sale: 74, usual: 150, url: "https://www.amazon.com/dp/B07L4BM851", src: "TechSpot" },
  { p: "Hisense 75\" H5R1 4K Roku TV", s: "Walmart", c: "TVs", sale: 328, usual: 668, url: "https://www.walmart.com/ip/Hisense-75-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-75H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20272208349", src: "Walmart store page" },
  { p: "Amazon Fire TV Stick 4K", s: "Amazon", c: "TVs", sale: 19, usual: 60, url: "https://www.amazon.com/dp/B0G4XRP464", src: "TechSpot + 9to5Toys", low: true },
  { p: "Samsung Odyssey OLED G9 49\"", s: "Amazon", c: "Monitors", sale: 849, usual: 1300, url: "https://www.amazon.com/dp/B0CDQMQQS2", src: "TechSpot" },
  { p: "ASUS ROG 32\" 4K QD-OLED Monitor", s: "Amazon", c: "Monitors", sale: 899, usual: 1299.99, url: "https://www.amazon.com/dp/B0FP11PC4F", src: "Popular Science" },
  { p: "Ninja Air Fryer XL", s: "Amazon", c: "Home", sale: 89.99, usual: 179.99, url: "https://www.amazon.com/dp/B08QKTXT1N", src: "Popular Science" },
  { p: "Breville Barista Express", s: "Amazon", c: "Home", sale: 494.95, usual: 699.95, url: "https://www.amazon.com/dp/B00CH9QWOU", src: "Popular Science" },
  { p: "Dyson V9 Motorbar Vacuum", s: "Amazon", c: "Home", sale: 269.95, usual: 599.99, url: "https://www.amazon.com/dp/B0HGNPTSMT", src: "Popular Science" },
  { p: "Google Home Speaker (2026)", s: "Best Buy", c: "Smart Home", sale: 79.99, usual: 99.99, url: "https://www.bestbuy.com/product/google-home-speaker-coming-spring-2026-smart-speaker-with-gemini-for-home-voice-assistant-and-360-degree-sound-porcelain/J39TC8J854/sku/6642294", src: "Best Buy store page", low: true },
  { p: "Samsung Galaxy S26 Ultra 256GB", s: "Amazon", c: "Phones", sale: 949, usual: 1400, url: "https://www.amazon.com/dp/B0G4SWDH8P", src: "TechSpot + 9to5Toys" },
  { p: "Apple iPad 11\" (11th-gen) 128GB", s: "Amazon", c: "Tablets", sale: 379, usual: 450, url: "https://www.amazon.com/dp/B0DZ75TN5F", src: "TechSpot" },
  { p: "Kindle Scribe Colorsoft", s: "Amazon", c: "Tablets", sale: 479.99, usual: 679.99, url: "https://www.amazon.com/dp/B0FC1WNVMX", src: "Popular Science" },
  { p: "Apple Watch Series 12 42mm", s: "Amazon", c: "Wearables", sale: 299, usual: 399, url: "https://www.amazon.com/dp/B0HJB63G4M", src: "9to5Toys", low: true },
  { p: "Apple AirTag (2nd Gen), single", s: "Amazon", c: "Accessories", sale: 18, usual: 29, url: "https://www.amazon.com/dp/B0GJTFXNRX", src: "9to5Toys", low: true },
  { p: "AMD Ryzen 7 9850X3D", s: "Amazon", c: "PC Parts", sale: 399, usual: 499, url: "https://www.amazon.com/dp/B0G8JMLXNQ", src: "TechSpot" },
  { p: "Samsung 9100 Pro 1TB SSD", s: "Amazon", c: "PC Parts", sale: 209, usual: 340, url: "https://www.amazon.com/dp/B0DX2G349M", src: "TechSpot" },
  { p: "DJI Osmo Action 4 Essential Combo", s: "Amazon", c: "Cameras", sale: 169, usual: 240, url: "https://www.amazon.com/dp/B0DS2B3P2B", src: "TechSpot" },
  { p: "Apple Mac Mini M6 (256GB, 16GB)", s: "Amazon", c: "Computers", sale: 779, usual: 899, url: "https://www.amazon.com/dp/B0HGGJZ92H", src: "TechSpot" },
  { p: "Shark PowerDetect NeverTouch Robot Vacuum and Mop", s: "Amazon", c: "Home", sale: 349.99, usual: 899.99, url: "https://www.amazon.com/dp/B0DDYZ4VK4", src: "Popular Science" },
  { p: "Coway Mighty Air Purifier", s: "Amazon", c: "Home", sale: 143.99, usual: 229.99, url: "https://www.amazon.com/dp/B01728NLRG", src: "Popular Science" },
  { p: "Instant Pot Pro 6-Quart Pressure Cooker", s: "Amazon", c: "Home", sale: 99.99, usual: 169.99, url: "https://www.amazon.com/dp/B08PQ2KWHS", src: "Popular Science" },
  { p: "Staub 4-Quart Round Cast Iron Cocotte", s: "Amazon", c: "Home", sale: 144.95, usual: 379.99, url: "https://www.amazon.com/dp/B003G65YQ0", src: "Popular Science" },
  { p: "LEGO Star Wars Battle Droid with STAP", s: "Amazon", c: "Toys", sale: 83.99, usual: 139.99, url: "https://www.amazon.com/dp/B0DRW6VY43", src: "Popular Science" },
  { p: "Magna-Tiles Classic 100-Piece Set", s: "Amazon", c: "Toys", sale: 83.99, usual: 119.99, url: "https://www.amazon.com/dp/B000CBSNRY", src: "Popular Science" },
  { p: "Melissa & Doug Deluxe Magnetic Tabletop Easel", s: "Amazon", c: "Toys", sale: 33.99, usual: 57.99, url: "https://www.amazon.com/dp/B086WNQRC3", src: "Popular Science" },
  { p: "Play-Doh 48-Can Bulk Pack", s: "Amazon", c: "Toys", sale: 22.49, usual: 33.99, url: "https://www.amazon.com/dp/B01FAPXB0K", src: "Popular Science" },
  { p: "Dyson Airwrap i.d. Multi-Styler Set", s: "Amazon", c: "Beauty", sale: 499.99, usual: 709.99, url: "https://www.amazon.com/dp/B0GQD9Y72Z", src: "Popular Science" },
  { p: "Oral-B iO Series 8 Electric Toothbrush", s: "Amazon", c: "Beauty", sale: 149.99, usual: 249.99, url: "https://www.amazon.com/dp/B088CL4RKZ", src: "Popular Science" },
  { p: "Waterpik Aquarius Water Flosser", s: "Amazon", c: "Beauty", sale: 49.99, usual: 99.99, url: "https://www.amazon.com/dp/B00HFQQ0VU", src: "Popular Science" },
  { p: "Apple AirPods Pro 3", s: "Target", c: "Audio", sale: 149.99, usual: 249.99, url: "https://www.target.com/p/ap2022-true-wireless-bluetooth-headphones/-/A-85978609?TCID=OGS&AFID=google&CPNG=Electronics&adgroup=57-10&srsltid=AfmBOoqPzeyCl03qC-YKYn2eMQgT5XPymVSTIAGHHf6JEWePKz-DOGPf-g4", src: "USA Today Target roundup", note: "Target sale through Nov 29" },
  { p: "Hisense 65\" H5R1 4K Roku TV", s: "Walmart", c: "TVs", sale: 228, usual: 398, url: "https://www.walmart.com/ip/Hisense-65-Class-H5R1-Series-4K-UHD-HDR-Smart-Roku-TV-65H5R1-2026-Model-Full-Array-LED-Dolby-Vision-AI-4K-Upscaler-Game-Mode-Plus-DTS-Virtual-X-Noise/20206324665", src: "DealNews + Walmart", note: "Free shipping" }
];
