import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AngularForm1 } from './angular-form1';

describe('AngularForm1', () => {
  let component: AngularForm1;
  let fixture: ComponentFixture<AngularForm1>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AngularForm1],
    }).compileComponents();

    fixture = TestBed.createComponent(AngularForm1);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
