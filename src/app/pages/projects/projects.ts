import { Component, OnInit, inject } from '@angular/core';
import { CommonModule, DatePipe } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CompetitionService } from '../../services/competition';
import { Project } from '../../model/competition.model';

@Component({
  selector: 'app-projects',
  imports: [CommonModule, RouterLink, FormsModule, DatePipe],
  templateUrl: './projects.html',
  styleUrl: './projects.scss',
})
export class Projects implements OnInit {
  private srv = inject(CompetitionService);

  projectList: Project[] = [];
  isLoading = true;
  searchTerm = '';

  ngOnInit() {
    this.loadProjects();
  }

  loadProjects() {
    this.isLoading = true;
    this.srv.getCompetitions().subscribe({
      next: (res: any[]) => {
        this.projectList = res.filter((item: any) => item.type === 'submitted_project');
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  get filteredProjects(): Project[] {
    return this.projectList.filter(p =>
      p.projectTitle.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      p.description.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  getStatusClass(status: string): string {
    switch (status?.toLowerCase()) {
      case 'submitted': return 'bg-primary-subtle text-primary';
      case 'approved': return 'bg-success-subtle text-success';
      case 'rejected': return 'bg-danger-subtle text-danger';
      default: return 'bg-secondary-subtle text-secondary';
    }
  }
}
