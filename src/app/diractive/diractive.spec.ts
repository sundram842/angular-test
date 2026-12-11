import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Diractive } from './diractive';

describe('Diractive', () => {
  let component: Diractive;
  let fixture: ComponentFixture<Diractive>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Diractive],
    }).compileComponents();

    fixture = TestBed.createComponent(Diractive);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
