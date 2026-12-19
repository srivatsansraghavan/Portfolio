import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NO_ERRORS_SCHEMA } from '@angular/core';
import { provideHttpClient, withInterceptorsFromDi } from '@angular/common/http';
import { SignupComponent } from './signup.component';
import { AuthService } from 'src/app/shared/auth.service';

fdescribe('Unit testing the Signup Component', () => {
  let component: SignupComponent;
  let fixture: ComponentFixture<SignupComponent>;
  let authService: AuthService;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      schemas: [NO_ERRORS_SCHEMA],
      imports: [SignupComponent],
      providers: [provideHttpClient(withInterceptorsFromDi()), provideHttpClientTesting(), { provide: AuthService, useValue: { signUpUser: () => { return } }} ],
    }).compileComponents();

    fixture = TestBed.createComponent(SignupComponent);
    authService = TestBed.inject(AuthService);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

 it('should validate isSignupPasswordOk', () => {
    component.signUpForm.patchValue({
        signUpPassword: '',
    });
    expect(component.isSignupPasswordOk()).toBe(false);
    expect(component.signUpForm.get('signUpPassword').errors).toEqual({ invalidPassword: true });

    component.signUpForm.patchValue({
        signUpPassword: '123',
    });
    expect(component.isSignupPasswordOk()).toBe(false);
    expect(component.signUpForm.get('signUpPassword').errors).toEqual({ invalidPassword: true });

    component.signUpForm.patchValue({
        signUpPassword: 'abc123@D',
    });
    expect(component.isSignupPasswordOk()).toBe(true);
    expect(component.signUpForm.get('signUpPassword').errors).toBeNull();
  });

 it('should validate isPasswordRepeatPasswordSame', () => {
    component.signUpForm.patchValue({
        signUpPassword: 'abc',
        signUpRepeatPassword: '123'
    });
    expect(component.isPasswordRepeatPasswordSame()).toBe(false);
    expect(component.signUpForm.get('signUpRepeatPassword').errors).toEqual({ notSamePassword: true });

    component.signUpForm.patchValue({
        signUpPassword: 'abc',
        signUpRepeatPassword: 'abc'
    });
    expect(component.isPasswordRepeatPasswordSame()).toBe(true);
    expect(component.signUpForm.get('signUpRepeatPassword').errors).toBeNull();
  });

 it('should validate isFullNameOk', () => {
    component.num1 = 60;
    component.num2 = 100;
    component.signUpForm.patchValue({
        signUpFullName: '',
    });
    expect(component.isFullNameOk()).toBe(false);
    expect(component.signUpForm.get('signUpFullName').errors).toEqual({ notFullName: true });

    component.signUpForm.patchValue({
        signUpFullName: '123',
    });
    expect(component.isFullNameOk()).toBe(false);
    expect(component.signUpForm.get('signUpFullName').errors).toEqual({ notFullName: true });

    component.signUpForm.patchValue({
        signUpFullName: 'Full Name',
    });
    expect(component.isFullNameOk()).toBe(true);
    expect(component.signUpForm.get('signUpFullName').errors).toBeNull();
  });

  it('should validate isAddVerifyOk', () => {
    component.num1 = 60;
    component.num2 = 100;
    component.signUpForm.patchValue({
        signUpAddVerify: 160,
    });
    expect(component.isAddVerifyOk()).toBe(true);
    expect(component.signUpForm.get('signUpAddVerify').errors).toBeNull();

    component.signUpForm.patchValue({
        signUpAddVerify: 170,
    });
    expect(component.isAddVerifyOk()).toBe(false);
    expect(component.signUpForm.get('signUpAddVerify').errors).toEqual({ notEqualVerify: true });
  });

  it('should open sign up modal', () => {
    component.signUpForm.patchValue({
        signUpEmail: 'abc@abc.com',
        signUpPassword: 'abc',
        signUpFullName: 'Abc',
    });
    const closeModalSpy = spyOn(component.closeModal, 'emit');
    const authServiceSpy = spyOn(authService, 'signUpUser').and.stub();
    component.doSignUp();
    expect(authServiceSpy).toHaveBeenCalledWith('abc@abc.com', 'abc', 'Abc');
    expect(closeModalSpy).toHaveBeenCalledWith(true);
  });

  it('should open login modal from signup modal', () => {
    const closeModalSpy = spyOn(component.closeModal, 'emit');
    const openLoginSpy = spyOn(component.openLogin, 'emit');
    component.openLoginModal();
    expect(closeModalSpy).toHaveBeenCalledWith(true);
    expect(openLoginSpy).toHaveBeenCalledWith(true);
  });

  it('should show and hide password', () => {
    component.showPwd = true;
    component.showHidePassword();
    expect(component.showPwd).toBe(false);
  });

  it('should show and hide repeat password', () => {
    component.showRepeatPwd = true;
    component.showHideRepeatPassword();
    expect(component.showRepeatPwd).toBe(false);
  });
});
