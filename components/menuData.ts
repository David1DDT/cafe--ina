export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'coffee' | 'signature' | 'tea' | 'pastries' | 'brunch';
  tags?: string[];
}

export const menuItems: MenuItem[] = [
  // Coffee
  {
    id: "espresso",
    name: "Double Espresso",
    description: "Bogat, intens și concentrat. Preparat din amestecul nostru de casă din boabe ecologice din Etiopia și Columbia.",
    price: 3.50,
    category: "coffee",
    tags: ["Intens", "Fierbinte", "Fără Gluten"]
  },
  {
    id: "flat-white",
    name: "Flat White",
    description: "Espresso dublu cu microspumă catifelată. Aromă puternică de cafea și o textură mătăsoasă.",
    price: 4.50,
    category: "coffee",
    tags: ["Fierbinte", "Cremos"]
  },
  {
    id: "cappuccino",
    name: "Cappuccino",
    description: "Părți egale de espresso, lapte cald și spumă bogată, pudrat cu cacao ecologică.",
    price: 4.50,
    category: "coffee",
    tags: ["Fierbinte", "Clasic"]
  },
  {
    id: "pourover-v60",
    name: "V60 Origine Unică",
    description: "Cafea la filtru preparată manual, evidențiind notele delicate, florale și fructate ale boabelor noastre de sezon.",
    price: 5.50,
    category: "coffee",
    tags: ["Filtru", "Fierbinte", "Clar"]
  },
  {
    id: "cold-brew",
    name: "Cold Brew",
    description: "Infuzată timp de 18 ore în apă rece, rezultând o cafea fină, cu aciditate redusă și note naturale de ciocolată.",
    price: 5.00,
    category: "coffee",
    tags: ["Rece", "Catifelat"]
  },
  
  // Signatures
  {
    id: "asterisk-latte",
    name: "Asterisk Latte",
    description: "Espresso dublu, sirop de vanilie de Madagascar preparat în casă, lapte de ovăz cald, finisat cu un asterisc de scorțișoară presărat cu aur.",
    price: 6.50,
    category: "signature",
    tags: ["Semnătură", "Dulce", "Lapte de Ovăz", "Cel mai vândut"]
  },
  {
    id: "cacao-nebula",
    name: "Cacao Nebula",
    description: "Cacao neagră bogată, un shot de espresso, coajă de portocală ecologică, lapte de migdale cald și fulgi de ciocolată neagră.",
    price: 6.75,
    category: "signature",
    tags: ["Semnătură", "Bogat", "Ciocolată", "Aromă de Nuci"]
  },
  {
    id: "nitro-velvet",
    name: "Nitro Velvet",
    description: "Cold brew infuzat cu azot, acoperit cu spumă rece de caramel sărat preparată în casă.",
    price: 6.25,
    category: "signature",
    tags: ["Semnătură", "Rece", "Dulce-Sărat"]
  },

  // Tea & Elixirs
  {
    id: "matcha-latte",
    name: "Matcha Latte Ceremonial",
    description: "Matcha ceremonial Uji măcinat la piatră, amestecat cu apă și servit cu laptele cald preferat.",
    price: 5.50,
    category: "tea",
    tags: ["Antioxidant", "Earthy", "Verde"]
  },
  {
    id: "spiced-chai",
    name: "Chai Latte Condimentat al Casei",
    description: "Ceai negru infuzat lent cu ghimbir, cardamom, scorțișoară și cuișoare, îndulcit cu miere brută și lapte.",
    price: 5.25,
    category: "tea",
    tags: ["Condimentat", "Cald", "Aromatic"]
  },
  
  // Pastries
  {
    id: "croissant",
    name: "Croasant cu Unt",
    description: "Patiserie franțuzească fragedă, din foietaj cu unt de Normandia 100%, coaptă proaspăt în fiecare dimineață.",
    price: 4.00,
    category: "pastries",
    tags: ["Proaspăt Copt", "Fraged"]
  },
  {
    id: "pistachio-cruffin",
    name: "Cruffin cu Fistic",
    description: "Un hibrid între croasant și brioșă (cruffin), umplut cu cremă bogată de fistic sicilian și pudrat cu zahăr.",
    price: 5.50,
    category: "pastries",
    tags: ["Răsfăț", "Aromă de Nuci"]
  },
  {
    id: "almond-danish",
    name: "Melc cu Migdale",
    description: "Patiserie dulce umplută cu frangipane de migdale, presărată cu fulgi de migdale prăjiți și o glazură fină.",
    price: 4.75,
    category: "pastries",
    tags: ["Dulce", "Crocant"]
  },
  {
    id: "vegan-cookie",
    name: "Cookie cu Fulgi de Ciocolată și Sare",
    description: "Cookie vegan cu textură moale, plin de bucăți de ciocolată neagră și presărat cu fulgi de sare Maldon.",
    price: 3.75,
    category: "pastries",
    tags: ["Vegan", "Dulce", "Textură Moale"]
  },
  
  // Brunch
  {
    id: "avocado-toast",
    name: "Toast cu Avocado",
    description: "Păine cu maia prăjită, acoperită cu avocado zdrobit, roșii cherry, brânză feta, semințe de dovleac și fulgi de chili.",
    price: 12.00,
    category: "brunch",
    tags: ["Sănătos", "Sărat", "Vegetarian"]
  },
  {
    id: "shakshuka",
    name: "Shakshuka la Tigaie",
    description: "Două ouă poșate în sos aromat de roșii și ardei gras, presărate cu coriandru proaspăt și servite cu lipie caldă.",
    price: 14.50,
    category: "brunch",
    tags: ["Picant", "Fierbinte", "Sățios"]
  },
  {
    id: "salmon-bagel",
    name: "Bagel cu Somon Afumat",
    description: "Bagel prăjit cu semințe, uns cu cremă de brânză, somon afumat sălbatic, capere, ceapă roșie murată și mărar proaspăt.",
    price: 13.50,
    category: "brunch",
    tags: ["Sărat", "Bogat în Proteine"]
  }
];
