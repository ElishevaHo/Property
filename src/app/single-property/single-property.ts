import { Component ,OnInit} from '@angular/core';
import {RouterLink, ActivatedRoute } from '@angular/router';
import {DataService} from '../service/data-service'
@Component({
  selector: 'app-single-property',
  imports: [RouterLink],
  templateUrl: './single-property.html',
  styleUrl: './single-property.css',
})
export class SingleProperty implements OnInit{
  property: any;
  constructor(
    private route: ActivatedRoute,
    private dataService: DataService
  ) {}
  ngOnInit() {
   const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.dataService.loadPropertyData(id).subscribe({
      next: (res) => {
        if (res && res.length > 0) {
          this.property = res[0];
          console.log('פרטי הנכס התקבלו:', this.property);
        }
      },
      error: (err) => console.error('שגיאה בשליפה:', err)
    });
  }
  }

}
