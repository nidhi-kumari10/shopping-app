const products = [
  {
    id: 1,
    productName: "Men Cotton T-Shirt",
    productCategory: "Clothing",
    tag: "men",
    brand: "UrbanWear",
    price: 799,
    discount: 20,
    rating: 4.3,
    reviewsCount: 124,
    stock: true,
    image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab",
    description:
      "Premium cotton T-shirt designed for everyday comfort with a modern casual look.",
    features: ["100% cotton", "Breathable fabric", "Regular fit", "Machine washable"]
  },
  {
    id: 2,
    productName: "Women Floral Dress",
    productCategory: "Clothing",
    tag: "women",
    brand: "StyleAura",
    price: 1499,
    discount: 50,
    rating: 4.6,
    reviewsCount: 312,
    stock: true,
    image: "https://img.ltwebstatic.com/images3_pi/2023/12/07/d2/170195141020b8f3f3cedf6fde53d5c36a691b893c_thumbnail_900x.webp",
    description:
      "Elegant floral dress ideal for casual outings, parties, and special occasions.",
    features: ["Floral print", "Lightweight fabric", "Comfortable fit", "Easy care"]
  },
  {
    id: 3,
    productName: "Kids Cartoon T-Shirt",
    productCategory: "Clothing",
    tag: "kids",
    brand: "Kidzo",
    price: 499,
    discount: 0,
    rating: 4.4,
    reviewsCount: 89,
    stock: true,
    image: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8",
    description:
      "Fun cartoon T-shirt made from soft cotton to keep kids comfortable all day.",
    features: ["Soft cotton", "Bright print", "Skin-friendly", "Durable stitching"]
  },
  {
    id: 4,
    productName: "Men Slim Fit Jeans",
    productCategory: "Clothing",
    tag: "men",
    brand: "DenimPro",
    price: 1999,
    discount: 20,
    rating: 4.2,
    reviewsCount: 176,
    stock: true,
    image: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246",
    description:
      "Slim fit jeans designed for a modern, sharp appearance with lasting comfort.",
    features: ["Stretch denim", "Slim fit", "Fade resistant", "Durable fabric"]
  },
  {
    id: 5,
    productName: "Women High Waist Jeans",
    productCategory: "Clothing",
    tag: "women",
    brand: "DenimGlow",
    price: 2199,
    discount: 0,
    rating: 4.5,
    reviewsCount: 201,
    stock: true,
    image: "https://oldnavy.gap.com/webcontent/0050/518/236/cn50518236.jpg",
    description:
      "High-waist jeans that offer a flattering fit and everyday comfort.",
    features: ["High-rise waist", "Stretch fabric", "Premium denim", "Modern cut"]
  },

  // 👟 Shoes
  {
    id: 6,
    productName: "Men Running Shoes",
    productCategory: "Shoes",
    tag: "men",
    brand: "SprintX",
    price: 2999,
    discount: 50,
    rating: 4.5,
    reviewsCount: 540,
    stock: true,
    image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77",
    description:
      "High-performance running shoes built for comfort, speed, and durability.",
    features: ["Lightweight", "Shock absorption", "Breathable mesh", "Grip sole"]
  },
  {
    id: 7,
    productName: "Women Sneakers",
    productCategory: "Shoes",
    tag: "women",
    brand: "WalkEase",
    price: 2599,
    discount: 20,
    rating: 4.4,
    reviewsCount: 331,
    stock: true,
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
    description:
      "Stylish sneakers designed for daily wear and long-lasting comfort.",
    features: ["Cushioned sole", "Lightweight", "Slip-resistant", "Trendy design"]
  },
  {
    id: 8,
    productName: "Kids Sports Shoes",
    productCategory: "Shoes",
    tag: "kids",
    brand: "KidStep",
    price: 1599,
    discount: 0,
    rating: 4.3,
    reviewsCount: 118,
    stock: true,
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
    description:
      "Durable sports shoes designed to support kids during active play.",
    features: ["Non-slip sole", "Lightweight", "Easy wear", "Breathable fabric"]
  },
  {
    id: 9,
    productName: "Men Formal Shoes",
    productCategory: "Shoes",
    tag: "men",
    brand: "OfficeStep",
    price: 3499,
    discount: 20,
    rating: 4.4,
    reviewsCount: 212,
    stock: true,
    image: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
    description:
      "Classic formal shoes perfect for office wear and formal occasions.",
    features: ["Polished finish", "Comfort sole", "Premium leather", "Durable"]
  },

  // 💄 Beauty
  {
    id: 10,
    productName: "Matte Lipstick",
    productCategory: "Beauty",
    tag: "women",
    brand: "GlowUp",
    price: 699,
    discount: 50,
    rating: 4.7,
    reviewsCount: 980,
    stock: true,
    image: "https://images.unsplash.com/photo-1586495777744-4413f21062fa",
    description:
      "Long-lasting matte lipstick with rich pigmentation and smooth finish.",
    features: ["Long-lasting", "Matte finish", "Rich color", "Non-drying"]
  },
  {
    id: 11,
    productName: "Face Moisturizer",
    productCategory: "Beauty",
    tag: "women",
    brand: "PureSkin",
    price: 999,
    discount: 20,
    rating: 4.6,
    reviewsCount: 654,
    stock: true,
    image: "https://www.instyle.com/thmb/PGW7DriPl8xLiM25Cfb_qle3wAY=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/ins-group-shot-face-moisturizers-oily-skin-jjuliao-3522-309642859d68450eb16574a622881eb6.jpg",
    description:
      "Hydrating face moisturizer that keeps skin soft, smooth, and nourished.",
    features: ["Deep hydration", "Non-greasy", "Dermatologically tested", "Daily use"]
  },
  {
    id: 12,
    productName: "Men Beard Oil",
    productCategory: "Beauty",
    tag: "men",
    brand: "BeardCare",
    price: 549,
    discount: 0,
    rating: 4.4,
    reviewsCount: 278,
    stock: true,
    image: "https://images.unsplash.com/photo-1629198688000-71f23e745b6e",
    description:
      "Nourishing beard oil that promotes healthy growth and shine.",
    features: ["Natural oils", "Non-sticky", "Pleasant fragrance", "Daily grooming"]
  },
  {
    id: 13,
    productName: "Sunscreen SPF 50",
    productCategory: "Beauty",
    tag: "women",
    brand: "SunShield",
    price: 899,
    discount: 20,
    rating: 4.5,
    reviewsCount: 410,
    stock: true,
    image: "https://images.unsplash.com/photo-1598662972299-5408ddb8a3dc",
    description:
      "Broad-spectrum sunscreen offering high protection from UV rays.",
    features: ["SPF 50", "Lightweight", "Water resistant", "Non-greasy"]
  },

  // 🎒 Accessories
  {
    id: 14,
    productName: "Men Leather Wallet",
    productCategory: "Accessories",
    tag: "men",
    brand: "LeatherCraft",
    price: 1199,
    discount: 50,
    rating: 4.4,
    reviewsCount: 210,
    stock: true,
    image: "https://i.etsystatic.com/16697722/r/il/2ac14d/1480315264/il_fullxfull.1480315264_4yws.jpg",
    description:
      "Premium leather wallet with multiple compartments for everyday use.",
    features: ["Genuine leather", "Multiple card slots", "Slim design", "Durable"]
  },
  {
    id: 15,
    productName: "Women Handbag",
    productCategory: "Accessories",
    tag: "women",
    brand: "Bagista",
    price: 2499,
    discount: 20,
    rating: 4.5,
    reviewsCount: 267,
    stock: true,
    image: "https://images.unsplash.com/photo-1584917865442-de89df76afd3",
    description:
      "Stylish handbag with ample storage and premium finishing.",
    features: ["Spacious", "Premium material", "Trendy look", "Durable straps"]
  },
  {
    id: 16,
    productName: "Kids School Backpack",
    productCategory: "Accessories",
    tag: "kids",
    brand: "SchoolMate",
    price: 1299,
    discount: 0,
    rating: 4.3,
    reviewsCount: 154,
    stock: true,
    image: "https://tse1.mm.bing.net/th/id/OIP.5YtgaU9WzZPY7ZGYIaJ0XAHaHa?pid=Api&P=0&h=180",
    description:
      "Lightweight and durable backpack designed for school-going kids.",
    features: ["Spacious compartments", "Lightweight", "Strong zippers", "Comfort straps"]
  },
  {
  id: 17,
  productName: "Men Hoodie",
  productCategory: "Clothing",
  tag: "men",
  brand: "UrbanWear",
  price: 1799,
  discount: 20,
  rating: 4.4,
  reviewsCount: 198,
  stock: true,
  image: "https://tse1.mm.bing.net/th/id/OIP.nclzfofgMKrsrw9iMoMLwgHaJ3?pid=Api&P=0&h=180",
  description:
    "Comfortable hoodie made from soft fabric, perfect for casual wear and winter layering.",
  features: ["Soft fabric", "Warm & cozy", "Regular fit", "Durable stitching"]
},
{
  id: 18,
  productName: "Women Sweater",
  productCategory: "Clothing",
  tag: "women",
  brand: "StyleAura",
  price: 1999,
  discount: 50,
  rating: 4.6,
  reviewsCount: 265,
  stock: true,
  image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f",
  description:
    "Stylish sweater designed to keep you warm while enhancing your everyday look.",
  features: ["Soft knit fabric", "Warm & breathable", "Modern design", "Easy care"]
},
{
  id: 19,
  productName: "Kids Winter Jacket",
  productCategory: "Clothing",
  tag: "kids",
  brand: "Kidzo",
  price: 2299,
  discount: 20,
  rating: 4.5,
  reviewsCount: 143,
  stock: true,
  image: "https://images.unsplash.com/photo-1542060748-10c28b62716f",
  description:
    "Insulated winter jacket that keeps kids warm and comfortable during cold weather.",
  features: ["Warm insulation", "Wind resistant", "Soft lining", "Durable build"]
},
{
  id: 20,
  productName: "Men Wrist Watch",
  productCategory: "Accessories",
  tag: "men",
  brand: "TimeX",
  price: 3999,
  discount: 50,
  rating: 4.6,
  reviewsCount: 489,
  stock: true,
  image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
  description:
    "Elegant wrist watch with a classic design, perfect for formal and casual occasions.",
  features: ["Premium dial", "Water resistant", "Durable strap", "Quartz movement"]
},
{
  id: 21,
  productName: "Women Sunglasses",
  productCategory: "Accessories",
  tag: "women",
  brand: "SunStyle",
  price: 1499,
  discount: 20,
  rating: 4.4,
  reviewsCount: 198,
  stock: true,
  image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083",
  description:
    "Trendy sunglasses offering UV protection with a stylish modern look.",
  features: ["UV protection", "Lightweight frame", "Stylish design", "Comfort fit"]
},
{
  id: 22,
  productName: "Kids Cap",
  productCategory: "Accessories",
  tag: "kids",
  brand: "KidStyle",
  price: 399,
  discount: 0,
  rating: 4.2,
  reviewsCount: 76,
  stock: true,
  image: "https://tse2.mm.bing.net/th/id/OIP.gB2LmiOTQaM-QqeFE5LR5wHaHa?pid=Api&P=0&h=180",
  description:
    "Comfortable cap designed to protect kids from sun while adding a cool look.",
  features: ["Soft fabric", "Adjustable strap", "Breathable", "Lightweight"]
},
{
  id: 23,
  productName: "Men Casual Shirt",
  productCategory: "Clothing",
  tag: "men",
  brand: "UrbanWear",
  price: 1299,
  discount: 20,
  rating: 4.3,
  reviewsCount: 187,
  stock: true,
  image: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c",
  description:
    "Casual shirt made from breathable fabric for everyday comfort and style.",
  features: ["Cotton blend", "Comfort fit", "Breathable", "Easy maintenance"]
},
{
  id: 24,
  productName: "Women Cotton Kurti",
  productCategory: "Clothing",
  tag: "women",
  brand: "EthnicAura",
  price: 1699,
  discount: 50,
  rating: 4.6,
  reviewsCount: 324,
  stock: true,
  image: "https://vastravalijaipur.com/cdn/shop/files/Women_s_wear_Cotton_Kurti.jpg?v=1724753407&width=1946",
  description:
    "Elegant cotton kurti offering comfort and traditional charm.",
  features: ["Pure cotton", "Ethnic design", "Comfortable fit", "Breathable fabric"]
},
{
  id: 25,
  productName: "Kids Denim Shorts",
  productCategory: "Clothing",
  tag: "kids",
  brand: "Kidzo",
  price: 699,
  discount: 0,
  rating: 4.2,
  reviewsCount: 88,
  stock: true,
  image: "https://www.gap.com/webcontent/0055/566/274/cn55566274.jpg",
  description:
    "Stylish denim shorts designed for kids’ comfort and playful activities.",
  features: ["Soft denim", "Comfort waist", "Durable stitching", "Lightweight"]
},
{
  id: 26,
  productName: "Men Track Pants",
  productCategory: "Clothing",
  tag: "men",
  brand: "ActiveFit",
  price: 999,
  discount: 20,
  rating: 4.4,
  reviewsCount: 231,
  stock: true,
  image: "https://assets.myntassets.com/h_1440,q_100,w_1080/v1/assets/images/30047033/2025/1/15/5d031936-0910-4332-a5bf-74ebf6293c711736924612950-WROGN-Men-Track-Pants-5651736924612381-1.jpg",
  description:
    "Comfortable track pants ideal for workouts, lounging, and casual wear.",
  features: ["Stretchable fabric", "Moisture wicking", "Comfort fit", "Durable"]
},
{
  id: 27,
  productName: "Women Palazzo Pants",
  productCategory: "Clothing",
  tag: "women",
  brand: "StyleAura",
  price: 1499,
  discount: 20,
  rating: 4.5,
  reviewsCount: 194,
  stock: true,
  image: "https://tse4.mm.bing.net/th/id/OIP.Dx_BJ_svJWPcH24bgrCY7AHaMg?pid=Api&P=0&h=180",
  description:
    "Elegant palazzo pants offering style and comfort for all-day wear.",
  features: ["Flowy fabric", "Comfort waist", "Breathable", "Trendy design"]
},
{
  id: 28,
  productName: "Kids Night Suit",
  productCategory: "Clothing",
  tag: "kids",
  brand: "SleepyKid",
  price: 899,
  discount: 50,
  rating: 4.4,
  reviewsCount: 112,
  stock: true,
  image: "https://koochipoochi.com/cdn/shop/files/CuteBirdPrintedGirlsNightsuitSetB.jpg?v=1711966123",
  description:
    "Soft night suit designed to give kids a comfortable sleep experience.",
  features: ["Soft fabric", "Skin-friendly", "Breathable", "Easy wash"]
},
{
  id: 29,
  productName: "Men Formal Blazer",
  productCategory: "Clothing",
  tag: "men",
  brand: "EliteForm",
  price: 4599,
  discount: 50,
  rating: 4.6,
  reviewsCount: 267,
  stock: true,
  image: "https://i.postimg.cc/638dNv1b/dk-green.jpg",
  description:
    "Premium formal blazer crafted for office wear and formal events.",
  features: ["Premium fabric", "Slim fit", "Elegant finish", "Durable lining"]
},
{
  id: 30,
  productName: "Women Party Gown",
  productCategory: "Clothing",
  tag: "women",
  brand: "GlamAura",
  price: 4999,
  discount: 20,
  rating: 4.7,
  reviewsCount: 351,
  stock: true,
  image: "https://images.unsplash.com/photo-1595777457583-95e059d581b8",
  description:
    "Luxurious party gown designed to make a statement at special occasions.",
  features: ["Premium fabric", "Elegant design", "Comfort lining", "Party wear"]
},
{
  id: 31,
  productName: "Kids Hoodie",
  productCategory: "Clothing",
  tag: "kids",
  brand: "Kidzo",
  price: 1199,
  discount: 20,
  rating: 4.3,
  reviewsCount: 94,
  stock: true,
  image: "https://comfrt.com/fast-image/comfrt/files/BARK_1.jpg?v=1733172171",
  description:
    "Warm hoodie designed for kids to stay cozy during chilly days.",
  features: ["Soft fleece", "Warm", "Durable stitching", "Comfort fit"]
},
{
  id: 32,
  productName: "Men Sleeveless Jacket",
  productCategory: "Clothing",
  tag: "men",
  brand: "UrbanWear",
  price: 2399,
  discount: 0,
  rating: 4.4,
  reviewsCount: 158,
  stock: true,
  image: "https://images.unsplash.com/photo-1611312449412-6cefac5dc3e4",
  description:
    "Stylish sleeveless jacket ideal for layering during mild winters.",
  features: ["Lightweight", "Warm padding", "Modern style", "Durable fabric"]
},
{
  id: 33,
  productName: "Women Crop Top",
  productCategory: "Clothing",
  tag: "women",
  brand: "Trendiva",
  price: 799,
  discount: 50,
  rating: 4.5,
  reviewsCount: 279,
  stock: true,
  image: "https://i.pinimg.com/originals/61/08/0f/61080ff3975929080f4a47ccbc3794cf.jpg",
  description:
    "Trendy crop top designed for casual outings and modern styling.",
  features: ["Stretch fabric", "Comfort fit", "Trendy look", "Easy care"]
},
{
  id: 34,
  productName: "Kids Ethnic Wear Set",
  productCategory: "Clothing",
  tag: "kids",
  brand: "LittleTradition",
  price: 1999,
  discount: 20,
  rating: 4.6,
  reviewsCount: 136,
  stock: true,
  image: "https://i.pinimg.com/736x/e9/45/80/e945806536a9b2868c1b602b308b24ff.jpg",
  description:
    "Traditional ethnic wear set designed for festive occasions.",
  features: ["Soft fabric", "Ethnic design", "Comfort fit", "Festive wear"]
},
{
  id: 35,
  productName: "Men Printed Kurta",
  productCategory: "Clothing",
  tag: "men",
  brand: "EthnicWear",
  price: 1799,
  discount: 50,
  rating: 4.5,
  reviewsCount: 248,
  stock: true,
  image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990",
  description:
    "Printed kurta designed for festive occasions and traditional events.",
  features: ["Cotton fabric", "Ethnic print", "Comfort fit", "Breathable"]
},
{
  id: 36,
  productName: "Women Saree",
  productCategory: "Clothing",
  tag: "women",
  brand: "SilkRoute",
  price: 3499,
  discount: 20,
  rating: 4.7,
  reviewsCount: 402,
  stock: true,
  image: "https://i.pinimg.com/originals/b8/3b/72/b83b7206642fe30d543ff80518d69c99.jpg",
  description:
    "Elegant saree crafted for weddings, festivals, and special occasions.",
  features: ["Premium fabric", "Elegant drape", "Rich design", "Festive wear"]
},
{
  id: 37,
  productName: "Kids Cotton Frock",
  productCategory: "Clothing",
  tag: "kids",
  brand: "KidStyle",
  price: 1099,
  discount: 0,
  rating: 4.3,
  reviewsCount: 91,
  stock: true,
  image: "https://5.imimg.com/data5/SELLER/Default/2021/3/AW/TD/SZ/71044039/5-1--1000x1000.JPG",
  description:
    "Comfortable cotton frock designed for everyday wear.",
  features: ["Soft cotton", "Comfort fit", "Skin-friendly", "Easy wash"]
},
{
  id: 38,
  productName: "Men Polo T-Shirt",
  productCategory: "Clothing",
  tag: "men",
  brand: "UrbanWear",
  price: 1199,
  discount: 20,
  rating: 4.4,
  reviewsCount: 205,
  stock: true,
  image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475",
  description:
    "Classic polo T-shirt suitable for both casual and semi-formal looks.",
  features: ["Cotton blend", "Breathable", "Regular fit", "Classic collar"]
},
{
  id: 39,
  productName: "Women Long Skirt",
  productCategory: "Clothing",
  tag: "women",
  brand: "Trendiva",
  price: 1599,
  discount: 50,
  rating: 4.6,
  reviewsCount: 243,
  stock: true,
  image: "https://i.pinimg.com/originals/28/ea/12/28ea12d395d95088fdd3ebd0ae276593.jpg",
  description:
    "Flowy long skirt designed for comfort and modern fashion.",
  features: ["Lightweight fabric", "Flowy design", "Comfort waist", "Stylish"]
},
{
  id: 40,
  productName: "Kids Pajama Set",
  productCategory: "Clothing",
  tag: "kids",
  brand: "SleepyKid",
  price: 799,
  discount: 20,
  rating: 4.4,
  reviewsCount: 128,
  stock: true,
  image: "https://kidzgoeco.com/product/kids-pajama-set/75577-8.jpg",
  description:
    "Soft pajama set designed to ensure a comfortable night’s sleep for kids.",
  features: ["Soft fabric", "Breathable", "Comfort fit", "Easy wash"]
},
{
  id: 41,
  productName: "Men Linen Shirt",
  productCategory: "Clothing",
  tag: "men",
  brand: "BreezeWear",
  price: 1899,
  discount: 0,
  rating: 4.5,
  reviewsCount: 174,
  stock: true,
  image: "https://i.pinimg.com/originals/ef/32/d9/ef32d91743a1640f0813150aebb9fe9a.jpg",
  description:
    "Lightweight linen shirt perfect for summer comfort and casual elegance.",
  features: ["Pure linen", "Breathable", "Comfort fit", "Summer wear"]
},
{
  id: 42,
  productName: "Women Office Wear Top",
  productCategory: "Clothing",
  tag: "women",
  brand: "WorkChic",
  price: 1399,
  discount: 20,
  rating: 4.5,
  reviewsCount: 219,
  stock: true,
  image: "https://handcmediastorage.blob.core.windows.net/productimages/FB/FBPIA221-B01-172773-1400px-1820px.jpg",
  description:
    "Elegant office wear top designed for professional and stylish appearance.",
  features: ["Formal design", "Comfort fabric", "Easy maintenance", "Office wear"]
}


];

export default products;

