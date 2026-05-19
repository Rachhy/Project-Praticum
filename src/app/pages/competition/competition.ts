import { ChangeDetectorRef, Component, inject, OnInit } from '@angular/core';
import { CompetitionModel } from '../../model/competition.model';
import { FormsModule } from '@angular/forms';
import { CompetitionService } from '../../services/competition';
import { CommonModule, DatePipe } from '@angular/common';

@Component({
  selector: 'app-competition',
  imports: [FormsModule, DatePipe, CommonModule],
  templateUrl: './competition.html',
  styleUrl: './competition.scss',
})
export class Competition implements OnInit {
  newObj: CompetitionModel = new CompetitionModel();
  editObj: CompetitionModel = new CompetitionModel();
  competitionSrv = inject(CompetitionService);
  private cdr = inject(ChangeDetectorRef);

  gridList: CompetitionModel[] = [];
  searchTerm: string = '';
  isEditing: boolean = false;

  ngOnInit(): void {
    this.getAll();
  }

  get filteredList(): CompetitionModel[] {
    const term = this.searchTerm.toLowerCase();
    return this.gridList.filter(c =>
      c.title.toLowerCase().includes(term) ||
      c.description.toLowerCase().includes(term)
    );
  }

  onSave() {
    this.competitionSrv.createCompetition(this.newObj).subscribe({
      next: () => {
        alert('Competition Created');
        this.getAll();
        this.onClear();
      },
      error: () => alert('API Error'),
    });
  }

  onEdit(item: CompetitionModel) {
    this.editObj = { ...item };
    this.isEditing = true;
  }

  onUpdate() {
    this.competitionSrv.updateCompetition(this.editObj.id, this.editObj).subscribe({
      next: () => {
        this.isEditing = false;
        this.getAll();
      },
      error: () => alert('Failed to update competition'),
    });
  }

  onCancelEdit() {
    this.isEditing = false;
    this.editObj = new CompetitionModel();
  }

  getAll() {
    this.competitionSrv.getCompetitions().subscribe({
      next: (result) => {
        this.gridList = [...result.filter((item: any) => item.type !== 'submitted_project')];
        this.cdr.detectChanges();
      },
      error: () => alert('API Error'),
    });
  }

  onDelete(id: string | undefined) {
    if (!id) return;
    const isConfirm = confirm('Are you sure you want to delete this competition?');
    if (isConfirm) {
      this.competitionSrv.deleteCompetition(id).subscribe({
        next: () => {
          alert('Competition Deleted Successfully');
          this.getAll();
        },
        error: () => alert('API Error during delete'),
      });
    }
  }

  onClear() {
    this.newObj = new CompetitionModel();
  }
}
