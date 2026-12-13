import { AfterViewInit, Component, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/shared/auth.service';
import { FirstLoginService } from './first-login.service';

@Component({
  selector: 'app-first-login',
  templateUrl: './first-login.component.html',
  styleUrls: ['./first-login.component.css'],
  providers: [FirstLoginService],
  standalone: false,
})
export class FirstLoginComponent implements AfterViewInit {
  @ViewChild('firstloginmodal') firstLoginModal: TemplateRef<null>;

  careTakenOf: string;
  careTakenName: string;
  careTakenDOB: { year: number; month: number; day: number };
  careTakenGender: string;
  careGiver: string;
  roles: string[] = [
    'infant',
    'toddler',
    'child',
    'spouse',
    'parent',
    'friend',
  ];
  minDateDOB = {
    year: 1900,
    month: 1,
    day: 1,
  };
  maxDateDOB = {
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    day: new Date().getDate(),
  }

  constructor(
    private modal: NgbModal,
    private flService: FirstLoginService,
    public authService: AuthService,
  ) {
  }

  ngAfterViewInit() {
    this.showFirstLoginModal();
  }

  showFirstLoginModal(): void {
    this.modal.open(this.firstLoginModal, {
      backdrop: 'static',
      keyboard: false,
      size: 'md',
    });
  }

  assignRoles(): void {
    const ctDob: Date = new Date(
      this.careTakenDOB.year,
      this.careTakenDOB.month - 1,
      this.careTakenDOB.day
    );
    this.flService.addRole(
      this.careTakenOf,
      this.careTakenName,
      ctDob,
      this.careTakenGender
    );
  }

  closeModalLogOut(): void {
    this.modal.dismissAll();
    this.authService.doLogOut();
  }
}
