import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CompetitionModel } from '../../model/competition.model';
import { CompetitionService } from '../../services/competition';
import { DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [DatePipe,RouterLink], // We only need DatePipe here since there's no form!
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home implements OnInit {
  competitionSrv = inject(CompetitionService);
  private cdr = inject(ChangeDetectorRef);
  
  gridList: CompetitionModel[] = [];

  ngOnInit(): void {
    this.getAll();
  }

  getAll() {
    this.competitionSrv.getCompetitions().subscribe({
      next: (result) => {
        this.gridList = [...result];
        this.cdr.detectChanges(); 
      },
      error: () => {
        console.error('API Error on Home Page');
      },
    });
  }
}