import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, Validators, FormArray, FormControl, ReactiveFormsModule, FormsModule } from '@angular/forms';
import { DataService } from '../service/data-service'
@Component({
  selector: 'app-add-property',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule],
  templateUrl: './add-property.html',
  styleUrl: './add-property.css',
})
export class AddProperty implements OnInit {
  propertyForm!: FormGroup;
  selectedFiles: File[] = [];
  sortOrder: 'name' | 'commission' = 'name';
  brokers: any[] = [];
  propertyTypes: any[] = [];
  propertyStatuses: any[] = [];
  airDirections: any[] = [];
  featuresList: any[] = [];

 constructor(
    private fb: FormBuilder,
    private propertyService: DataService
  ) {}

   ngOnInit(): void {
    this.initForm();
    this.loadDataFromDB();
  }

    private initForm() {
    this.propertyForm = this.fb.group({
      city: ['', [Validators.required, Validators.maxLength(30)]],
      street: ['', [Validators.required, Validators.maxLength(50)]],
      house_number: ['', Validators.maxLength(6)],
      total_floors: [null],
      number_of_rooms: [null, [Validators.required, Validators.min(1)]],
      property_size: [null, [Validators.required, Validators.min(1)]],
      price: [null, [Validators.required, Validators.min(0)]],
      open_view: [false],
      propertyTypeId: [null, Validators.required],
      propertyStatusId: [null, Validators.required],
      brokerId: [null, Validators.required], // שדה חובה בטופס
      selectedAirDirections: this.fb.array([]),
      selectedFeatures: this.fb.array([])
    });
  }

    private loadDataFromDB() {
    this.propertyService.getBrokers().subscribe((res: any) => { this.brokers = res; this.applySort(); });
    this.propertyService.getPropertyTypes().subscribe((res: any) => this.propertyTypes = res);
    this.propertyService.getPropertyStatuses().subscribe((res: any) => this.propertyStatuses = res);
    this.propertyService.getAirDirections().subscribe((res: any) => this.airDirections = res);
    this.propertyService.getFeatures().subscribe((res: any) => this.featuresList = res);
  }

    onSortChange(newOrder: 'name' | 'commission') {
    this.sortOrder = newOrder;
    this.applySort();
  }
    applySort() {
    if (this.sortOrder === 'name') {
      this.brokers.sort((a, b) => (a.name || '').localeCompare(b.name || '', 'he'));
    } else {
      this.brokers.sort((a, b) => (a.BrokeragePercentages || 0) - (b.BrokeragePercentages || 0));
    }
  }
    selectBroker(id: number) {
    this.propertyForm.get('brokerId')?.setValue(id);
    this.propertyForm.get('brokerId')?.markAsDirty();
  }
    onCheckboxChange(e: any, arrayName: string) {
    const checkArray: FormArray = this.propertyForm.get(arrayName) as FormArray;
    const value = Number(e.target.value);
    if (e.target.checked) {
      checkArray.push(new FormControl(value));
    } else {
      let i: number = 0;
      checkArray.controls.forEach((item: any) => {
        if (item.value === value) {
          checkArray.removeAt(i);
          return;
        }
        i++;
      });
    }
  }

   onFileSelected(event: any) {
    const files = event.target.files;
    if (files) this.selectedFiles = Array.from(files);
  }
  
 private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if ((control as any).controls) {
        this.markFormGroupTouched(control as FormGroup);
      }
    });
  }

    onSubmit() {
    if (this.propertyForm.invalid) {
      this.markFormGroupTouched(this.propertyForm);
      alert('נא למלא את כל שדות החובה');
      return;
    }

    const rawData = this.propertyForm.value;
    const formData = new FormData();

    // מבנה האובייקט בדיוק לפי ה-SQL שלך
    const spRequest = {
      procedureName: 'CreateFullProperty', 
      parameters: {
        city: rawData.city,
        street: rawData.street,
        house_number: rawData.house_number || '',
        total_floors: rawData.total_floors || 0,
        open_view: rawData.open_view ? 1 : 0,
        number_of_rooms: rawData.number_of_rooms,
        property_size: rawData.property_size,
        price: rawData.price,
        photos_and_videos: '', // מנוהל בשרת
        date_up_to_sale: new Date().toISOString().split('T')[0],

        brokerId: Number(rawData.brokerId), // וודאי שזה תואם לשם ב-SQL

        
        // התאמה לפרמטרים ב-SP
        PropertyTypeId: Number(rawData.propertyTypeId),
        PropertyStatusId: Number(rawData.propertyStatusId),
        AirDirectionId: rawData.selectedAirDirections[0] || null,
        FeatureIds: rawData.selectedFeatures.join(',') // ה-SP שלך יודעת לקבל NVARCHAR(MAX) מופרד בפסיקים



      }
      
    };

    formData.append('request', JSON.stringify(spRequest));

    // שליחת התמונות תחת השם 'images' (כמו שראינו בקוד הישן שלך)
    this.selectedFiles.forEach((file) => {
      formData.append('images', file, file.name);
    });

    this.propertyService.addProperty(formData).subscribe({
      next: (res) => {
        alert('הנכס נשמר בהצלחה בבסיס הנתונים!');
        this.propertyForm.reset();
        this.selectedFiles = [];
      },
      error: (err) => {
        console.error('Submission Error:', err);
        alert('שגיאה בשמירה. וודאי שה-URL ב-Service תקין ושמות השדות תואמים ל-SP.');
      }
    });
  }
 
}
