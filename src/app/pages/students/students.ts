import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CompetitionService } from '../../services/competition';

@Component({
  selector: 'app-students',
  imports: [CommonModule, FormsModule],
  templateUrl: './students.html',
  styleUrl: './students.scss',
})
export class Students implements OnInit {
  private srv = inject(CompetitionService);

  studentList: any[] = [];
  isLoading = true;
  searchTerm = '';

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.isLoading = true;
    this.srv.getUsers().subscribe({
      next: (res) => {
        this.studentList = res;
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  get filteredStudents(): any[] {
    const term = this.searchTerm.toLowerCase();
    return this.studentList.filter(s =>
      (s.firstName + ' ' + s.lastName).toLowerCase().includes(term) ||
      s.email?.toLowerCase().includes(term)
    );
  }

  getInitials(student: any): string {
    const f = student.firstName?.charAt(0) || '';
    const l = student.lastName?.charAt(0) || '';
    return (f + l).toUpperCase() || '?';
  }
}
