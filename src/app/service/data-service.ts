import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';



export interface Property {
  PropertyID: number;               
  city: string;             
  street: string;
  house_number?: string;  
  total_floors?: number;   
  open_view: boolean;       
  number_of_rooms: number;
  property_size: number;
  price: number;            
  photos_and_videos?: string;
  date_up_to_sale?: Date | string; 
}
@Injectable({
  providedIn: 'root',
})
export class DataService {
  private apiUrl='https://localhost:7057/api/Exec';
  constructor(private http:HttpClient){}

 private execute(procedureName: string, parameters: any = {}): Observable<any> {
    const body = {
      ProcedureName: procedureName,
      Parameters: parameters
    };
    return this.http.post(this.apiUrl, body);
  }

  getBrokers() { 
    return this.execute('GetAllBrokers'); 
  }

  getPropertyTypes() { 
    return this.execute('GetAllPropertyTypes'); 
  }
   getPropertyStatuses() { 
    return this.execute('GetAllPropertyStatus'); 
  }

   getAirDirections() { 
    return this.execute('GetAllAirDirections'); 
  }
   getFeatures() { 
    return this.execute('GetAllFeatures'); 
  }

  addProperty(formData: FormData) {

    return this.http.post(`${this.apiUrl}/AddPropertyWithImages`, formData)
  } 
   getAllProperties(){
return this.execute('GetAllProperties'); 
}
   SearchProperties(filters: any){
  return this.execute('SearchProperties',filters)
}
loadPropertyData(propertyId: string){
   return this.execute('GetPropertyById', { PropertyId: propertyId })
}

}

  // getAllProperties():Observable<Property[]>{
  //   const requestBody = {
  //   procedureName: 'GetAllProperties',
  //   parameters: {} 
  // }
  //     console.log("הכל מוצג")

  //   return this.http.post<Property[]>(this.apiUrl, requestBody);
  // }
//   SearchProperties(filters: any):Observable<Property[]>{
//     const requestBody = {
//     procedureName: 'SearchProperties',
//     parameters: filters
//     }  
//  console.log("סינון")
//   return this.http.post<Property[]>(this.apiUrl, requestBody);
//   }
    
// loadPropertyData(propertyId: string){
//      console.log("נכס בודד")

//     const request = {
//       procedureName: 'GetPropertyById',
//       parameters: { PropertyId: propertyId }
//     };
//     return this.http.post<Property[]>(this.apiUrl,request)
//   }
// }


