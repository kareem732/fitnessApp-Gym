import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { HeaderComponent } from './header.component';

describe('HeaderComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderComponent],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should toggle the menu', () => {
    const component = TestBed.createComponent(HeaderComponent).componentInstance;
    component.toggleMenu();
    expect(component.menuOpen()).toBe(true);
  });
});