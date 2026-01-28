import { Component,OnInit } from '@angular/core';
import {RouterLink} from '@angular/router'
import {DataService,Property} from '../service/data-service'
import {FilterBar } from '../filter-bar/filter-bar'

@Component({
  selector: 'app-home',
  imports: [FilterBar, RouterLink],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home implements OnInit {
    constructor(private dataService:DataService){}
    properties: Property[] = [];
    ngOnInit(){
       console.log('Home נטען')
       this.dataService.getAllProperties().subscribe({
        next:(date)=>{
          this.properties=date;
          console.log('הנונים הגיעו',date)
        },
       error: (err) => console.error('שגיאה בשליפת הנתונים:', err)
       });
    }
 updateProperties(filters: any) {
  const cleanFilters = Object.fromEntries(
    Object.entries(filters).filter(([_, value]) => value !== null && value !== '')
  );
  console.log('הנתונים שנשלחים לסינון:', filters); // תוסיף את זה
  this.dataService.SearchProperties(cleanFilters).subscribe({
    next: (data) => {
      this.properties = data; 
      console.log('נתונים חדשים לאחר סינון:', data);
    },
    error: (err) => console.error('הסינון נכשל:', err)
  });
}
   
      
    
}
