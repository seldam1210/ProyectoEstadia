import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ErroresSolucionesComponent } from './errores-soluciones.component';

describe('ErroresSolucionesComponent', () => {
  let component: ErroresSolucionesComponent;
  let fixture: ComponentFixture<ErroresSolucionesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErroresSolucionesComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ErroresSolucionesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
