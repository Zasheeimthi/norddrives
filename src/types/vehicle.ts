export type Vehicle = {
  id:string; brand:string; model:string; year:number; price:number; km:number;
  fuel:'Electric'|'Petrol'|'Hybrid'; transmission:'Automatic'|'Manual';
  body:'Sports'|'SUV'|'Sedan'; image?:string;
};
