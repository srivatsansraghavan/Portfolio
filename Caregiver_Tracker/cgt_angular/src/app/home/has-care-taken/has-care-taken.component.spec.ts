import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HasCareTakenComponent } from './has-care-taken.component';
import { provideHttpClient } from '@angular/common/http';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/shared/auth.service';
import { HasCareTakenService } from './has-care-taken.service';

describe('HasCareTakenComponent', () => {
  let component: HasCareTakenComponent;
  let fixture: ComponentFixture<HasCareTakenComponent>;
  let authService: AuthService;
  const mockModalService = {
    open: jasmine.createSpy('open'),
    dismissAll: jasmine.createSpy('dismissAll'),
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [HasCareTakenComponent],
      providers: [provideHttpClient(),
      { provide: NgbModal, useValue: mockModalService },
        HasCareTakenService]
    }).compileComponents();

    fixture = TestBed.createComponent(HasCareTakenComponent);
    authService = TestBed.inject(AuthService);
    component = fixture.componentInstance;
    component.careTakenDOB = { year: 2026, month: 12, day: 28 };
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should close modal and logout', () => {
    const logoutSpy = spyOn(authService, 'doLogOut').and.callThrough();
    component.closeModalLogOut();
    expect(mockModalService.dismissAll).toHaveBeenCalled();
    expect(logoutSpy).toHaveBeenCalled();
  });

  it('should call assignRoles of service', () => {
    const addRoleSpy = spyOn(component['hctService'], 'addRole');

    component.assignRoles();
    expect(addRoleSpy).toHaveBeenCalled();
  });
});
