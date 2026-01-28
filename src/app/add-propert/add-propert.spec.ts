import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AddPropert } from './add-propert';

describe('AddPropert', () => {
  let component: AddPropert;
  let fixture: ComponentFixture<AddPropert>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AddPropert]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AddPropert);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
