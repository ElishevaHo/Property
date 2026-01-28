import { from } from 'rxjs';
import { Component , Output, EventEmitter,OnInit} from'@angular/core';
import {DataService,Property} from '../service/data-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-filter-bar',
  imports: [FormsModule],
  templateUrl: './filter-bar.html',
  styleUrl: './filter-bar.css',
  standalone: true
})
export class FilterBar {
  filters: Record<string, any> = {
    searchText: null,
    selectedCities: [],
    minPrice: null,
    maxPrice: null,
    rooms: null,
    floors: null,
    minSize: null
  };
   ngOninit(){
       this.applyFilters()
   }
  @Output() onFilterChange = new EventEmitter<any>();


  applyFilters() {
    const cleanFilters = { ...this.filters };
    
    // הפיכת המערך למחרוזת טקסט מופרדת בפסיקים (למשל: "ירושלים,תל אביב")
    cleanFilters['city'] = this.filters['selectedCities'].length > 0 
        ? this.filters['selectedCities'].join(',') 
        : null;
        delete cleanFilters['selectedCities'];
    this.onFilterChange.emit(cleanFilters);
  }
  onCityChange(city: string, event: any) {
   if (event.target.checked) {
        // הוספת העיר למערך
        this.filters['selectedCities'].push(city);
    } else {
        // הסרת העיר מהמערך במידה ובוטל הסימון
        this.filters['selectedCities'] = this.filters['selectedCities']
            .filter((c: string) => c !== city);
    }
    this.applyFilters();
  }

      
}
