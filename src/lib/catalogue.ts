// Public enquiry catalogue only. No purchase prices, stock or supplier records.
export const PRODUCT_GROUPS = [
  ["pipes", "Pipes & fittings", "पाइप और फिटिंग"],
  ["sanitary", "Sanitary & bathroom", "सैनिटरी और बाथरूम"],
  ["adhesives", "Adhesives & waterproofing", "गोंद और वाटरप्रूफिंग"],
  ["tools", "Tools & machinery", "औजार और मशीन"],
  ["hardware", "General hardware", "हार्डवेयर"],
  ["electrical", "Electrical supplies", "बिजली का सामान"],
  ["building", "Building supplies", "निर्माण सामग्री"],
] as const;

export type Product = {
  id: string;
  name: string;
  hindi: string;
  group: (typeof PRODUCT_GROUPS)[number][0];
  details: string;
  unit: string;
  keywords?: string;
  brand?: string;
  sizes?: readonly string[];
  photo?: string;
};

export const PRODUCTS: readonly Product[] = [
  { id:"finolex-pipe", name:"Finolex pipe", hindi:"फिनोलेक्स पाइप", group:"pipes", details:"Ask for diameter and length", unit:"pcs", keywords:"pvc pipe nal", brand:"Finolex" },
  { id:"delivery-pipe", name:"PVC delivery pipe", hindi:"पीवीसी डिलीवरी पाइप", group:"pipes", details:"4 inch / 5 inch enquiry", unit:"kg", keywords:"water irrigation", sizes:["4 inch","5 inch"] },
  { id:"garden-pipe", name:"Garden hose pipe", hindi:"बगीचे की पाइप", group:"pipes", details:"Ask for size and length", unit:"metres", keywords:"garden hose pani" },
  { id:"pipe-clamp", name:"Pipe clamp", hindi:"पाइप क्लैंप", group:"pipes", details:"Ask for required size", unit:"pcs" },
  { id:"pvc-bend", name:"PVC pipe bend", hindi:"पीवीसी बेंड", group:"pipes", details:"Ask for diameter", unit:"pcs", keywords:"elbow finolex" },
  { id:"tap", name:"Water tap / faucet", hindi:"पानी का नल", group:"sanitary", details:"Ask for model and finish", unit:"pcs", keywords:"nal toti" },
  { id:"shower", name:"Shower head", hindi:"शावर", group:"sanitary", details:"Ask for size and finish", unit:"pcs" },
  { id:"basin", name:"Wash basin", hindi:"वॉश बेसिन", group:"sanitary", details:"Ask for model and dimensions", unit:"pcs" },
  { id:"hanger", name:"Stainless steel wall hanger", hindi:"स्टील हैंगर", group:"sanitary", details:"6-pin / 8-pin enquiry", unit:"pcs", sizes:["6-pin","8-pin"] },
  { id:"fevicol-sh", name:"Fevicol SH", hindi:"फेविकोल एसएच", group:"adhesives", details:"50 g, 125 g, 250 g, 500 g, 1 kg, 2 kg enquiry", unit:"packs", keywords:"wood glue gond", brand:"Fevicol", sizes:["50 g","125 g","250 g","500 g","1 kg","2 kg"] },
  { id:"fevicol-sr", name:"Fevicol SR 505", hindi:"फेविकोल एसआर 505", group:"adhesives", details:"100 ml, 200 ml, 500 ml, 1 L enquiry", unit:"packs", brand:"Fevicol", sizes:["100 ml","200 ml","500 ml","1 L"] },
  { id:"feviquik", name:"Feviquik", hindi:"फेवीक्विक", group:"adhesives", details:"Ask for pack size", unit:"packs", keywords:"instant glue" },
  { id:"dr-fixit", name:"Dr. Fixit LW 101", hindi:"डॉ. फिक्सिट एलडब्ल्यू 101", group:"adhesives", details:"1 L, 5 L, 10 L, 20 L enquiry", unit:"packs", keywords:"waterproofing seepage", brand:"Dr. Fixit", sizes:["1 L","5 L","10 L","20 L"] },
  { id:"masking-tape", name:"Masking tape", hindi:"मास्किंग टेप", group:"adhesives", details:"Ask for width", unit:"rolls" },
  { id:"hammer", name:"Hammer", hindi:"हथौड़ा", group:"tools", details:"1 lb to 2.5 lb enquiry", unit:"pcs", keywords:"hathoda", sizes:["1 lb","1.5 lb","2 lb","2.5 lb"] },
  { id:"spanner", name:"Spanner / wrench", hindi:"पाना / रिंच", group:"tools", details:"10×11, 12×13, 14×15, 16×17 enquiry", unit:"pcs", keywords:"pana tata rinch" },
  { id:"drill", name:"Drill machine", hindi:"ड्रिल मशीन", group:"tools", details:"Ask for chuck size and model", unit:"pcs", keywords:"forever boss" },
  { id:"grinder", name:"Angle grinder", hindi:"एंगल ग्राइंडर", group:"tools", details:"4 inch enquiry", unit:"pcs" },
  { id:"marble-cutter", name:"Marble cutting machine", hindi:"मार्बल कटिंग मशीन", group:"tools", details:"5 inch enquiry", unit:"pcs", keywords:"tile cutter forever boss" },
  { id:"measure-tape", name:"Measuring tape", hindi:"मापने का फीता", group:"tools", details:"3 m, 5 m, 15 m, 30 m, 50 m enquiry", unit:"pcs", keywords:"inch tape fita", sizes:["3 m","5 m","15 m","30 m","50 m"] },
  { id:"hacksaw", name:"Hacksaw frame & blade", hindi:"आरी फ्रेम और ब्लेड", group:"tools", details:"Ask for blade type", unit:"pcs", keywords:"aari" },
  { id:"nails", name:"Iron nails", hindi:"लोहे की कील", group:"hardware", details:"Ask for length and weight", unit:"kg", keywords:"kati keel" },
  { id:"screws", name:"Screws", hindi:"पेच", group:"hardware", details:"Ask for gauge and length", unit:"packs", keywords:"pech screw" },
  { id:"fastener", name:"Bolt fastener", hindi:"बोल्ट फास्टनर", group:"hardware", details:"6 mm, 8 mm, 10 mm enquiry", unit:"pcs", sizes:["6 mm","8 mm","10 mm"] },
  { id:"nut-bolt", name:"Nut, bolt & washer", hindi:"नट बोल्ट वॉशर", group:"hardware", details:"Specify type and size", unit:"kg" },
  { id:"lock", name:"Padlock", hindi:"ताला", group:"hardware", details:"Ask for size and brand", unit:"pcs", keywords:"tala sidra" },
  { id:"mesh", name:"GI / stainless steel mesh", hindi:"जीआई / स्टील जाली", group:"hardware", details:"Ask for width and mesh size", unit:"kg", keywords:"jali wire net" },
  { id:"fan-box", name:"Fan box", hindi:"फैन बॉक्स", group:"electrical", details:"Ask for model", unit:"pcs" },
  { id:"concealed-box", name:"Concealed electrical box", hindi:"कंसील्ड बॉक्स", group:"electrical", details:"Ask for size", unit:"pcs" },
  { id:"electric-tape", name:"Electrical insulation tape", hindi:"इलेक्ट्रिक टेप", group:"electrical", details:"Ask for colour and length", unit:"rolls", keywords:"steel grip" },
  { id:"tarpaulin", name:"Tarpaulin", hindi:"तिरपाल", group:"building", details:"Ask for dimensions and thickness", unit:"pcs", keywords:"tripal tirpal" },
  { id:"shovel", name:"Shovel / spade", hindi:"बेलचा / फावड़ा", group:"building", details:"Ask for type and handle", unit:"pcs", keywords:"belcha favda" },
  { id:"tasla", name:"Plastic / GI tasla", hindi:"तसला", group:"building", details:"Ask for diameter and material", unit:"pcs" },
  { id:"binding-wire", name:"Binding wire", hindi:"बाइंडिंग वायर", group:"building", details:"Ask for gauge", unit:"kg" },
  {"id":"paras-elbow","name":"Paras elbow","hindi":"पारस एल्बो","group":"pipes","brand":"Paras","sizes":["1¼ inch","1×¾ inch","1×½ inch"],"unit":"pcs","details":"Available size enquiries: 1¼ inch, 1×¾ inch, 1×½ inch"},
  {"id":"paras-socket","name":"Paras socket","hindi":"पारस सॉकेट","group":"pipes","brand":"Paras","sizes":["¾ inch","1 inch","1×¾ inch"],"unit":"pcs","details":"Available size enquiries: ¾ inch, 1 inch, 1×¾ inch"},
  {"id":"paras-tee","name":"Paras tee","hindi":"पारस टी","group":"pipes","brand":"Paras","sizes":["1 inch","1×¾ inch"],"unit":"pcs","details":"Available size enquiries: 1 inch, 1×¾ inch"},
  {"id":"paras-ball-valve","name":"Paras ball valve","hindi":"पारस बॉल वाल्व","group":"pipes","brand":"Paras","sizes":["¾ inch","1 inch","1¼ inch"],"unit":"pcs","details":"Available size enquiries: ¾ inch, 1 inch, 1¼ inch"},
  {"id":"paras-union","name":"Paras union","hindi":"पारस यूनियन","group":"pipes","brand":"Paras","sizes":["1 inch","1¼ inch"],"unit":"pcs","details":"Available size enquiries: 1 inch, 1¼ inch"},
  {"id":"birla-elbow","name":"Birla elbow","hindi":"बिरला एल्बो","group":"pipes","brand":"Birla","sizes":["¾ inch","1¼ inch","1×¾ inch"],"unit":"pcs","details":"Available size enquiries: ¾ inch, 1¼ inch, 1×¾ inch"},
  {"id":"birla-brass-elbow","name":"Birla brass elbow","hindi":"बिरला ब्रास एल्बो","group":"pipes","brand":"Birla","sizes":["1×½ inch","¾×½ inch"],"unit":"pcs","details":"Available size enquiries: 1×½ inch, ¾×½ inch"},
  {"id":"birla-socket","name":"Birla socket","hindi":"बिरला सॉकेट","group":"pipes","brand":"Birla","sizes":["¾ inch","1 inch","1×¾ inch"],"unit":"pcs","details":"Available size enquiries: ¾ inch, 1 inch, 1×¾ inch"},
  {"id":"birla-tee","name":"Birla tee","hindi":"बिरला टी","group":"pipes","brand":"Birla","sizes":["¾×½ inch","1×¾ inch"],"unit":"pcs","details":"Available size enquiries: ¾×½ inch, 1×¾ inch"},
  {"id":"birla-ball-valve","name":"Birla ball valve","hindi":"बिरला बॉल वाल्व","group":"pipes","brand":"Birla","sizes":["¾ inch","1 inch","1¼ inch"],"unit":"pcs","details":"Available size enquiries: ¾ inch, 1 inch, 1¼ inch"},
  {"id":"birla-tank-nipple","name":"Birla tank nipple","hindi":"बिरला टैंक निप्पल","group":"pipes","brand":"Birla","sizes":["¾ inch","1 inch","1¼ inch"],"unit":"pcs","details":"Available size enquiries: ¾ inch, 1 inch, 1¼ inch"},
  {"id":"birla-union","name":"Birla union","hindi":"बिरला यूनियन","group":"pipes","brand":"Birla","sizes":["¾ inch","1 inch","1¼ inch"],"unit":"pcs","details":"Available size enquiries: ¾ inch, 1 inch, 1¼ inch"},
  {"id":"paras-pvc-solvent","name":"Paras PVC solvent","hindi":"पारस पीवीसी सॉल्वेंट","group":"adhesives","brand":"Paras","sizes":["100 ml","250 ml"],"unit":"pcs","details":"Available size enquiries: 100 ml, 250 ml"},
  {"id":"glacier-wall-mixer","name":"Glacier wall mixer","hindi":"ग्लेशियर वॉल मिक्सर","group":"sanitary","brand":"Glacier","sizes":[],"unit":"pcs","details":"Ask for model and availability"},
  {"id":"glacier-swan-neck","name":"Glacier swan neck","hindi":"ग्लेशियर स्वान नेक","group":"sanitary","brand":"Glacier","sizes":[],"unit":"pcs","details":"Ask for model and availability"},
  {"id":"glacier-angle-valve","name":"Glacier angle valve","hindi":"ग्लेशियर एंगल वाल्व","group":"sanitary","brand":"Glacier","sizes":[],"unit":"pcs","details":"Ask for model and availability"},
  {"id":"glacier-pillar-cock","name":"Glacier pillar cock","hindi":"ग्लेशियर पिलर कॉक","group":"sanitary","brand":"Glacier","sizes":[],"unit":"pcs","details":"Ask for model and availability"},
  {"id":"rainbow-bib-cock","name":"Rainbow bib cock","hindi":"रेनबो टोटी","group":"sanitary","brand":"Rainbow","sizes":[],"unit":"pcs","details":"Ask for model and availability"},
  {"id":"rainbow-ball-valve","name":"Rainbow ball valve","hindi":"रेनबो बॉल वाल्व","group":"pipes","brand":"Rainbow","sizes":["½ inch","¾ inch"],"unit":"pcs","details":"Available size enquiries: ½ inch, ¾ inch"},
  {"id":"apollo-push-cock","name":"Apollo push cock","hindi":"अपोलो पुश कॉक","group":"sanitary","brand":"Apollo","sizes":[],"unit":"pcs","details":"Ask for model and availability"},
  {"id":"rainbow-soap-dish","name":"Rainbow double soap dish","hindi":"रेनबो डबल साबुनदानी","group":"sanitary","brand":"Rainbow","sizes":[],"unit":"pcs","details":"Ask for model and availability"},
];

export const PRODUCT_BRANDS = [...new Set(PRODUCTS.flatMap(p => p.brand ? [p.brand] : []))].sort();

export type QuoteLine = { id: string; quantity: number };

export function searchProducts(query: string, group: string = "all", brand: string = "all", products: readonly Product[] = PRODUCTS): Product[] {
  const terms = query.trim().toLowerCase().split(/\s+/).filter(Boolean);
  return products.filter((p) => {
    const labels = PRODUCT_GROUPS.find(([id]) => id === p.group)?.slice(1).join(" ") ?? "";
    const haystack = [p.name, p.hindi, p.details, p.keywords, p.brand, p.sizes?.join(" "), labels].join(" ").toLowerCase();
    return (group === "all" || group === p.group) && (brand === "all" || p.brand === brand) && terms.every((term) => haystack.includes(term));
  });
}

export function quoteMessage(lines: readonly QuoteLine[], note: string, products: readonly Product[] = PRODUCTS): string {
  const items = lines.flatMap(({ id, quantity }) => {
    const product = products.find((p) => p.id === id);
    if (!product || !Number.isInteger(quantity) || quantity < 1 || quantity > 999) return [];
    return [product.name + " — " + quantity + " " + product.unit];
  });
  return ["Hello Prince Hardware, please share price and availability for:", ...items.map((item, i) => (i + 1) + ". " + item), ...(note.trim() ? ["Details: " + note.trim().slice(0, 300)] : [])].join("\n");
}
