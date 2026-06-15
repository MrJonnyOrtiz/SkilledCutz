// ============================================================
// CLIENT CONFIG — Edit this file for each new client
// ============================================================

const CONFIG = {
   // --- Brand ---
   brand: {
      name: "Skilled Cutz Barbers",
      tagline: "Sharp Cuts. Clean Fades. Classic Style.",
      subtitle: "Chelsea, NYC's neighborhood barbershop",
      description: "Skilled Cutz Barbers is a Chelsea, NYC barbershop specializing in fades, beard trims, shape ups, hot towel shaves, scissor cuts, and buzz cuts.",
      url: "https://skilled-cutz-barbers.square.site/",
      bookingUrl: "https://skilled-cutz-barbers.square.site/",
      logo: "./images/logo.webp",
      heroImage: "./images/danny.webp",
      favicon: "./images/favicon.ico",
   },

   // --- Fonts ---
   fonts: {
      heading: "Playfair Display",
      body: "Inter",
      googleUrl: "https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=Inter:wght@400;600&display=swap",
   },

   // --- Colors (CSS variable overrides) ---
   colors: {
      primary: "#171415",
      secondary: "#4a4547",
      accent: "#d4af37",
      bgMain: "#fafafa",
      bgCard: "#fff",
      textHeading: "#171415",
      textBody: "#2d2a2b",
   },

   // --- Services ---
   services: [
      { title: "Haircut", description: "Professional haircut tailored to your style.", price: "$40", duration: "20 mins" },
      { title: "Shape Up", description: "Clean edge-up and line work for a sharp look.", price: "$20", duration: "20 mins" },
      { title: "Shave", description: "Classic hot towel shave for a smooth finish.", price: "$35", duration: "20 mins" },
      { title: "Haircut & Beard Trim", description: "Complete grooming package — haircut plus beard styling.", price: "$55", duration: "40 mins" },
      { title: "Buzz Cut", description: "Clean, even buzz cut to your preferred length.", price: "$30", duration: "20 mins" },
      { title: "Beard Trim", description: "Precision beard shaping and trimming.", price: "$25", duration: "20 mins" },
   ],

   // --- Location ---
   location: {
      address: "37 7th Ave",
      city: "New York",
      state: "NY",
      zip: "10011",
      neighborhood: "Chelsea",
      lat: 40.7376696,
      lng: -74.0001045,
      phone: "(212) 981-9200",
      email: "skilledcutzbarbers@gmail.com",
      googleMapsUrl: "https://www.google.com/maps/dir/?api=1&destination=40.7376696,-74.0001045",
      hours: [
         { day: "Monday", open: "8:40 am", close: "7:00 pm" },
         { day: "Tuesday", open: "8:40 am", close: "7:00 pm" },
         { day: "Wednesday", open: "8:40 am", close: "7:00 pm" },
         { day: "Thursday", open: "8:40 am", close: "7:00 pm" },
         { day: "Friday", open: "8:40 am", close: "7:00 pm" },
         { day: "Saturday", open: "8:40 am", close: "6:00 pm" },
         { day: "Sunday", open: "9:40 am", close: "6:00 pm" },
      ],
   },

   // --- Social ---
   social: {
      instagram: "https://www.instagram.com/skilledcutzbarbers/",
      // tiktok: "",
      // facebook: "",
   },

   // --- Credibility Badges (shown in hero) ---
   credibility: [
      { icon: "fa-solid fa-hand-holding-heart", title: "Hair We Share", subtitle: "Official Partner", url: "https://www.hairweshare.org/" },
      { icon: "fa-solid fa-tv", title: "NBC Today Show", subtitle: "As Seen On — 2026", url: null },
   ],

   // --- Gallery ---
   gallery: [
      { alt: "Clean fade haircut", sm: "./images/gallery/fade-sm.jpg", md: "./images/gallery/fade-md.jpg", full: "./images/gallery/fade-full.jpg", span: "tall" },
      { alt: "Beard trim and shape up", sm: "./images/gallery/beard-sm.jpg", md: "./images/gallery/beard-md.jpg", full: "./images/gallery/beard-full.jpg" },
      { alt: "Precision line work", sm: "./images/gallery/linework-sm.jpg", md: "./images/gallery/linework-md.jpg", full: "./images/gallery/linework-full.jpg" },
      { alt: "Barbershop interior", sm: "./images/gallery/interior-sm.jpg", md: "./images/gallery/interior-md.jpg", full: "./images/gallery/interior-full.jpg", span: "wide" },
      { alt: "Classic scissor cut", sm: "./images/gallery/scissor-sm.jpg", md: "./images/gallery/scissor-md.jpg", full: "./images/gallery/scissor-full.jpg" },
      { alt: "Hot towel shave", sm: "./images/gallery/shave-sm.jpg", md: "./images/gallery/shave-md.jpg", full: "./images/gallery/shave-full.jpg", span: "tall" },
   ],

   // --- About (paragraphs rendered in order) ---
   about: [
      "Skilled Cutz Barbers is your destination for precision cuts and classic grooming in Chelsea, NYC. We specialize in modern fades, clean beard trims, and timeless barbering techniques.",
      '<strong><i class="fa-solid fa-hand-holding-heart"></i> Giving Back:</strong> We proudly support <a href="https://www.hairweshare.org/" target="_blank" rel="noopener noreferrer">Hair We Share</a>, a non-profit organization that provides free wigs to children and young adults facing medical hair loss. We\'re listed as an official partner on their site — when you get your haircut with us, you\'re helping make a difference in a child\'s life.',
      '<strong><i class="fa-solid fa-tv"></i> In the Spotlight:</strong> Catch us on NBC\'s <em>Today</em> show in 2026! We\'re excited to share our craft with a national audience.',
   ],

   // --- Analytics ---
   analytics: {
      fathomSiteId: "REEGNHZT",
      // googleAnalyticsId: "",
   },

   // --- Deployment ---
   deploy: {
      stackName: "SkilledCutzDemo",
      projectName: "skilled-cutz",
      region: "us-east-1",
   },
};
