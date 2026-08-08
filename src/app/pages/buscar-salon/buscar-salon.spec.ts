import { ComponentFixture, TestBed } from '@angular/core/testing';

import { BuscarSalon } from './buscar-salon';

describe('BuscarSalon', () => {
  let component: BuscarSalon;
  let fixture: ComponentFixture<BuscarSalon>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarSalon],
    }).compileComponents();

    fixture = TestBed.createComponent(BuscarSalon);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
