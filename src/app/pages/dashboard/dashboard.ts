import { Component, OnInit, inject } from '@angular/core';
import { CompetitionService } from '../../services/competition';
import { CompetitionModel } from '../../model/competition.model';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms'; // Added for search filtering

@Component({
  selector: 'app-dashboard',
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class Dashboard implements OnInit {
  srv = inject(CompetitionService);
  competitionList: CompetitionModel[] = [];
  
  // For search bar
  searchTerm: string = '';

  ngOnInit() {
    this.loadAllCompetitions();
  }

  loadAllCompetitions() {
    this.srv.getCompetitions().subscribe((res: CompetitionModel[]) => {
      // MockAPI shares the same list, so we filter out anything that IS a submitted project
      this.competitionList = res.filter((item: any) => item.type !== 'submitted_project');
    });
  }

  // Helper method to filter by search term in real-time
  get filteredCompetitions() {
    return this.competitionList.filter(comp => 
      comp.title.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }
}