import type {Vehicle} from '@/types/vehicle';

// Fictional inventory. Prices in brand currency.
export const vehicles = [
  {"id":"m4-competition","brand":"BMW","model":"M4 Competition","year":2024,"price":949000,"km":8500,"fuel":"Petrol","body":"Sports","transmission":"Automatic"},
  {"id":"glc-300","brand":"Mercedes-Benz","model":"GLC 300","year":2024,"price":649000,"km":12000,"fuel":"Hybrid","body":"SUV","transmission":"Automatic"},
  {"id":"q8-e-tron","brand":"Audi","model":"Q8 e-tron","year":2025,"price":789000,"km":4500,"fuel":"Electric","body":"SUV","transmission":"Automatic"},
  {"id":"taycan","brand":"Porsche","model":"Taycan","year":2024,"price":1149000,"km":9200,"fuel":"Electric","body":"Sedan","transmission":"Automatic"},
  {"id":"xc90","brand":"Volvo","model":"XC90","year":2025,"price":849000,"km":3800,"fuel":"Hybrid","body":"SUV","transmission":"Automatic"},
  {"id":"model-3","brand":"Tesla","model":"Model 3","year":2025,"price":479000,"km":6000,"fuel":"Electric","body":"Sedan","transmission":"Automatic"},
  {id:'i5',brand:'BMW',model:'i5',year:2026,price:859000,km:0,fuel:'Electric',body:'Sedan',transmission:'Automatic'},
  {id:'ex30',brand:'Volvo',model:'EX30',year:2026,price:429000,km:0,fuel:'Electric',body:'SUV',transmission:'Automatic'}
] satisfies Vehicle[];

