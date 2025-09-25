import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NeuKundeAnlegen } from './neu-kunde-anlegen';

describe('NeuKundeAnlegen', () => {
  let component: NeuKundeAnlegen;
  let fixture: ComponentFixture<NeuKundeAnlegen>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NeuKundeAnlegen]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NeuKundeAnlegen);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
