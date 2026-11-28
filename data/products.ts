export type Product = {
  id?: number;
  slug: string; reference: string; name: string; brand: string; type: string;
  price: number; available: boolean; description: string; image: string;
};

export const products: Product[] = [
  { slug:"wax-fleurs-or", reference:"PG-001", name:"Wax Fleurs d'Or", brand:"Vlisco", type:"Wax hollandais", price:25000, available:true, description:"Un wax élégant aux motifs floraux, idéal pour robes, ensembles et tenues de cérémonie.", image:"repeating-radial-gradient(circle at 50% 50%,#7a1f0e 0 6px,#f5b800 6px 12px,#1d5a3a 12px 18px,#f5b800 18px 22px) 0 0/72px 72px" },
  { slug:"wax-royal", reference:"PG-002", name:"Wax Royal", brand:"Woodin", type:"Wax", price:18000, available:true, description:"Un tissu vif et moderne pour les tenues du quotidien comme les grandes occasions.", image:"radial-gradient(circle,#f5b800 0 7px,transparent 8px) 0 0/34px 34px,radial-gradient(circle,#f472b6 0 4px,transparent 5px) 17px 17px/34px 34px,#1e3a8a" },
  { slug:"bazin-nuit", reference:"PG-003", name:"Bazin Nuit", brand:"Premium", type:"Bazin", price:22000, available:true, description:"Bazin riche avec une finition brillante et une excellente tenue.", image:"linear-gradient(115deg,transparent 30%,rgba(255,255,255,.22) 45%,transparent 60%),repeating-linear-gradient(60deg,#2a1f4d 0 12px,#3d2f72 12px 14px),#2a1f4d" },
  { slug:"wax-savana", reference:"PG-004", name:"Wax Savana", brand:"Hitarget", type:"Wax", price:12000, available:false, description:"Motifs africains chaleureux et faciles à assortir.", image:"linear-gradient(135deg,#7c2d12 25%,transparent 25%) -20px 0/40px 40px,linear-gradient(225deg,#7c2d12 25%,transparent 25%) -20px 0/40px 40px,linear-gradient(315deg,#7c2d12 25%,transparent 25%) 0 0/40px 40px,linear-gradient(45deg,#7c2d12 25%,transparent 25%) 0 0/40px 40px,#f59e0b" },
  { slug:"wax-emeraude", reference:"PG-005", name:"Wax Émeraude", brand:"Uniwax", type:"Wax", price:16000, available:true, description:"Tons verts profonds et motifs graphiques pour une tenue remarquable.", image:"conic-gradient(from 45deg,#064e3b 25%,#fef3c7 0 50%,#10b981 0 75%,#fef3c7 0) 0 0/44px 44px" },
  { slug:"wax-coral", reference:"PG-006", name:"Wax Corail", brand:"Woodin", type:"Wax", price:17500, available:true, description:"Une sélection lumineuse aux couleurs corail, parfaite pour les looks modernes.", image:"radial-gradient(circle at 50% 100%,#fb7185 0 14px,#9f1239 15px 20px,transparent 21px) 0 0/44px 30px,#fde68a" }
];

export const formatPrice = (price:number) => new Intl.NumberFormat("fr-FR").format(price) + " FCFA";
export const whatsappNumber = "2290197081750";
export const whatsappLink = (text?: string) => `https://wa.me/${whatsappNumber}${text ? `?text=${encodeURIComponent(text)}` : ""}`;
