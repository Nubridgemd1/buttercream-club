/* Buttercream Club — default content. The admin console overrides this live via BCSync. */
window.BC_DEFAULTS = {
  settings: {
    shopName: 'Buttercream Club',
    tagline: 'Small cakes, big joy.',
    blurb: 'A tiny neighborhood cupcakery running on real butter, vanilla bean, and absolutely no shortcuts.',
    phone: '(555) 283-2253',
    address: '14 Maple Lane, Garden District',
    hours: [
      {d:'Mon – Thu', h:'8:00a – 6:00p'},
      {d:'Fri – Sat', h:'8:00a – 9:00p'},
      {d:'Sunday', h:'9:00a – 3:00p'}
    ],
    currency: '$',           // symbol shown on prices
    decimals: 2,             // 2 for $/£, 0 for ₦
    boxSize: 6,
    boxDiscount: 0.10,       // 10% off a full box
    payLink: ''              // PLACEHOLDER: paste a Stripe/Paystack/Flutterwave payment link to take real payments
  },
  flavors: [
    {name:'Red Velvet Riot', desc:'Cocoa-kissed sponge, tangy cream-cheese cloud.', price:4.75, tag:['best'], soldout:false, frost:'#FFF1F2', frostDark:'#EBD2D5', liner:'#B3243B', linerDk:'#8E1A2E', top:'#F0344B', topType:'cherry'},
    {name:'Salted Caramel Swirl', desc:'Brown-butter cake, caramel buttercream, flaky salt.', price:4.75, tag:[], soldout:false, frost:'#E7B780', frostDark:'#CB9759', liner:'#6B4A2B', linerDk:'#523718', top:'#7A4a22', topType:'drizzle'},
    {name:'Lemon Meringue Pop', desc:'Zesty lemon curd centre, toasted meringue peak.', price:4.95, tag:['new'], soldout:false, frost:'#FFE9A8', frostDark:'#EFCE72', liner:'#EBB73C', linerDk:'#CC9A24', top:'#FFD23F', topType:'cherry'},
    {name:'Double Dark Chocolate', desc:'Rich sponge, whipped dark-chocolate ganache.', price:4.95, tag:['gf'], soldout:false, frost:'#6E4B3A', frostDark:'#50342A', liner:'#3A2420', linerDk:'#271714', top:'#A9794F', topType:'sprinkles'},
    {name:'Strawberry Shortcake', desc:'Vanilla-bean crumb, fresh strawberry buttercream.', price:4.75, tag:[], soldout:false, frost:'#FF9DB8', frostDark:'#EF7AA0', liner:'#E23A6E', linerDk:'#B22A54', top:'#F0344B', topType:'cherry'},
    {name:'Cookies & Cream Dream', desc:'Crushed-cookie cake, vanilla cream, cookie shards.', price:4.75, tag:[], soldout:false, frost:'#F3EFEA', frostDark:'#D6CEC2', liner:'#3A3A42', linerDk:'#26262C', top:'#2E2E34', topType:'sprinkles'},
    {name:'Pistachio Rosewater', desc:'Ground-pistachio sponge, rose-petal buttercream.', price:5.25, tag:['v'], soldout:false, frost:'#CBE6A6', frostDark:'#A9CE7E', liner:'#7FA14E', linerDk:'#5F7D36', top:'#E57FA3', topType:'cherry'},
    {name:'Birthday Cake Confetti', desc:'Funfetti sponge, vanilla cloud, a storm of sprinkles.', price:4.75, tag:[], soldout:false, frost:'#BFE3FF', frostDark:'#92C9F2', liner:'#5BB8F0', linerDk:'#3A97D0', top:'#FF4F87', topType:'sprinkles'}
  ]
};
window.BC_TAGMAP = {best:['best','Bestseller'], new:['new','New'], gf:['gf','Gluten-free'], v:['v','Vegan']};
