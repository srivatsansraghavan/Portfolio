import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonService } from '../shared/common.service';
import { AuthService } from '../shared/auth.service';
import { CareTakenDetailsService } from '../store/care-taken-details/care-taken-details.service';
import { careTakenDetail } from '../store/care-taken-details/care-taken-details.model';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css'],
  standalone: false,
})
export class HomeComponent implements OnInit {
  envName: string;
  hasCareTakenDetail: boolean;
  selectedCareTaken: careTakenDetail;

  get showPumpingTracker() {
    return this.selectedCareTaken.care_taken_of === 'toddler' || this.selectedCareTaken.care_taken_of === 'infant';
  }

  constructor(
    private router: Router,
    private commonService: CommonService,
    private authService: AuthService,
    private ctdService: CareTakenDetailsService,
    private cd: ChangeDetectorRef,
  ) {
  }

  ngOnInit(): void {
    if (this.router.lastSuccessfulNavigation.extras.state) {
      this.hasCareTakenDetail = this.router.lastSuccessfulNavigation.extras.state["hasCareTaken"];
    }
    this.authService.hasCareTakenDetail.subscribe((careTaken: boolean) => {
      this.hasCareTakenDetail = careTaken;
      this.router.navigate([], { state: { hasCareTaken: careTaken }});
    });
    this.ctdService.getCareTakenDetails().subscribe((careTakenDetail) => {
      this.hasCareTakenDetail = careTakenDetail.length > 0;
      this.selectedCareTaken = careTakenDetail.find((ctd) => ctd.care_last_accessed);
      this.cd.markForCheck();
    })
    this.envName = this.commonService.getEnvironment();
  }
}
