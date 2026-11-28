export type Product = {
  id?: number;
  slug: string; reference: string; name: string; brand: string; type: string;
  price: number; available: boolean; description: string; image: string;
};

export const products: Product[] = [
  { slug:"wax-fleurs-or", reference:"PG-001", name:"Wax Fleurs d'Or", brand:"Vlisco", type:"Wax hollandais", price:25000, available:true, description:"Un wax élégant aux motifs floraux, idéal pour robes, ensembles et tenues de cérémonie.", image:"linear-gradient(135deg,#7c2d12,#f59e0b,#14532d)" },
  { slug:"wax-royal", reference:"PG-002", name:"Wax Royal", brand:"Woodin", type:"Wax", price:18000, available:true, description:"Un tissu vif et moderne pour les tenues du quotidien comme les grandes occasions.", image:"linear-gradient(135deg,#1e3a8a,#db2777,#facc15)" },
  { slug:"bazin-nuit", reference:"PG-003", name:"Bazin Nuit", brand:"Premium", type:"Bazin", price:22000, available:true, description:"Bazin riche avec une finition brillante et une excellente tenue.", image:"linear-gradient(135deg,#111827,#7c3aed,#c084fc)" },
  { slug:"wax-savana", reference:"PG-004", name:"Wax Savana", brand:"Hitarget", type:"Wax", price:12000, available:false, description:"Motifs africains chaleureux et faciles à assortir.", image:"linear-gradient(135deg,#92400e,#f97316,#fde68a)" },
  { slug:"wax-emeraude", reference:"PG-005", name:"Wax Émeraude", brand:"Uniwax", type:"Wax", price:16000, available:true, description:"Tons verts profonds et motifs graphiques pour une tenue remarquable.", image:"linear-gradient(135deg,#064e3b,#10b981,#fef3c7)" },
  { slug:"wax-coral", reference:"PG-006", name:"Wax Corail", brand:"Woodin", type:"Wax", price:17500, available:true, description:"Une sélection lumineuse aux couleurs corail, parfaite pour les looks modernes.", image:"linear-gradient(135deg,#9f1239,#fb7185,#fde68a)" }
];

export const formatPrice = (price:number) => new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
export const whatsappNumber = "2290197081750";
