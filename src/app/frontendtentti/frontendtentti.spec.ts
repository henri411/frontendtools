import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Frontendtentti } from './frontendtentti';

describe('Frontendtentti', () => {
  let component: Frontendtentti;
  let fixture: ComponentFixture<Frontendtentti>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Frontendtentti],
    }).compileComponents();

    fixture = TestBed.createComponent(Frontendtentti);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
