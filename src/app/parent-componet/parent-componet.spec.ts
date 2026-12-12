import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ParentComponet } from './parent-componet';

describe('ParentComponet', () => {
  let component: ParentComponet;
  let fixture: ComponentFixture<ParentComponet>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ParentComponet],
    }).compileComponents();

    fixture = TestBed.createComponent(ParentComponet);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
