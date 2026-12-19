import { HttpClient, HttpResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { AuthService } from 'src/app/shared/auth.service';
import { ToastService } from 'src/app/shared/toast/toast.service';
import { environment } from 'src/environments/environment';

@Injectable()
export class HasCareTakenService {
  constructor(
    private httpClient: HttpClient,
    private toastService: ToastService,
    private modal: NgbModal,
    private authService: AuthService,
  ) { }

  addRole(
    care_taken_of: string,
    care_taken_name: string,
    care_taken_dob: Date,
    care_taken_gender: string
  ) {
    this.httpClient
      .post(
        `${environment.expressURL}/caretaken/add-care-taken`,
        {
          care_taken_of,
          care_taken_name,
          care_taken_dob,
          care_taken_gender,
        },
        { observe: 'response', withCredentials: true }
      )
      .subscribe({
        next: (responseAddCareTaken: HttpResponse<{ message: string }>) => {
          this.modal.dismissAll();
          this.toastService.show(
            'Care taken Addition',
            responseAddCareTaken.body.message,
            'bg-success text-light role-addition-toast',
            true
          );
          this.authService.hasCareTakenDetail.next(true);
        },
        error: () => {
          this.toastService.show(
            'Care taken Addition',
            'Failed to add care taken',
            'bg-danger text-light role-addition-toast',
            true
          );
          this.authService.hasCareTakenDetail.next(false);
        }
      });
  }
}
