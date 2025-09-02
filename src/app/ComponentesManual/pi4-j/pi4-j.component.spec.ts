import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Pi4JComponent } from './pi4-j.component';

describe('Pi4JComponent', () => {
  let component: Pi4JComponent;
  let fixture: ComponentFixture<Pi4JComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Pi4JComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Pi4JComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
