import { useState, useEffect } from "react";
import { Link, Switch, Route, Router as WouterRouter } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Phone, MapPin, Mail, ChevronDown, MessageCircle } from "lucide-react";

import heroBgPath from "@assets/hero-bg.webp";

const Logo = ({ className = "", inverted = false }: { className?: string; inverted?: boolean }) => (
  <svg viewBox="0 0 120 60" xmlns="http://www.w3.org/2000/svg" className={className} aria-label="_creative_photography0_">
    <circle cx="30" cy="30" r="18" fill="none" stroke={inverted ? "#ffffff" : "#C9A96E"} strokeWidth="2" />
    <circle cx="30" cy="30" r="10" fill="none" stroke={inverted ? "#ffffff" : "#C9A96E"} strokeWidth="1.5" />
    <circle cx="30" cy="30" r="4" fill={inverted ? "#ffffff" : "#C9A96E"} />
    <path d="M22 22 L16 16" stroke={inverted ? "#ffffff" : "#C9A96E"} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M38 22 L44 16" stroke={inverted ? "#ffffff" : "#C9A96E"} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M22 38 L16 44" stroke={inverted ? "#ffffff" : "#C9A96E"} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M38 38 L44 44" stroke={inverted ? "#ffffff" : "#C9A96E"} strokeWidth="1.5" strokeLinecap="round" />
    <text x="56" y="26" fontFamily="'Playfair Display', serif" fontSize="9" fontStyle="italic" fill={inverted ? "#ffffff" : "#3D3028"} fontWeight="600">creative</text>
    <text x="56" y="38" fontFamily="'Playfair Display', serif" fontSize="7" fill={inverted ? "#C9A96E" : "#C9A96E"} letterSpacing="1">PHOTOGRAPHY</text>
    <line x1="56" y1="42" x2="115" y2="42" stroke={inverted ? "#ffffff80" : "#C9A96E80"} strokeWidth="0.5" />
    <text x="56" y="50" fontFamily="'Jost', sans-serif" fontSize="6" fill={inverted ? "#ffffff80" : "#7A665480"} letterSpacing="2">GUWAHATI</text>
  </svg>
);

const queryClient = new QueryClient();

const FadeIn = ({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.7, delay, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);

function Home() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="min-h-screen w-full bg-background text-foreground overflow-x-hidden font-sans">
      {/* 1. Navigation Bar */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-sm py-2" : "bg-white/95 backdrop-blur-sm py-4"
        }`}
      >
        <div className="container mx-auto px-4 lg:px-8 flex items-center justify-between">
          <Link href="/">
            <Logo className="h-10 w-auto" />
          </Link>

          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium tracking-wide">
            <Link href="/" className="hover:text-primary transition-colors">HOME</Link>
            <div className="group relative cursor-pointer py-2">
              <span className="flex items-center gap-1 hover:text-primary transition-colors">PRE-WEDDING <ChevronDown size={14} /></span>
            </div>
            <div className="group relative cursor-pointer py-2">
              <span className="flex items-center gap-1 hover:text-primary transition-colors">WEDDING <ChevronDown size={14} /></span>
            </div>
            <div className="group relative cursor-pointer py-2">
              <span className="flex items-center gap-1 hover:text-primary transition-colors">MATERNITY <ChevronDown size={14} /></span>
            </div>
            <Link href="/" className="hover:text-primary transition-colors">BABY SHOOT</Link>
            <div className="group relative cursor-pointer py-2">
              <span className="flex items-center gap-1 hover:text-primary transition-colors">CITIES <ChevronDown size={14} /></span>
            </div>
            <Link href="/" className="hover:text-primary transition-colors">BLOG</Link>
            <Link href="/" className="hover:text-primary transition-colors">FAQ</Link>
            <Link href="/" className="hover:text-primary transition-colors">CONTACT</Link>
          </nav>

          <Button className="hidden md:flex bg-primary hover:bg-primary/90 text-white rounded-none px-6">
            +91 70023 34489
          </Button>
        </div>
      </header>

      {/* 2. Hero Section */}
      <section className="relative w-full h-[60vh] lg:h-[75vh] flex items-center justify-center mt-[72px]">
        <div className="absolute inset-0 z-0">
          <img
            src={heroBgPath}
            alt="Guwahati Wedding Photography"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 text-center max-w-4xl pt-12">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-primary text-xs md:text-sm font-semibold tracking-[0.2em] uppercase mb-4"
          >
            Photography Services · Guwahati
          </motion.p>
          
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-4xl md:text-6xl lg:text-7xl font-serif text-white mb-6 leading-tight"
          >
            Photoshoot in <br />
            <span className="text-primary italic">Guwahati</span>
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-white/90 text-base md:text-lg mb-10 max-w-2xl mx-auto leading-relaxed"
          >
            _creative_photography0_ — Shivshankar Roy | Photographer | Guwahati. "Capturing The Story Of Your Life, One Chapter At a Time." Professional photography & cinematography team serving Guwahati and all of Assam.
          </motion.p>
          
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-none px-8 py-6 text-sm font-semibold tracking-wider">
              BOOK NOW
            </Button>
            <Button variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-black rounded-none px-8 py-6 text-sm font-semibold tracking-wider bg-transparent">
              +91 70023 34489
            </Button>
          </motion.div>
        </div>
      </section>

      {/* 3. Service Cards Row */}
      <section className="py-16 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <FadeIn delay={0.1}>
              <div className="relative h-64 group cursor-pointer overflow-hidden">
                <img src="/images/photo2.jpg" alt="Wedding Photography" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-end p-6">
                  <h3 className="text-white font-serif text-xl">The Best Wedding Photographers in Guwahati</h3>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="relative h-64 group cursor-pointer overflow-hidden">
                <img src="/images/photo5.jpg" alt="Engagement Photography" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-end p-6">
                  <h3 className="text-white font-serif text-xl">Engagement Photographers in Guwahati</h3>
                </div>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="relative h-64 group cursor-pointer overflow-hidden">
                <img src="/images/photo1.jpg" alt="Pre-wedding Shoot" className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-end p-6">
                  <h3 className="text-white font-serif text-xl">Pre-wedding Shoot Guwahati</h3>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 4. Section: "The Best Wedding Photographers in Guwahati" */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-4xl">
          <FadeIn>
            <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">Our Services</span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-8">
              The Best Wedding Photographers <span className="italic text-primary">in Guwahati</span>
            </h2>
            <p className="text-muted-foreground text-lg leading-relaxed mb-12">
              Guwahati, the gateway city of Northeast India, has a rich tradition of vibrant weddings and celebrations. _creative_photography0_ by Shivshankar Roy brings you world-class photography and cinematography — capturing your most precious moments with heart, skill, and artistry.
            </p>
          </FadeIn>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FadeIn delay={0.1}>
              <img src="/images/photo3.jpg" alt="Guwahati Wedding 1" className="w-full h-80 object-cover" />
            </FadeIn>
            <FadeIn delay={0.2}>
              <img src="/images/photo4.jpg" alt="Guwahati Wedding 2" className="w-full h-80 object-cover" />
            </FadeIn>
            <FadeIn delay={0.3}>
              <img src="/images/photo6.jpg" alt="Guwahati Wedding 3" className="w-full h-80 object-cover" />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 5. Services Section */}
      <section className="py-20 bg-muted">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn>
              <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">Our Services</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground">
                Our <span className="italic text-primary">Services</span>
              </h2>
            </FadeIn>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-6xl mx-auto mb-16">
            <FadeIn delay={0.1}>
              <div className="text-center">
                <h3 className="text-xl font-serif font-semibold mb-4 text-foreground">1. Full-Day Wedding Photography</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Our comprehensive wedding photography service aims to capture every significant moment of this once-in-a-lifetime event, from the bride's grand entrance to the final farewell. Our professional photographers in Guwahati are adept at capturing genuine emotions and candid moments, contributing to the uniqueness of the albums.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="text-center">
                <h3 className="text-xl font-serif font-semibold mb-4 text-foreground">2. Candid & Traditional Photography</h3>
                <p className="text-muted-foreground leading-relaxed">
                  However, we do offer candid and traditional photography based on every couple's needs. Wedding candid photography captures spontaneous emotions through natural and heartfelt mixed photos, while traditional photography captures posed portraits, group shots, and essential rituals.
                </p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="text-center">
                <h3 className="text-xl font-serif font-semibold mb-4 text-foreground">3. Wedding Films & Cinematic Video</h3>
                <p className="text-muted-foreground leading-relaxed">
                  A wedding film is not just a video but a visual story that brings emotions, laughter, and joy to your special day. We exclusively make cinematic wedding films that serve up slow-motion shots, drone aerial fly, and creative storytelling.
                </p>
              </div>
            </FadeIn>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-2">
            {(["/images/photo1.jpg", "/images/photo2.jpg", "/images/photo3.jpg", "/images/photo4.jpg", "/images/photo5.jpg"] as string[]).map((src, i) => (
              <FadeIn key={i} delay={i * 0.1}>
                <img src={src} alt={`Wedding Service ${i + 1}`} className="w-full h-48 object-cover" />
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CTA Banner */}
      <section className="py-24 bg-foreground text-white">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <FadeIn>
            <h2 className="text-2xl md:text-4xl font-serif leading-tight mb-8">
              Contact us today to book the best wedding photographers in Guwahati for your <span className="italic text-primary">dream wedding!</span>
            </h2>
            <Button className="bg-primary hover:bg-primary/90 text-white rounded-none px-8 py-6 text-sm font-semibold tracking-widest">
              BOOK A FREE CONSULTATION CALL
            </Button>
          </FadeIn>
        </div>
      </section>

      {/* 7. Style & Approach & 8. Why Guwahati */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <div>
              <FadeIn>
                <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">Our Style & Approach</span>
                <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-8">
                  Authentic & <span className="italic text-primary">Modern</span>
                </h2>
                
                <div className="mb-8">
                  <h3 className="text-xl font-serif font-semibold mb-3">Authentic & Emotionally Rich</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We have a natural, heartfelt, and emotionally rich photography style. We concentrate on capturing a couple's tears of joy and laughter with friends, as well as the disappearing glances between the couple.
                  </p>
                </div>
                
                <div>
                  <h3 className="text-xl font-serif font-semibold mb-3">Modern and Trendy Styles</h3>
                  <p className="text-muted-foreground leading-relaxed">
                    We consistently keep abreast of the latest trends in wedding photography, ranging from edgy, dramatic shots to pure and serene aesthetics. Our team will assist you in selecting your preferred style, whether it's a contemporary editorial or a classic portraiture.
                  </p>
                </div>
              </FadeIn>
            </div>
            
            <div>
              <FadeIn delay={0.2}>
                <span className="text-primary text-sm font-semibold tracking-widest uppercase mb-4 block">Location Benefits</span>
                <h2 className="text-3xl md:text-4xl font-serif text-foreground mb-8">
                  Why <span className="italic text-primary">Guwahati?</span>
                </h2>
                
                <div className="mb-6">
                  <h3 className="text-xl font-serif font-semibold mb-4">Iconic Locations & Venues in Guwahati</h3>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    Guwahati is nestled along the Brahmaputra river with lush hills and rich Assamese culture — a breathtaking backdrop for wedding photography. Among the most sought-after locations we shoot at:
                  </p>
                  
                  <ul className="space-y-3">
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      Brahmaputra Riverfront
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      Umananda Island
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      Kamakhya Temple surroundings
                    </li>
                    <li className="flex items-center gap-3 text-muted-foreground">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary"></div>
                      Fatahil Ganeshpara & Gauhati heritage areas
                    </li>
                  </ul>
                </div>
              </FadeIn>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Portfolio Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-12">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-serif text-primary italic">Portfolio</h2>
              <p className="mt-6 text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                Our portfolio is our pride, reflecting our various works for weddings and celebrations across Guwahati and Assam. Shivshankar Roy and the _creative_photography0_ team have photographed many styles, emotions, and moments — from intimate ceremonies to extravagant Assamese celebrations.
              </p>
            </FadeIn>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            <FadeIn delay={0.1}>
              <img src="/images/photo1.jpg" alt="Portfolio 1" className="w-full h-[300px] object-cover" />
            </FadeIn>
            <FadeIn delay={0.2}>
              <img src="/images/photo2.jpg" alt="Portfolio 2" className="w-full h-[300px] object-cover" />
            </FadeIn>
            <FadeIn delay={0.3}>
              <img src="/images/photo3.jpg" alt="Portfolio 3" className="w-full h-[300px] object-cover" />
            </FadeIn>
            <FadeIn delay={0.4}>
              <img src="/images/photo4.jpg" alt="Portfolio 4" className="w-full h-[300px] object-cover" />
            </FadeIn>
            <FadeIn delay={0.5}>
              <img src="/images/photo5.jpg" alt="Portfolio 5" className="w-full h-[300px] object-cover" />
            </FadeIn>
            <FadeIn delay={0.6}>
              <img src="/images/photo6.jpg" alt="Portfolio 6" className="w-full h-[300px] object-cover" />
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 10. Packages & Pricing */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 lg:px-8 max-w-5xl text-center">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground mb-16">
              Packages & <span className="italic text-primary">Pricing</span>
            </h2>
          </FadeIn>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-16">
            <FadeIn delay={0.1}>
              <div className="p-6 border border-border">
                <h3 className="text-xl font-serif font-semibold mb-4">Flexible Payment Plans</h3>
                <p className="text-muted-foreground">We provide payment plans in instalments for your convenience.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.2}>
              <div className="p-6 border border-border">
                <h3 className="text-xl font-serif font-semibold mb-4">Deposit Requirement</h3>
                <p className="text-muted-foreground">A booking deposit is required to book your wedding date.</p>
              </div>
            </FadeIn>
            <FadeIn delay={0.3}>
              <div className="p-6 border border-border bg-primary/5 border-primary/20">
                <h3 className="text-xl font-serif font-semibold mb-4 text-primary">Custom Packages</h3>
                <p className="text-muted-foreground">Have special requirements? We have customized packages to cater to your specific needs.</p>
              </div>
            </FadeIn>
          </div>
          
          <FadeIn>
            <div className="max-w-2xl mx-auto mb-16">
              <h3 className="text-2xl font-serif mb-4">Location and <span className="italic text-primary">Duration</span></h3>
              <ul className="text-muted-foreground space-y-2 text-left inline-block">
                <li>• Locations can be chosen based on your preferences.</li>
                <li>• Additional charges may apply for outstation or special location shoots.</li>
                <li>• The duration can be extended based on client requirements.</li>
              </ul>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 11. Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="text-center mb-16">
            <FadeIn>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground">
                Client <span className="italic text-primary">Testimonials</span>
              </h2>
            </FadeIn>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <FadeIn delay={0.1}>
              <Card className="rounded-none border-none shadow-md bg-white p-8">
                <CardContent className="p-0 text-center">
                  <div className="text-primary text-2xl mb-4 tracking-[0.2em]">★★★★★</div>
                  <p className="text-lg italic text-muted-foreground mb-6">
                    "We couldn't have asked for a better team of wedding photographers. Every shot tells a story, and we are utterly delighted with the way they captured our special day!"
                  </p>
                  <h4 className="font-serif font-bold text-foreground">- Aditi & Rahul</h4>
                </CardContent>
              </Card>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <Card className="rounded-none border-none shadow-md bg-white p-8">
                <CardContent className="p-0 text-center">
                  <div className="text-primary text-2xl mb-4 tracking-[0.2em]">★★★★★</div>
                  <p className="text-lg italic text-muted-foreground mb-6">
                    "The wedding film's cinematic work left us in tears. Thank you so much for bringing out every moment so beautifully!"
                  </p>
                  <h4 className="font-serif font-bold text-foreground">- Priya & Vikram</h4>
                </CardContent>
              </Card>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 12. FAQ Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4 max-w-3xl">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif text-foreground text-center mb-12">
              Trending Frequently Asked <span className="italic text-primary">Questions</span>
            </h2>
            
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="item-1" className="border-border">
                <AccordionTrigger className="text-left font-serif text-lg hover:text-primary">
                  How do I select the best of all the wedding photographers in Guwahati for me?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Start with looking into portfolios, checking client reviews, and speaking with potential photographers about your expectations. Choose one whose style fits your vision and ensure that they have experience covering weddings such as yours.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-2" className="border-border">
                <AccordionTrigger className="text-left font-serif text-lg hover:text-primary">
                  How much will it cost to hire a wedding photographer in Guwahati for a day?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Wedding photography rates vary according to experience, package, and event size. Booking top wedding photographers in Guwahati typically ranges between ₹30,000 and ₹3,00,000 per day.
                </AccordionContent>
              </AccordionItem>
              
              <AccordionItem value="item-3" className="border-border">
                <AccordionTrigger className="text-left font-serif text-lg hover:text-primary">
                  What's the Average Timeline for Getting Photos?
                </AccordionTrigger>
                <AccordionContent className="text-muted-foreground leading-relaxed text-base">
                  Our typical timeline for getting edited wedding photos is 4-6 weeks. For cinematic wedding movies, it may be 6-8 weeks. We also have a rush delivery option if needed.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </FadeIn>
        </div>
      </section>

      {/* 13. Contact/Book Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 lg:px-8 max-w-6xl">
          <FadeIn>
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-foreground">
                Book Now or <span className="italic text-primary">Enquire</span>
              </h2>
              <p className="mt-4 text-muted-foreground max-w-2xl mx-auto">
                Ready to capture your love story? Contact us today to book your wedding photographers or for any inquires.
              </p>
            </div>
          </FadeIn>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
            <FadeIn delay={0.1}>
              <div>
                <h3 className="text-2xl font-serif mb-8">Contact Information</h3>
                
                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full shrink-0 shadow-sm text-primary">
                      <Phone size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Phone</h4>
                      <p className="text-muted-foreground mt-1">+91 70023 34489</p>
                      <p className="text-muted-foreground">+91 88062 25566</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full shrink-0 shadow-sm text-primary">
                      <Mail size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Email</h4>
                      <p className="text-muted-foreground mt-1">creativephotography0@gmail.com</p>
                    </div>
                  </div>
                  
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 bg-white flex items-center justify-center rounded-full shrink-0 shadow-sm text-primary">
                      <MapPin size={24} />
                    </div>
                    <div>
                      <h4 className="font-semibold text-lg">Office Address</h4>
                      <p className="text-muted-foreground mt-1">Fatahil Ganeshpara, Gauhati 781025, Assam</p>
                    </div>
                  </div>
                </div>
              </div>
            </FadeIn>
            
            <FadeIn delay={0.2}>
              <div className="bg-white p-8 shadow-sm">
                <h3 className="text-2xl font-serif mb-6">Send us a message</h3>
                <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
                  <div>
                    <Input placeholder="Name" className="rounded-none border-border bg-muted/20 h-12" />
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <Input placeholder="Contact no" className="rounded-none border-border bg-muted/20 h-12" />
                    <Input placeholder="Email" type="email" className="rounded-none border-border bg-muted/20 h-12" />
                  </div>
                  <div>
                    <Textarea placeholder="Address / Message" className="rounded-none border-border bg-muted/20 min-h-[120px]" />
                  </div>
                  <Button type="submit" className="w-full bg-primary hover:bg-primary/90 text-white rounded-none h-12 text-sm font-semibold tracking-widest mt-4">
                    SEND
                  </Button>
                </form>
              </div>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* 14. Bottom CTA Banner */}
      <section className="py-24 bg-foreground text-white border-b border-white/10">
        <div className="container mx-auto px-4 text-center max-w-4xl">
          <FadeIn>
            <h2 className="text-3xl md:text-4xl font-serif leading-tight mb-10">
              Need a Photographer? <span className="italic text-primary block mt-2">Someone With Experience to Collaborate With?</span>
            </h2>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button className="w-full sm:w-auto bg-primary hover:bg-primary/90 text-white rounded-none px-10 py-6 text-sm font-semibold tracking-widest">
                LET'S WORK
              </Button>
              <Button variant="outline" className="w-full sm:w-auto border-white text-white hover:bg-white hover:text-black rounded-none px-10 py-6 text-sm font-semibold tracking-widest bg-transparent">
                WHATSAPP US
              </Button>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* 15. Footer */}
      <footer className="bg-foreground text-white py-12">
        <div className="container mx-auto px-4 text-center">
          <Logo className="h-12 w-auto mx-auto mb-8" inverted />
          
          <div className="flex flex-wrap justify-center gap-6 text-sm text-white/60 mb-8">
            <Link href="/" className="hover:text-primary transition-colors">Pre-Wedding Guwahati</Link>
            <Link href="/" className="hover:text-primary transition-colors">Engagement Guwahati</Link>
            <Link href="/" className="hover:text-primary transition-colors">Wedding Packages</Link>
            <Link href="/" className="hover:text-primary transition-colors">Ahilyanagar</Link>
            <Link href="/" className="hover:text-primary transition-colors">FAQ</Link>
          </div>
          
          <p className="text-white/40 text-sm">
            © {new Date().getFullYear()} _creative_photography0_ by Shivshankar Roy. All Rights Reserved.
          </p>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a 
        href="https://wa.me/917002334489" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 w-14 h-14 bg-[#25D366] text-white rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform z-50"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}

function Router() {
  return (
    <Switch>
      <Route path="/" component={Home} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
          <Router />
        </WouterRouter>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}

export default App;