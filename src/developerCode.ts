export const VANILLA_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Brew Haven Café | Premium Coffee Shop</title>
    <!-- Google Fonts: Playfair Display & Poppins -->
    <link rel="preconnect" href="https://fonts.googleapis.com">
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400..900;1,400..900&family=Poppins:ital,wght@0,100..900;1,100..900&display=swap" rel="stylesheet">
    <!-- Tailwind CSS CDN -->
    <script src="https://cdn.tailwindcss.com"></script>
    <!-- Custom Style Sheet -->
    <link rel="stylesheet" href="style.css">
    <!-- Tailwind configuration for custom brand colors -->
    <script>
        tailwind.config = {
            theme: {
                extend: {
                    colors: {
                        darkBrown: '#3E2723',
                        coffeeBrown: '#6F4E37',
                        cream: '#F5F5DC',
                        gold: '#D4AF37',
                    },
                    fontFamily: {
                        serif: ['"Playfair Display"', 'Georgia', 'serif'],
                        sans: ['"Poppins"', 'sans-serif'],
                    }
                }
            }
        }
    </script>
</head>
<body class="bg-[#1C0D0B] text-white font-sans overflow-x-hidden">

    <!-- Preloader Animation -->
    <div id="preloader" class="fixed inset-0 bg-[#1C0D0B] z-50 flex flex-col justify-center items-center transition-all duration-700">
        <div class="relative w-24 h-24 flex items-center justify-center">
            <span class="text-6xl animate-bounce">☕</span>
            <!-- Custom Loader Ring -->
            <div class="absolute inset-0 border-4 border-gold border-t-transparent rounded-full animate-spin"></div>
        </div>
        <p class="font-serif text-gold text-2xl tracking-widest mt-6 animate-pulse">Brewing Happiness...</p>
    </div>

    <!-- Sticky Navigation Bar -->
    <header id="navbar" class="fixed top-0 left-0 w-full z-40 transition-all duration-500 py-6 px-4 md:px-12">
        <div class="max-w-7xl mx-auto flex justify-between items-center bg-[#251614]/40 backdrop-blur-md border border-white/5 rounded-2xl py-3 px-6 md:px-10">
            <!-- Logo -->
            <a href="#home" class="flex items-center gap-2 font-serif text-xl md:text-2xl font-bold tracking-tight text-white hover:text-gold transition">
                <span class="text-2xl">☕</span> Brew Haven <span class="text-gold">Café</span>
            </a>

            <!-- Desktop Navigation Links -->
            <nav class="hidden lg:flex items-center gap-8 text-sm font-medium">
                <a href="#home" class="nav-link text-gold hover:text-gold transition duration-300">Home</a>
                <a href="#about" class="nav-link text-white/80 hover:text-gold transition duration-300">About</a>
                <a href="#why-choose" class="nav-link text-white/80 hover:text-gold transition duration-300">Why Us</a>
                <a href="#menu" class="nav-link text-white/80 hover:text-gold transition duration-300">Menu</a>
                <a href="#special-offers" class="nav-link text-white/80 hover:text-gold transition duration-300">Offers</a>
                <a href="#gallery" class="nav-link text-white/80 hover:text-gold transition duration-300">Gallery</a>
                <a href="#testimonials" class="nav-link text-white/80 hover:text-gold transition duration-300">Reviews</a>
                <a href="#contact" class="nav-link text-white/80 hover:text-gold transition duration-300">Contact</a>
            </nav>

            <!-- CTA Button -->
            <div class="hidden sm:flex items-center gap-4">
                <a href="#reservation" class="bg-gold hover:bg-gold/90 text-darkBrown font-semibold text-xs md:text-sm tracking-wider px-5 py-2.5 rounded-full transition-all duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-gold/20">
                    Reserve a Table
                </a>
            </div>

            <!-- Mobile Hamburger Menu Button -->
            <button id="menu-btn" class="lg:hidden text-white hover:text-gold focus:outline-none cursor-pointer">
                <svg xmlns="http://www.w3.org/2000/svg" class="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
            </button>
        </div>

        <!-- Mobile Drawer Navigation -->
        <div id="mobile-menu" class="hidden absolute top-full left-4 right-4 bg-[#251614] border border-white/10 rounded-2xl p-6 mt-2 shadow-2xl flex flex-col gap-4 text-center lg:hidden transition-all duration-500">
            <a href="#home" class="mobile-nav-link text-gold py-2 border-b border-white/5 font-medium">Home</a>
            <a href="#about" class="mobile-nav-link text-white/80 hover:text-gold py-2 border-b border-white/5">About</a>
            <a href="#why-choose" class="mobile-nav-link text-white/80 hover:text-gold py-2 border-b border-white/5">Why Us</a>
            <a href="#menu" class="mobile-nav-link text-white/80 hover:text-gold py-2 border-b border-white/5">Menu</a>
            <a href="#special-offers" class="mobile-nav-link text-white/80 hover:text-gold py-2 border-b border-white/5">Offers</a>
            <a href="#gallery" class="mobile-nav-link text-white/80 hover:text-gold py-2 border-b border-white/5">Gallery</a>
            <a href="#testimonials" class="mobile-nav-link text-white/80 hover:text-gold py-2 border-b border-white/5">Reviews</a>
            <a href="#contact" class="mobile-nav-link text-white/80 hover:text-gold py-2 border-b border-white/5">Contact</a>
            <a href="#reservation" class="mobile-nav-link bg-gold text-darkBrown font-semibold py-3 rounded-full mt-2 inline-block">Reserve a Table</a>
        </div>
    </header>

    <!-- Hero Section -->
    <section id="home" class="relative min-h-screen flex items-center justify-center bg-cover bg-center pt-24 pb-12 px-4 overflow-hidden" style="background-image: linear-gradient(to bottom, rgba(28, 13, 11, 0.8), rgba(28, 13, 11, 0.95)), url('hero_coffee_bg.jpg');">
        <!-- Floating Animated Steam Effect -->
        <div class="absolute bottom-1/4 left-1/2 -translate-x-1/2 flex gap-4 pointer-events-none opacity-40">
            <span class="steam-particle w-1.5 h-10 bg-white/20 rounded-full blur-xs" style="animation-delay: 0s;"></span>
            <span class="steam-particle w-2 h-14 bg-white/15 rounded-full blur-xs" style="animation-delay: 0.8s;"></span>
            <span class="steam-particle w-1.5 h-12 bg-white/25 rounded-full blur-xs" style="animation-delay: 1.6s;"></span>
            <span class="steam-particle w-2.5 h-16 bg-white/10 rounded-full blur-xs" style="animation-delay: 2.4s;"></span>
        </div>

        <div class="max-w-5xl mx-auto text-center relative z-10 scroll-reveal">
            <!-- Decorative Badge -->
            <div class="inline-flex items-center gap-2 bg-gold/10 border border-gold/30 rounded-full px-4 py-1.5 text-gold text-xs font-semibold uppercase tracking-widest mb-6">
                <span>☕</span> Artisanal Coffee Craft
            </div>

            <h1 class="font-serif text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-white mb-6 leading-[1.1]">
                Experience the Perfect <br class="hidden sm:inline">
                <span class="text-gold italic font-normal">Cup of Coffee</span>
            </h1>

            <p class="text-cream/80 text-base sm:text-lg md:text-xl max-w-3xl mx-auto mb-10 leading-relaxed">
                "Freshly roasted beans, handcrafted beverages, and a warm atmosphere where every sip tells a story."
            </p>

            <div class="flex flex-col sm:flex-row justify-center items-center gap-4">
                <a href="#menu" class="w-full sm:w-auto bg-coffeeBrown hover:bg-coffeeBrown/95 text-white font-semibold tracking-wide px-8 py-4 rounded-full border border-white/10 transition-all duration-300 shadow-xl shadow-coffeeBrown/10 transform hover:-translate-y-1">
                    Explore Menu
                </a>
                <a href="#reservation" class="w-full sm:w-auto bg-gold hover:bg-gold/95 text-darkBrown font-bold tracking-wide px-8 py-4 rounded-full transition-all duration-300 shadow-xl shadow-gold/10 transform hover:-translate-y-1">
                    Order Now
                </a>
            </div>
        </div>
    </section>

    <!-- About Section -->
    <section id="about" class="py-24 px-4 bg-[#251614]/50 border-t border-white/5 scroll-reveal">
        <div class="max-w-7xl mx-auto">
            <div class="grid lg:grid-cols-2 gap-12 items-center">
                <!-- Image Side -->
                <div class="relative group">
                    <div class="absolute -inset-1.5 bg-gradient-to-r from-gold to-coffeeBrown rounded-2xl blur opacity-25 group-hover:opacity-40 transition duration-500"></div>
                    <img src="cafe_interior.jpg" alt="Brew Haven Interior" class="relative rounded-2xl w-full h-[300px] sm:h-[450px] object-cover border border-white/10 shadow-2xl transition duration-500 group-hover:scale-[1.01]">
                    <!-- Experience Tag -->
                    <div class="absolute bottom-6 left-6 bg-[#1C0D0B] border border-white/10 rounded-xl p-5 shadow-xl flex items-center gap-4">
                        <span class="text-4xl text-gold font-serif font-extrabold">10+</span>
                        <div class="text-xs tracking-wider uppercase text-white/70 font-semibold leading-tight">
                            Years of<br><span class="text-gold">Pure Craft</span>
                        </div>
                    </div>
                </div>

                <!-- Text Side -->
                <div class="flex flex-col justify-center">
                    <div class="text-gold text-sm font-semibold uppercase tracking-widest mb-3">Est. 2016</div>
                    <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">
                        About Brew Haven Café
                    </h2>
                    <p class="text-cream/80 text-base sm:text-lg mb-8 leading-relaxed">
                        At Brew Haven Café, we believe coffee is more than a drink—it's an experience. Our expertly roasted beans are sourced from the world's finest farms, ensuring every cup delivers exceptional taste and aroma.
                    </p>

                    <!-- Feature Cards inside About -->
                    <div class="grid sm:grid-cols-3 gap-4">
                        <!-- Card 1 -->
                        <div class="bg-[#251614] border border-white/5 rounded-xl p-5 hover:border-gold/30 transition duration-300">
                            <span class="text-3xl block mb-3">☕</span>
                            <h3 class="font-serif font-bold text-base text-white mb-1">Premium Beans</h3>
                            <p class="text-xs text-white/60 leading-relaxed">Single origin, meticulously graded beans.</p>
                        </div>
                        <!-- Card 2 -->
                        <div class="bg-[#251614] border border-white/5 rounded-xl p-5 hover:border-gold/30 transition duration-300">
                            <span class="text-3xl block mb-3">👨‍🍳</span>
                            <h3 class="font-serif font-bold text-base text-white mb-1">Expert Baristas</h3>
                            <p class="text-xs text-white/60 leading-relaxed">Award-winning pour-over masters.</p>
                        </div>
                        <!-- Card 3 -->
                        <div class="bg-[#251614] border border-white/5 rounded-xl p-5 hover:border-gold/30 transition duration-300">
                            <span class="text-3xl block mb-3">🌱</span>
                            <h3 class="font-serif font-bold text-base text-white mb-1">Organic</h3>
                            <p class="text-xs text-white/60 leading-relaxed">Fully natural, chemical-free syrups.</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Why Choose Us Section -->
    <section id="why-choose" class="py-24 px-4 bg-[#1C0D0B] border-t border-white/5 scroll-reveal">
        <div class="max-w-7xl mx-auto text-center">
            <div class="text-gold text-sm font-semibold uppercase tracking-widest mb-3">Our Core Values</div>
            <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-16">
                Why Choose Us
            </h2>

            <div class="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                <!-- Value 1 -->
                <div class="bg-[#251614]/40 backdrop-blur-xs border border-white/5 hover:border-gold/30 rounded-2xl p-8 hover:bg-[#251614]/80 transition-all duration-300 group transform hover:-translate-y-2">
                    <div class="w-14 h-14 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center text-gold text-2xl mx-auto mb-6 group-hover:bg-gold group-hover:text-darkBrown transition duration-300">
                        🔥
                    </div>
                    <h3 class="font-serif font-bold text-xl text-white mb-3">Freshly Roasted Daily</h3>
                    <p class="text-white/70 text-sm leading-relaxed">
                        We small-batch roast every single morning to guarantee the preservation of volatile aromatic oils.
                    </p>
                </div>
                <!-- Value 2 -->
                <div class="bg-[#251614]/40 backdrop-blur-xs border border-white/5 hover:border-gold/30 rounded-2xl p-8 hover:bg-[#251614]/80 transition-all duration-300 group transform hover:-translate-y-2">
                    <div class="w-14 h-14 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center text-gold text-2xl mx-auto mb-6 group-hover:bg-gold group-hover:text-darkBrown transition duration-300">
                        🏆
                    </div>
                    <h3 class="font-serif font-bold text-xl text-white mb-3">Premium Arabica Beans</h3>
                    <p class="text-white/70 text-sm leading-relaxed">
                        100% single-origin Arabica certified with a specialty grading score above 85 points.
                    </p>
                </div>
                <!-- Value 3 -->
                <div class="bg-[#251614]/40 backdrop-blur-xs border border-white/5 hover:border-gold/30 rounded-2xl p-8 hover:bg-[#251614]/80 transition-all duration-300 group transform hover:-translate-y-2">
                    <div class="w-14 h-14 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center text-gold text-2xl mx-auto mb-6 group-hover:bg-gold group-hover:text-darkBrown transition duration-300">
                        🏠
                    </div>
                    <h3 class="font-serif font-bold text-xl text-white mb-3">Cozy Ambience</h3>
                    <p class="text-white/70 text-sm leading-relaxed">
                        Warm lighting, soft jazz, ergonomic seating, and acoustic paneling form the perfect haven.
                    </p>
                </div>
                <!-- Value 4 -->
                <div class="bg-[#251614]/40 backdrop-blur-xs border border-white/5 hover:border-gold/30 rounded-2xl p-8 hover:bg-[#251614]/80 transition-all duration-300 group transform hover:-translate-y-2">
                    <div class="w-14 h-14 bg-gold/10 border border-gold/20 rounded-xl flex items-center justify-center text-gold text-2xl mx-auto mb-6 group-hover:bg-gold group-hover:text-darkBrown transition duration-300">
                        📶
                    </div>
                    <h3 class="font-serif font-bold text-xl text-white mb-3">Free High-Speed Wi-Fi</h3>
                    <p class="text-white/70 text-sm leading-relaxed">
                        Blazing fast 500 Mbps connection with abundant power sockets at every single table.
                    </p>
                </div>
            </div>
        </div>
    </section>

    <!-- Our Menu Section -->
    <section id="menu" class="py-24 px-4 bg-[#251614]/30 border-t border-white/5 scroll-reveal">
        <div class="max-w-7xl mx-auto">
            <div class="text-center mb-16">
                <div class="text-gold text-sm font-semibold uppercase tracking-widest mb-3">Crafted To Perfection</div>
                <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-6">Our Elegant Menu</h2>
                
                <!-- Category Filter Buttons -->
                <div class="flex justify-center items-center gap-4 mt-8 flex-wrap">
                    <button id="btn-filter-all" class="menu-tab-btn px-6 py-2 rounded-full text-sm font-semibold transition bg-gold text-darkBrown">
                        All Items
                    </button>
                    <button id="btn-filter-coffee" class="menu-tab-btn px-6 py-2 rounded-full text-sm font-semibold transition border border-white/10 text-white hover:border-gold hover:text-gold">
                        Coffee
                    </button>
                    <button id="btn-filter-cold" class="menu-tab-btn px-6 py-2 rounded-full text-sm font-semibold transition border border-white/10 text-white hover:border-gold hover:text-gold">
                        Cold Drinks
                    </button>
                    <button id="btn-filter-desserts" class="menu-tab-btn px-6 py-2 rounded-full text-sm font-semibold transition border border-white/10 text-white hover:border-gold hover:text-gold">
                        Desserts
                    </button>
                </div>
            </div>

            <!-- Menu Grid Container -->
            <div id="menu-grid" class="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
                <!-- Card Espresso -->
                <div class="menu-card bg-[#251614] border border-white/5 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:border-gold/30 hover:shadow-2xl" data-category="coffee">
                    <div class="relative h-48 overflow-hidden group">
                        <img src="https://images.unsplash.com/photo-1510705315407-40f4e3eb1697?q=80&w=600&auto=format&fit=crop" alt="Espresso" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                        <span class="absolute top-4 right-4 bg-gold text-darkBrown font-bold text-xs tracking-wide px-3 py-1 rounded-full uppercase">Classic</span>
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-center mb-3">
                            <h3 class="font-serif font-bold text-xl text-white">Espresso</h3>
                            <span class="text-gold font-bold font-serif">₹149</span>
                        </div>
                        <p class="text-white/60 text-xs sm:text-sm mb-6 leading-relaxed">
                            Rich, bold, and intense double-shot extraction of our signature dark roast.
                        </p>
                        <button onclick="orderItem('Espresso')" class="w-full border border-gold text-gold hover:bg-gold hover:text-darkBrown font-semibold text-xs tracking-wider py-3 rounded-xl transition duration-300">
                            Order Now
                        </button>
                    </div>
                </div>

                <!-- Card Cappuccino -->
                <div class="menu-card bg-[#251614] border border-white/5 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:border-gold/30 hover:shadow-2xl" data-category="coffee">
                    <div class="relative h-48 overflow-hidden group">
                        <img src="https://images.unsplash.com/photo-1534778101976-62847782c213?q=80&w=600&auto=format&fit=crop" alt="Cappuccino" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                        <span class="absolute top-4 right-4 bg-gold text-darkBrown font-bold text-xs tracking-wide px-3 py-1 rounded-full uppercase">Popular</span>
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-center mb-3">
                            <h3 class="font-serif font-bold text-xl text-white">Cappuccino</h3>
                            <span class="text-gold font-bold font-serif">₹189</span>
                        </div>
                        <p class="text-white/60 text-xs sm:text-sm mb-6 leading-relaxed">
                            Perfect harmony of espresso, steamed milk, and a luxurious cloud of velvety foam.
                        </p>
                        <button onclick="orderItem('Cappuccino')" class="w-full border border-gold text-gold hover:bg-gold hover:text-darkBrown font-semibold text-xs tracking-wider py-3 rounded-xl transition duration-300">
                            Order Now
                        </button>
                    </div>
                </div>

                <!-- Card Latte -->
                <div class="menu-card bg-[#251614] border border-white/5 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:border-gold/30 hover:shadow-2xl" data-category="coffee">
                    <div class="relative h-48 overflow-hidden group">
                        <img src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop" alt="Latte" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-center mb-3">
                            <h3 class="font-serif font-bold text-xl text-white">Caffè Latte</h3>
                            <span class="text-gold font-bold font-serif">₹199</span>
                        </div>
                        <p class="text-white/60 text-xs sm:text-sm mb-6 leading-relaxed">
                            Double espresso pulled over silky steamed milk with a delicate layer of microfoam.
                        </p>
                        <button onclick="orderItem('Caffè Latte')" class="w-full border border-gold text-gold hover:bg-gold hover:text-darkBrown font-semibold text-xs tracking-wider py-3 rounded-xl transition duration-300">
                            Order Now
                        </button>
                    </div>
                </div>

                <!-- Card Cold Brew -->
                <div class="menu-card bg-[#251614] border border-white/5 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:border-gold/30 hover:shadow-2xl" data-category="cold">
                    <div class="relative h-48 overflow-hidden group">
                        <img src="https://images.unsplash.com/photo-1517701604599-bb29b565090c?q=80&w=600&auto=format&fit=crop" alt="Cold Brew" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                        <span class="absolute top-4 right-4 bg-gold text-darkBrown font-bold text-xs tracking-wide px-3 py-1 rounded-full uppercase">Signature</span>
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-center mb-3">
                            <h3 class="font-serif font-bold text-xl text-white">Cold Brew</h3>
                            <span class="text-gold font-bold font-serif">₹179</span>
                        </div>
                        <p class="text-white/60 text-xs sm:text-sm mb-6 leading-relaxed">
                            Beans steeped in cold spring water for 18 hours, presenting an exceptionally smooth cup.
                        </p>
                        <button onclick="orderItem('Cold Brew')" class="w-full border border-gold text-gold hover:bg-gold hover:text-darkBrown font-semibold text-xs tracking-wider py-3 rounded-xl transition duration-300">
                            Order Now
                        </button>
                    </div>
                </div>

                <!-- Card Chocolate Cake -->
                <div class="menu-card bg-[#251614] border border-white/5 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:border-gold/30 hover:shadow-2xl" data-category="desserts">
                    <div class="relative h-48 overflow-hidden group">
                        <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop" alt="Belgian Chocolate Cake" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                        <span class="absolute top-4 right-4 bg-gold text-darkBrown font-bold text-xs tracking-wide px-3 py-1 rounded-full uppercase">Chef Choice</span>
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-center mb-3">
                            <h3 class="font-serif font-bold text-xl text-white">Chocolate Cake</h3>
                            <span class="text-gold font-bold font-serif">₹229</span>
                        </div>
                        <p class="text-white/60 text-xs sm:text-sm mb-6 leading-relaxed">
                            Decadent multi-layered chocolate sponge covered in dense cocoa ganache.
                        </p>
                        <button onclick="orderItem('Chocolate Cake')" class="w-full border border-gold text-gold hover:bg-gold hover:text-darkBrown font-semibold text-xs tracking-wider py-3 rounded-xl transition duration-300">
                            Order Now
                        </button>
                    </div>
                </div>

                <!-- Card Croissant -->
                <div class="menu-card bg-[#251614] border border-white/5 rounded-2xl overflow-hidden shadow-xl transition-all duration-300 hover:border-gold/30 hover:shadow-2xl" data-category="desserts">
                    <div class="relative h-48 overflow-hidden group">
                        <img src="https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop" alt="Buttery Croissant" class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110">
                        <span class="absolute top-4 right-4 bg-gold text-darkBrown font-bold text-xs tracking-wide px-3 py-1 rounded-full uppercase">Freshly Baked</span>
                    </div>
                    <div class="p-6">
                        <div class="flex justify-between items-center mb-3">
                            <h3 class="font-serif font-bold text-xl text-white">Buttery Croissant</h3>
                            <span class="text-gold font-bold font-serif">₹119</span>
                        </div>
                        <p class="text-white/60 text-xs sm:text-sm mb-6 leading-relaxed">
                            Light, flaky French pastry baked to a deep golden brown with authentic butter.
                        </p>
                        <button onclick="orderItem('Buttery Croissant')" class="w-full border border-gold text-gold hover:bg-gold hover:text-darkBrown font-semibold text-xs tracking-wider py-3 rounded-xl transition duration-300">
                            Order Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Featured Coffee Section -->
    <section class="py-24 px-4 bg-[#1C0D0B] border-t border-white/5 relative overflow-hidden scroll-reveal">
        <div class="max-w-7xl mx-auto bg-gradient-to-r from-darkBrown to-[#2E1A17] border border-white/10 rounded-3xl p-8 md:p-16 relative z-10">
            <!-- Decorative circle -->
            <div class="absolute top-1/2 left-0 -translate-y-1/2 w-72 h-72 bg-gold/5 rounded-full blur-3xl pointer-events-none"></div>

            <div class="grid lg:grid-cols-12 gap-12 items-center">
                <!-- Text Side -->
                <div class="lg:col-span-7">
                    <div class="inline-flex items-center gap-2 bg-gold/15 border border-gold/30 rounded-full px-4 py-1 text-gold text-xs font-semibold uppercase tracking-widest mb-4">
                        ⭐ Chef's Premium Pick
                    </div>
                    <h2 class="font-serif text-3xl sm:text-5xl font-bold text-white mb-6">
                        Signature Caramel Latte
                    </h2>
                    <p class="text-cream/80 text-base sm:text-lg mb-8 leading-relaxed max-w-2xl">
                        Our customer favorite made with freshly brewed espresso, steamed organic milk, and rich handcrafted buttery caramel. Thick cream microfoam layer topped with a custom artistic lattice caramel drizzle.
                    </p>
                    <div class="flex items-center gap-6 mb-8">
                        <div class="font-serif text-4xl font-extrabold text-gold">₹249</div>
                        <div class="text-xs text-white/50 tracking-wider uppercase font-semibold leading-tight border-l border-white/20 pl-6">
                            Single Origin<br><span class="text-white">Medium Roast</span>
                        </div>
                    </div>
                    <button onclick="orderItem('Signature Caramel Latte')" class="bg-gold hover:bg-gold/90 text-darkBrown font-bold text-sm tracking-wider px-8 py-3.5 rounded-full transition-all duration-300 transform hover:-translate-y-1 shadow-lg shadow-gold/20">
                        Order Now
                    </button>
                </div>

                <!-- Image Side -->
                <div class="lg:col-span-5 flex justify-center">
                    <div class="relative group max-w-sm w-full">
                        <div class="absolute -inset-2 bg-gold/15 rounded-3xl blur-md transition duration-500 group-hover:blur-lg"></div>
                        <img src="signature_latte.jpg" alt="Signature Caramel Latte" class="relative rounded-3xl w-full h-[320px] object-cover border border-white/10 shadow-2xl transition duration-500 group-hover:scale-[1.01]">
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Special Offers Section -->
    <section id="special-offers" class="py-24 px-4 bg-[#251614]/50 border-t border-white/5 scroll-reveal">
        <div class="max-w-7xl mx-auto text-center">
            <div class="text-gold text-sm font-semibold uppercase tracking-widest mb-3">Limited Promotions</div>
            <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-16">
                Special Offers
            </h2>

            <div class="grid md:grid-cols-3 gap-8">
                <!-- Offer 1 -->
                <div class="bg-[#1C0D0B] border border-white/5 hover:border-gold/30 rounded-2xl p-8 flex flex-col justify-between items-center text-center shadow-lg transition-all duration-300 group transform hover:-translate-y-2">
                    <div class="w-full">
                        <span class="text-gold text-xs font-semibold tracking-wider uppercase block mb-3 opacity-80">Daily 8AM - 11AM</span>
                        <h3 class="font-serif font-bold text-2xl text-white mb-4">Morning Combo</h3>
                        <div class="text-3xl font-bold font-serif text-gold mb-6">20% OFF</div>
                        <p class="text-white/70 text-sm leading-relaxed mb-6">
                            Fuel your morning with any classic Hot Espresso/Cappuccino and a freshly baked Buttery Croissant.
                        </p>
                    </div>
                    <div class="w-full bg-[#251614] border border-white/5 rounded-xl py-3 px-4 flex justify-between items-center text-xs">
                        <span class="text-white/50">CODE:</span>
                        <span class="font-mono font-bold text-gold tracking-wide">RISEANDSHINE</span>
                    </div>
                </div>
                <!-- Offer 2 -->
                <div class="bg-[#1C0D0B] border border-white/5 hover:border-gold/30 rounded-2xl p-8 flex flex-col justify-between items-center text-center shadow-lg transition-all duration-300 group transform hover:-translate-y-2">
                    <div class="w-full">
                        <span class="text-gold text-xs font-semibold tracking-wider uppercase block mb-3 opacity-80">Saturday & Sunday</span>
                        <h3 class="font-serif font-bold text-2xl text-white mb-4">Weekend Special</h3>
                        <div class="text-3xl font-bold font-serif text-gold mb-6">Buy 2 Get 1 Free</div>
                        <p class="text-white/70 text-sm leading-relaxed mb-6">
                            Bring a friend! Buy any two hand-crafted lattes or cold brews and receive a free slice of New York Cheesecake.
                        </p>
                    </div>
                    <div class="w-full bg-[#251614] border border-white/5 rounded-xl py-3 px-4 flex justify-between items-center text-xs">
                        <span class="text-white/50">CODE:</span>
                        <span class="font-mono font-bold text-gold tracking-wide">WEEKENDHAVEN</span>
                    </div>
                </div>
                <!-- Offer 3 -->
                <div class="bg-[#1C0D0B] border border-white/5 hover:border-gold/30 rounded-2xl p-8 flex flex-col justify-between items-center text-center shadow-lg transition-all duration-300 group transform hover:-translate-y-2">
                    <div class="w-full">
                        <span class="text-gold text-xs font-semibold tracking-wider uppercase block mb-3 opacity-80">All Day, Every Day</span>
                        <h3 class="font-serif font-bold text-2xl text-white mb-4">Student Discount</h3>
                        <div class="text-3xl font-bold font-serif text-gold mb-6">15% OFF</div>
                        <p class="text-white/70 text-sm leading-relaxed mb-6">
                            Take a productive study break. Present a valid student ID to enjoy any premium beverage.
                        </p>
                    </div>
                    <div class="w-full bg-[#251614] border border-white/5 rounded-xl py-3 px-4 flex justify-between items-center text-xs">
                        <span class="text-white/50">CODE:</span>
                        <span class="font-mono font-bold text-gold tracking-wide">STUDENTBEAT</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Statistics Section -->
    <section class="py-20 px-4 bg-gradient-to-b from-[#251614] to-[#1C0D0B] border-t border-white/5 scroll-reveal">
        <div class="max-w-7xl mx-auto">
            <div class="grid grid-cols-2 lg:grid-cols-4 gap-8">
                <!-- Stat 1 -->
                <div class="text-center">
                    <div class="font-serif text-4xl sm:text-5xl font-extrabold text-gold mb-3 count-up" data-target="5000">0</div>
                    <div class="text-white/60 text-xs sm:text-sm uppercase tracking-widest font-semibold">Happy Customers</div>
                </div>
                <!-- Stat 2 -->
                <div class="text-center">
                    <div class="font-serif text-4xl sm:text-5xl font-extrabold text-gold mb-3 count-up" data-target="50">0</div>
                    <div class="text-white/60 text-xs sm:text-sm uppercase tracking-widest font-semibold">Coffee Varieties</div>
                </div>
                <!-- Stat 3 -->
                <div class="text-center">
                    <div class="font-serif text-4xl sm:text-5xl font-extrabold text-gold mb-3 count-up" data-target="15">0</div>
                    <div class="text-white/60 text-xs sm:text-sm uppercase tracking-widest font-semibold">Expert Baristas</div>
                </div>
                <!-- Stat 4 -->
                <div class="text-center">
                    <div class="font-serif text-4xl sm:text-5xl font-extrabold text-gold mb-3 count-up" data-target="10">0</div>
                    <div class="text-white/60 text-xs sm:text-sm uppercase tracking-widest font-semibold">Years Experience</div>
                </div>
            </div>
        </div>
    </section>

    <!-- Gallery Section -->
    <section id="gallery" class="py-24 px-4 bg-[#1C0D0B] border-t border-white/5 scroll-reveal">
        <div class="max-w-7xl mx-auto text-center">
            <div class="text-gold text-sm font-semibold uppercase tracking-widest mb-3">Snapshots Of Brew Haven</div>
            <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-16">
                Our Gallery
            </h2>

            <!-- Gallery Grid -->
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <!-- Gallery 1 -->
                <div class="gallery-item relative rounded-2xl overflow-hidden aspect-[4/3] group border border-white/10 shadow-lg cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=800&auto=format&fit=crop" alt="Pouring Coffee Art" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-darkBrown via-darkBrown/10 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <h4 class="font-serif font-bold text-xl text-white">Pouring Coffee Art</h4>
                        <p class="text-gold text-xs uppercase tracking-wider mt-1">Barista Craft</p>
                    </div>
                </div>
                <!-- Gallery 2 -->
                <div class="gallery-item relative rounded-2xl overflow-hidden aspect-[4/3] group border border-white/10 shadow-lg cursor-pointer">
                    <img src="barista_brewing.jpg" alt="Expert Barista At Work" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-darkBrown via-darkBrown/10 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <h4 class="font-serif font-bold text-xl text-white">Expert Barista At Work</h4>
                        <p class="text-gold text-xs uppercase tracking-wider mt-1">Precision Pour</p>
                    </div>
                </div>
                <!-- Gallery 3 -->
                <div class="gallery-item relative rounded-2xl overflow-hidden aspect-[4/3] group border border-white/10 shadow-lg cursor-pointer">
                    <img src="cafe_interior.jpg" alt="Our Warm Haven Interior" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-darkBrown via-darkBrown/10 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <h4 class="font-serif font-bold text-xl text-white">Our Warm Haven Interior</h4>
                        <p class="text-gold text-xs uppercase tracking-wider mt-1">Aesthetic Workspace</p>
                    </div>
                </div>
                <!-- Gallery 4 -->
                <div class="gallery-item relative rounded-2xl overflow-hidden aspect-[4/3] group border border-white/10 shadow-lg cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1447933601403-0c6688de566e?q=80&w=800&auto=format&fit=crop" alt="Selected Arabica Beans" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-darkBrown via-darkBrown/10 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <h4 class="font-serif font-bold text-xl text-white">Selected Arabica Beans</h4>
                        <p class="text-gold text-xs uppercase tracking-wider mt-1">Single Origin Roast</p>
                    </div>
                </div>
                <!-- Gallery 5 -->
                <div class="gallery-item relative rounded-2xl overflow-hidden aspect-[4/3] group border border-white/10 shadow-lg cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=800&auto=format&fit=crop" alt="Artisanal Belgian Desserts" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-darkBrown via-darkBrown/10 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <h4 class="font-serif font-bold text-xl text-white">Artisanal Belgian Desserts</h4>
                        <p class="text-gold text-xs uppercase tracking-wider mt-1">Daily Baked Goodies</p>
                    </div>
                </div>
                <!-- Gallery 6 -->
                <div class="gallery-item relative rounded-2xl overflow-hidden aspect-[4/3] group border border-white/10 shadow-lg cursor-pointer">
                    <img src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=800&auto=format&fit=crop" alt="Customers Enjoying the Brew" class="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110">
                    <div class="absolute inset-0 bg-gradient-to-t from-darkBrown via-darkBrown/10 to-transparent opacity-0 group-hover:opacity-90 transition-opacity duration-300 flex flex-col justify-end p-6">
                        <h4 class="font-serif font-bold text-xl text-white">Customers Enjoying the Brew</h4>
                        <p class="text-gold text-xs uppercase tracking-wider mt-1">Shared Connections</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Customer Testimonials Section -->
    <section id="testimonials" class="py-24 px-4 bg-[#251614]/50 border-t border-white/5 scroll-reveal">
        <div class="max-w-7xl mx-auto text-center">
            <div class="text-gold text-sm font-semibold uppercase tracking-widest mb-3">Words Of Appreciation</div>
            <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-16">
                Customer Testimonials
            </h2>

            <div class="grid md:grid-cols-3 gap-8">
                <!-- Card 1 -->
                <div class="bg-[#1C0D0B] border border-white/5 hover:border-gold/20 rounded-2xl p-8 shadow-lg flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1">
                    <p class="text-cream/90 italic leading-relaxed text-sm md:text-base text-left mb-6">
                        "Absolutely the best coffee I have ever tasted! The Flat White is pulling perfect notes, and the acoustic design makes it my favourite workspace."
                    </p>
                    <div class="flex items-center gap-4 text-left border-t border-white/5 pt-6 w-full">
                        <img src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=300&auto=format&fit=crop" alt="Aishwarya Sen" class="w-12 h-12 rounded-full object-cover border border-gold/30">
                        <div>
                            <div class="flex text-gold text-xs mb-1">★★★★★</div>
                            <h4 class="font-serif font-bold text-white text-base">Aishwarya Sen</h4>
                            <p class="text-white/50 text-xs uppercase tracking-wider">Software Architect</p>
                        </div>
                    </div>
                </div>
                <!-- Card 2 -->
                <div class="bg-[#1C0D0B] border border-white/5 hover:border-gold/20 rounded-2xl p-8 shadow-lg flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1">
                    <p class="text-cream/90 italic leading-relaxed text-sm md:text-base text-left mb-6">
                        "The visual design of Brew Haven is mirrored in their cup craft. The Signature Caramel Latte is not just a drink; it is photographic art that tastes heavenly."
                    </p>
                    <div class="flex items-center gap-4 text-left border-t border-white/5 pt-6 w-full">
                        <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=300&auto=format&fit=crop" alt="Rohan Malhotra" class="w-12 h-12 rounded-full object-cover border border-gold/30">
                        <div>
                            <div class="flex text-gold text-xs mb-1">★★★★★</div>
                            <h4 class="font-serif font-bold text-white text-base">Rohan Malhotra</h4>
                            <p class="text-white/50 text-xs uppercase tracking-wider">Food Photographer</p>
                        </div>
                    </div>
                </div>
                <!-- Card 3 -->
                <div class="bg-[#1C0D0B] border border-white/5 hover:border-gold/20 rounded-2xl p-8 shadow-lg flex flex-col justify-between transition-all duration-300 group hover:-translate-y-1">
                    <p class="text-cream/90 italic leading-relaxed text-sm md:text-base text-left mb-6">
                        "Brew Haven is my absolute happy place. Cozy ambient lighting, extremely friendly baristas, and a student discount that makes premium beans accessible."
                    </p>
                    <div class="flex items-center gap-4 text-left border-t border-white/5 pt-6 w-full">
                        <img src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=300&auto=format&fit=crop" alt="Sneha Fernandez" class="w-12 h-12 rounded-full object-cover border border-gold/30">
                        <div>
                            <div class="flex text-gold text-xs mb-1">★★★★★</div>
                            <h4 class="font-serif font-bold text-white text-base">Sneha Fernandez</h4>
                            <p class="text-white/50 text-xs uppercase tracking-wider">Student & Writer</p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Reservation Section -->
    <section id="reservation" class="py-24 px-4 bg-[#1C0D0B] border-t border-white/5 scroll-reveal">
        <div class="max-w-4xl mx-auto">
            <div class="bg-gradient-to-b from-[#251614] to-[#1E110F] border border-white/10 rounded-3xl p-8 md:p-12 shadow-2xl">
                <div class="text-center mb-10">
                    <div class="text-gold text-sm font-semibold uppercase tracking-widest mb-3">Seamless Booking</div>
                    <h2 class="font-serif text-3xl sm:text-4xl font-bold text-white mb-4">Reserve a Table</h2>
                    <p class="text-cream/80 text-sm max-w-lg mx-auto">
                        Avoid lines. Book your perfect working corner or family booth. We will hold your seating for up to 15 minutes.
                    </p>
                </div>

                <!-- Form -->
                <form id="reservation-form" class="space-y-6">
                    <div class="grid sm:grid-cols-2 gap-6">
                        <!-- Name -->
                        <div class="flex flex-col gap-2">
                            <label class="text-xs uppercase tracking-wider text-white/70 font-semibold" for="res-name">Your Full Name *</label>
                            <input id="res-name" type="text" placeholder="e.g. John Doe" required class="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition">
                        </div>
                        <!-- Phone Number -->
                        <div class="flex flex-col gap-2">
                            <label class="text-xs uppercase tracking-wider text-white/70 font-semibold" for="res-phone">Phone Number *</label>
                            <input id="res-phone" type="tel" placeholder="e.g. +91 98765 43210" required class="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition">
                        </div>
                    </div>

                    <div class="grid sm:grid-cols-2 gap-6">
                        <!-- Email -->
                        <div class="flex flex-col gap-2">
                            <label class="text-xs uppercase tracking-wider text-white/70 font-semibold" for="res-email">Email Address *</label>
                            <input id="res-email" type="email" placeholder="e.g. name@domain.com" required class="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition">
                        </div>
                        <!-- Guests Count -->
                        <div class="flex flex-col gap-2">
                            <label class="text-xs uppercase tracking-wider text-white/70 font-semibold" for="res-guests">Number of Guests *</label>
                            <select id="res-guests" required class="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white/80 focus:outline-none focus:border-gold transition">
                                <option value="1">1 Guest (Single Desk)</option>
                                <option value="2">2 Guests (Classic Table)</option>
                                <option value="3">3 Guests</option>
                                <option value="4" selected>4 Guests (Family Booth)</option>
                                <option value="5">5 Guests</option>
                                <option value="6">6+ Guests (Meeting Setup)</option>
                            </select>
                        </div>
                    </div>

                    <div class="grid sm:grid-cols-2 gap-6">
                        <!-- Date -->
                        <div class="flex flex-col gap-2">
                            <label class="text-xs uppercase tracking-wider text-white/70 font-semibold" for="res-date">Booking Date *</label>
                            <input id="res-date" type="date" required class="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition">
                        </div>
                        <!-- Time -->
                        <div class="flex flex-col gap-2">
                            <label class="text-xs uppercase tracking-wider text-white/70 font-semibold" for="res-time">Booking Time *</label>
                            <input id="res-time" type="time" required class="bg-[#1C0D0B] border border-white/10 rounded-xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-gold transition">
                        </div>
                    </div>

                    <button type="submit" class="w-full bg-gold hover:bg-gold/95 text-darkBrown font-bold tracking-wider uppercase text-sm py-4 rounded-xl transition duration-300 transform hover:-translate-y-0.5 shadow-lg shadow-gold/10">
                        Reserve Table Now
                    </button>
                </form>

                <!-- Feedback Success Panel (Hidden) -->
                <div id="res-success" class="hidden text-center py-10">
                    <span class="text-6xl block mb-6">🎉</span>
                    <h3 class="font-serif text-2xl text-gold font-bold mb-3">Reservation Placed Successfully!</h3>
                    <p class="text-white/80 text-sm leading-relaxed max-w-md mx-auto mb-6">
                        A verification code has been dispatched to your email. We look forward to serving you the perfect cup!
                    </p>
                    <button onclick="resetReservationForm()" class="bg-[#1C0D0B] border border-white/10 text-white hover:text-gold text-xs uppercase tracking-wider py-2.5 px-6 rounded-lg transition">
                        Make Another Booking
                    </button>
                </div>
            </div>
        </div>
    </section>

    <!-- Contact Section -->
    <section id="contact" class="py-24 px-4 bg-[#251614]/50 border-t border-white/5 scroll-reveal">
        <div class="max-w-7xl mx-auto">
            <div class="grid lg:grid-cols-12 gap-12 items-stretch">
                <!-- Text Details Side (7 columns) -->
                <div class="lg:col-span-7 flex flex-col justify-between">
                    <div>
                        <div class="text-gold text-sm font-semibold uppercase tracking-widest mb-3">Reach Us Out</div>
                        <h2 class="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-10">
                            Our Contact Details
                        </h2>

                        <div class="grid sm:grid-cols-2 gap-8 mb-10">
                            <!-- Address -->
                            <div class="flex gap-4">
                                <span class="text-2xl text-gold">📍</span>
                                <div>
                                    <h4 class="font-serif font-bold text-white text-lg mb-1">Our Location</h4>
                                    <p class="text-white/70 text-sm leading-relaxed">
                                        12, Coffee Boulevard, Sector 4,<br>Connaught Place, New Delhi, 110001
                                    </p>
                                </div>
                            </div>
                            <!-- Phone -->
                            <div class="flex gap-4">
                                <span class="text-2xl text-gold">📞</span>
                                <div>
                                    <h4 class="font-serif font-bold text-white text-lg mb-1">Phone Number</h4>
                                    <p class="text-white/70 text-sm leading-relaxed">
                                        +91 98765 43210<br>
                                        +91 11 2345 6789
                                    </p>
                                </div>
                            </div>
                            <!-- Email -->
                            <div class="flex gap-4">
                                <span class="text-2xl text-gold">✉️</span>
                                <div>
                                    <h4 class="font-serif font-bold text-white text-lg mb-1">Email Address</h4>
                                    <p class="text-white/70 text-sm leading-relaxed">
                                        hello@brewhavencafe.com<br>
                                        bookings@brewhavencafe.com
                                    </p>
                                </div>
                            </div>
                            <!-- Opening Hours -->
                            <div class="flex gap-4">
                                <span class="text-2xl text-gold">⏰</span>
                                <div>
                                    <h4 class="font-serif font-bold text-white text-lg mb-1">Opening Hours</h4>
                                    <p class="text-white/70 text-sm leading-relaxed">
                                        Monday – Sunday<br>
                                        <span class="text-gold font-semibold">8:00 AM – 10:00 PM</span>
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Social Icons -->
                    <div class="border-t border-white/5 pt-8">
                        <h5 class="text-xs uppercase tracking-wider text-white/50 font-bold mb-4">Follow Our Coffee Story</h5>
                        <div class="flex gap-4">
                            <a href="#" class="w-10 h-10 bg-[#1C0D0B] border border-white/10 rounded-full flex items-center justify-center text-white hover:text-gold hover:border-gold transition duration-300">FB</a>
                            <a href="#" class="w-10 h-10 bg-[#1C0D0B] border border-white/10 rounded-full flex items-center justify-center text-white hover:text-gold hover:border-gold transition duration-300">IG</a>
                            <a href="#" class="w-10 h-10 bg-[#1C0D0B] border border-white/10 rounded-full flex items-center justify-center text-white hover:text-gold hover:border-gold transition duration-300">TW</a>
                            <a href="#" class="w-10 h-10 bg-[#1C0D0B] border border-white/10 rounded-full flex items-center justify-center text-white hover:text-gold hover:border-gold transition duration-300">YT</a>
                        </div>
                    </div>
                </div>

                <!-- Google Maps (5 columns) -->
                <div class="lg:col-span-5 h-[350px] lg:h-auto rounded-3xl overflow-hidden border border-white/10 shadow-xl group relative">
                    <!-- Glassy Overlay for Map Style -->
                    <div class="absolute inset-0 bg-[#3E2723]/10 mix-blend-color pointer-events-none"></div>
                    <iframe 
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.138473335529!2d77.2183216!3d28.6323861!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd37e6000001%3A0x6e2cbbf8d1ebc96d!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi%20110001!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin" 
                        class="w-full h-full border-0 grayscale opacity-80" 
                        allowfullscreen="" 
                        loading="lazy" 
                        referrerpolicy="no-referrer-when-downgrade">
                    </iframe>
                </div>
            </div>
        </div>
    </section>

    <!-- Call To Action -->
    <section class="py-24 px-4 bg-[#1C0D0B] relative overflow-hidden text-center border-t border-white/5 scroll-reveal">
        <div class="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(111,78,55,0.15),transparent)]"></div>
        <div class="max-w-4xl mx-auto relative z-10">
            <h2 class="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white mb-6">
                Start Your Coffee Journey Today
            </h2>
            <p class="text-cream/80 text-base sm:text-lg mb-10 max-w-xl mx-auto">
                "Visit Brew Haven Café and enjoy freshly brewed happiness in every cup."
            </p>
            <a href="#reservation" class="inline-block bg-gold hover:bg-gold/90 text-darkBrown font-bold tracking-wide px-8 py-4 rounded-full transition-all duration-300 shadow-xl shadow-gold/20 transform hover:-translate-y-1">
                Visit Us Today
            </a>
        </div>
    </section>

    <!-- Footer -->
    <footer class="bg-[#110605] border-t border-white/5 pt-16 pb-8 px-4">
        <div class="max-w-7xl mx-auto">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
                <!-- Col 1: About -->
                <div>
                    <a href="#home" class="flex items-center gap-2 font-serif text-2xl font-bold tracking-tight text-white mb-6">
                        <span>☕</span> Brew Haven
                    </a>
                    <p class="text-white/60 text-sm leading-relaxed mb-6">
                        Creating exceptional sensory experiences using artisanal roasting methods and sustainable bean farms.
                    </p>
                    <div class="flex gap-3">
                        <!-- Tiny footer icons -->
                        <span class="text-white/40 hover:text-gold cursor-pointer transition">FB</span>
                        <span class="text-white/40 hover:text-gold cursor-pointer transition">IG</span>
                        <span class="text-white/40 hover:text-gold cursor-pointer transition">TW</span>
                        <span class="text-white/40 hover:text-gold cursor-pointer transition">YT</span>
                    </div>
                </div>

                <!-- Col 2: Quick Links -->
                <div>
                    <h4 class="font-serif font-bold text-lg text-white mb-6">Quick Links</h4>
                    <ul class="space-y-3 text-sm text-white/70">
                        <li><a href="#home" class="hover:text-gold transition duration-300">Home</a></li>
                        <li><a href="#about" class="hover:text-gold transition duration-300">About Our Shop</a></li>
                        <li><a href="#why-choose" class="hover:text-gold transition duration-300">Why Choose Us</a></li>
                        <li><a href="#gallery" class="hover:text-gold transition duration-300">Aesthetic Gallery</a></li>
                        <li><a href="#testimonials" class="hover:text-gold transition duration-300">Customer Reviews</a></li>
                    </ul>
                </div>

                <!-- Col 3: Menu Links -->
                <div>
                    <h4 class="font-serif font-bold text-lg text-white mb-6">Our Menu</h4>
                    <ul class="space-y-3 text-sm text-white/70">
                        <li><a href="#menu" class="hover:text-gold transition duration-300">Rich Espressos</a></li>
                        <li><a href="#menu" class="hover:text-gold transition duration-300">Velvety Lattes</a></li>
                        <li><a href="#menu" class="hover:text-gold transition duration-300">Cold Brews</a></li>
                        <li><a href="#menu" class="hover:text-gold transition duration-300">Baked Desserts</a></li>
                        <li><a href="#reservation" class="hover:text-gold transition duration-300">Table Bookings</a></li>
                    </ul>
                </div>

                <!-- Col 4: Newsletter -->
                <div>
                    <h4 class="font-serif font-bold text-lg text-white mb-6">Newsletter</h4>
                    <p class="text-white/60 text-sm leading-relaxed mb-4">
                        Subscribe to get updates on secret menus, discount vouchers, and fresh bean batches.
                    </p>
                    <form id="newsletter-form" class="flex flex-col gap-2">
                        <input id="news-email" type="email" placeholder="Enter your email" required class="bg-[#1C0D0B] border border-white/10 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-gold transition w-full">
                        <button type="submit" class="bg-gold hover:bg-gold/95 text-darkBrown font-bold text-xs uppercase tracking-wider py-3 rounded-lg transition w-full">
                            Subscribe Now
                        </button>
                    </form>
                    <p id="news-success" class="hidden text-gold text-xs mt-2 animate-pulse">✓ Subscribed successfully! Thank you.</p>
                </div>
            </div>

            <!-- Copyright Block -->
            <div class="border-t border-white/5 pt-8 text-center text-white/40 text-xs sm:text-sm flex flex-col sm:flex-row justify-between items-center gap-4">
                <p>© 2026 Brew Haven Café. All Rights Reserved.</p>
                <p>Designed for CodSoft Web Development Internship — Level 1 Task 2</p>
            </div>
        </div>
    </footer>

    <!-- Back to Top Button -->
    <button id="back-to-top" class="fixed bottom-6 right-6 z-30 w-12 h-12 bg-gold text-darkBrown rounded-full flex items-center justify-center shadow-lg transition-all duration-300 opacity-0 scale-70 pointer-events-none cursor-pointer hover:bg-gold/90 hover:-translate-y-1">
        ↑
    </button>

    <!-- Custom Script -->
    <script src="script.js"></script>
</body>
</html>`;

export const VANILLA_CSS = `/* Custom Variable Definitions & Scrollbar configurations */
html {
    scroll-behavior: smooth;
}

/* Custom Webkit scrollbar for premium feel */
::-webkit-scrollbar {
    width: 8px;
}
::-webkit-scrollbar-track {
    background: #1C0D0B;
}
::-webkit-scrollbar-thumb {
    background: #6F4E37;
    border-radius: 4px;
}
::-webkit-scrollbar-thumb:hover {
    background: #D4AF37;
}

/* Scroll reveal initial state class */
.scroll-reveal {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity 0.8s ease-out, transform 0.8s ease-out;
}

/* Active visible state of scroll reveal */
.scroll-reveal.reveal-active {
    opacity: 1;
    transform: translateY(0);
}

/* Custom Steam Keyframes for Hero Steam */
@keyframes steam {
  0% {
    transform: translateY(0) scaleX(1);
    opacity: 0;
  }
  15% {
    opacity: 0.5;
  }
  50% {
    transform: translateY(-30px) scaleX(1.3) skewX(-5deg);
    opacity: 0.3;
  }
  100% {
    transform: translateY(-60px) scaleX(1.6) skewX(5deg);
    opacity: 0;
  }
}

.steam-particle {
  display: inline-block;
  animation: steam 4s ease-in-out infinite;
}

/* Glassmorphism utility */
.glass-panel {
    background: rgba(37, 22, 20, 0.4);
    backdrop-filter: blur(12px);
    -webkit-backdrop-filter: blur(12px);
    border: 1px border rgba(255, 255, 255, 0.05);
}

/* Sticky Navbar Styles */
#navbar.scrolled {
    padding-top: 1rem;
    padding-bottom: 1rem;
}
#navbar.scrolled > div {
    background: rgba(28, 13, 11, 0.9);
    border-color: rgba(212, 175, 55, 0.15);
    box-shadow: 0 10px 30px -10px rgba(0,0,0,0.5);
}
`;

export const VANILLA_JS = `// wait for full load to trigger preloader fade-out
window.addEventListener('DOMContentLoaded', () => {
    const preloader = document.getElementById('preloader');
    setTimeout(() => {
        preloader.classList.add('opacity-0');
        preloader.classList.add('pointer-events-none');
    }, 1000);
});

// Mobile Drawer Menu toggle
const menuBtn = document.getElementById('menu-btn');
const mobileMenu = document.getElementById('mobile-menu');

menuBtn.addEventListener('click', () => {
    mobileMenu.classList.toggle('hidden');
});

// Close mobile menu when links are clicked
const mobileLinks = document.querySelectorAll('.mobile-nav-link');
mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
        mobileMenu.classList.add('hidden');
    });
});

// Sticky navigation scroll state
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

// Back to Top button controls
const backToTopBtn = document.getElementById('back-to-top');
window.addEventListener('scroll', () => {
    if (window.scrollY > 400) {
        backToTopBtn.classList.remove('opacity-0', 'scale-70', 'pointer-events-none');
    } else {
        backToTopBtn.classList.add('opacity-0', 'scale-70', 'pointer-events-none');
    }
});

backToTopBtn.addEventListener('click', () => {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
});

// Active link highlighting on scroll
const sections = document.querySelectorAll('section');
const navLinks = document.querySelectorAll('.nav-link');

window.addEventListener('scroll', () => {
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (pageYOffset >= (sectionTop - 150)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('text-gold');
        link.classList.add('text-white/80');
        if (link.getAttribute('href') === \`#\${current}\`) {
            link.classList.remove('text-white/80');
            link.classList.add('text-gold');
        }
    });
});

// Menu item category filtering
const btnAll = document.getElementById('btn-filter-all');
const btnCoffee = document.getElementById('btn-filter-coffee');
const btnCold = document.getElementById('btn-filter-cold');
const btnDesserts = document.getElementById('btn-filter-desserts');
const menuCards = document.querySelectorAll('.menu-card');
const filterButtons = [btnAll, btnCoffee, btnCold, btnDesserts];

function applyFilter(category, activeBtn) {
    // Reset active button styling
    filterButtons.forEach(btn => {
        btn.classList.remove('bg-gold', 'text-darkBrown');
        btn.classList.add('border', 'border-white/10', 'text-white', 'hover:border-gold', 'hover:text-gold');
    });

    // Style active button
    activeBtn.classList.remove('border', 'border-white/10', 'text-white', 'hover:border-gold', 'hover:text-gold');
    activeBtn.classList.add('bg-gold', 'text-darkBrown');

    // Show/Hide menu cards
    menuCards.forEach(card => {
        if (category === 'all' || card.getAttribute('data-category') === category) {
            card.classList.remove('hidden');
        } else {
            card.classList.add('hidden');
        }
    });
}

btnAll.addEventListener('click', () => applyFilter('all', btnAll));
btnCoffee.addEventListener('click', () => applyFilter('coffee', btnCoffee));
btnCold.addEventListener('click', () => applyFilter('cold', btnCold));
btnDesserts.addEventListener('click', () => applyFilter('desserts', btnDesserts));

// Order alert trigger
function orderItem(itemName) {
    alert(\`🛒 "\${itemName}" added to your tray! Prepare to experience handcrafted happiness at Brew Haven Café.\`);
}

// Stats Counter animation
const countUps = document.querySelectorAll('.count-up');
let countersTriggered = false;

function triggerCounters() {
    countUps.forEach(counter => {
        const target = +counter.getAttribute('data-target');
        let count = 0;
        const speed = target / 50; // controls count duration
        
        const updateCount = () => {
            if (count < target) {
                count += Math.ceil(speed);
                if (count > target) count = target;
                counter.innerText = count;
                setTimeout(updateCount, 30);
            } else {
                counter.innerText = target + '+';
            }
        };
        updateCount();
    });
}

// Scroll reveal animations
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('reveal-active');
            
            // Trigger stats counters only when stats section is visible
            if (entry.target.querySelector('.count-up') && !countersTriggered) {
                triggerCounters();
                countersTriggered = true;
            }
        }
    });
}, {
    threshold: 0.15
});

document.querySelectorAll('.scroll-reveal').forEach(el => observer.observe(el));

// Form validation and Reservation simulation
const reservationForm = document.getElementById('reservation-form');
const resSuccess = document.getElementById('res-success');

reservationForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    // Simple basic check
    const name = document.getElementById('res-name').value.trim();
    const phone = document.getElementById('res-phone').value.trim();
    const email = document.getElementById('res-email').value.trim();
    
    if (name && phone && email) {
        // Show success layout
        reservationForm.classList.add('hidden');
        resSuccess.classList.remove('hidden');
    }
});

function resetReservationForm() {
    reservationForm.reset();
    resSuccess.classList.add('hidden');
    reservationForm.classList.remove('hidden');
}

// Newsletter subscription simulation
const newsletterForm = document.getElementById('newsletter-form');
const newsSuccess = document.getElementById('news-success');

newsletterForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const emailInput = document.getElementById('news-email');
    if (emailInput.value.trim()) {
        newsSuccess.classList.remove('hidden');
        emailInput.value = '';
        setTimeout(() => {
            newsSuccess.classList.add('hidden');
        }, 5000);
    }
});
`;
