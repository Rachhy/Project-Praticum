import { Component, inject, ChangeDetectorRef } from '@angular/core';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { CompetitionService } from '../../services/competition';
import { CompetitionModel, Project } from '../../model/competition.model';
import { CommonModule, DatePipe } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../services/user';

@Component({
  selector: 'app-submit-project',
  imports: [RouterLink, CommonModule, DatePipe, FormsModule],
  templateUrl: './submit-project.html',
  styleUrl: './submit-project.scss',
})
export class SubmitProject {
  curretCompetitionId: number = 0;
  srv = inject(CompetitionService);
  userSrv = inject(User);
  cdr = inject(ChangeDetectorRef);
  router = inject(Router);

  competitoinData: CompetitionModel = new CompetitionModel();
  projectObj: Project = new Project();

  isLoading: boolean = true;
  successMessage: string = '';
  errorMessage: string = '';

  newMemberName: string = '';
  newMemberEmail: string = '';

  private readonly DRAFT_KEY = 'project_draft';

  constructor(private actiavtecRoute: ActivatedRoute) {
    this.actiavtecRoute.params.subscribe((result: any) => {
      this.curretCompetitionId = result.id;
      if (this.curretCompetitionId) {
        this.getCompetitionById();
        this.loadDraft();
      } else {
        this.isLoading = false;
      }
    });
  }

  getCompetitionById() {
    this.isLoading = true;
    this.srv.getCompetitionsById(this.curretCompetitionId).subscribe({
      next: (res) => {
        this.competitoinData = Array.isArray(res) ? res[0] : res;
        this.isLoading = false;
        this.cdr.detectChanges();
      },
      error: () => {
        this.isLoading = false;
        this.cdr.detectChanges();
      }
    });
  }

  addTeamMember() {
    const name = this.newMemberName.trim();
    const email = this.newMemberEmail.trim();
    if (!name || !email) return;
    this.projectObj.teamMembers.push({ name, email });
    this.newMemberName = '';
    this.newMemberEmail = '';
  }

  removeTeamMember(index: number) {
    this.projectObj.teamMembers.splice(index, 1);
  }

  onSaveDraft() {
    const draft = {
      projectObj: this.projectObj,
      competitionId: this.curretCompetitionId
    };
    localStorage.setItem(this.DRAFT_KEY, JSON.stringify(draft));
    this.successMessage = 'Draft saved! You can continue editing later.';
    setTimeout(() => this.successMessage = '', 3000);
  }

  private loadDraft() {
    const raw = localStorage.getItem(this.DRAFT_KEY);
    if (!raw) return;
    try {
      const draft = JSON.parse(raw);
      if (draft.competitionId == this.curretCompetitionId) {
        this.projectObj = { ...new Project(), ...draft.projectObj };
      }
    } catch {
      // ignore malformed draft
    }
  }

  onSave() {
    if (!this.projectObj.projectTitle.trim()) {
      this.errorMessage = 'Please enter a project title.';
      return;
    }

    const userData = this.userSrv.loggedUserData();
    this.projectObj.competitionId = this.curretCompetitionId;
    this.projectObj.userId = userData?.id ?? 0;
    this.projectObj.type = 'submitted_project';

    this.isLoading = true;
    this.errorMessage = '';

    this.srv.createProject(this.projectObj).subscribe({
      next: () => {
        this.isLoading = false;
        localStorage.removeItem(this.DRAFT_KEY);
        this.router.navigate(['/projects']);
      },
      error: () => {
        this.isLoading = false;
        this.errorMessage = 'Failed to submit project. Please try again.';
        this.cdr.detectChanges();
      }
    });
  }
}
