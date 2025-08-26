import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Kunden } from './kunden';

describe('Kunden', () => {
  let component: Kunden;
  let fixture: ComponentFixture<Kunden>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Kunden]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Kunden);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
