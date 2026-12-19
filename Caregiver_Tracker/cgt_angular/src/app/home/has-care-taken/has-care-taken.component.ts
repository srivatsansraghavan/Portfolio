import { AfterViewInit, Component, TemplateRef, ViewChild } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/shared/auth.service';
import { HasCareTakenService } from './has-care-taken.service';

@Component({
  selector: 'app-has-care-taken',
  templateUrl: './has-care-taken.component.html',
  styleUrls: ['./has-care-taken.component.css'],
  providers: [HasCareTakenService],
  standalone: false,
})
export class HasCareTakenComponent implements AfterViewInit {
  @ViewChild('hasCareTakenModal') hasCareTakenModal: TemplateRef<null>;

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
    private hctService: HasCareTakenService,
    public authService: AuthService,
  ) {
  }

  ngAfterViewInit() {
    this.showHasCareTakenModal();
  }

  showHasCareTakenModal(): void {
    this.modal.open(this.hasCareTakenModal, {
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
    this.hctService.addRole(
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
